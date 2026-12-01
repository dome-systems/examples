import { createServer } from "node:http";
import { randomUUID } from "node:crypto";
import { streamText } from "ai";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

const port = Number(process.env.PORT ?? 3003);
const gatewayUrl = process.env.DOME_GATEWAY_URL?.replace(/\/$/, "");
const token = process.env.DOME_CHAT_TOKEN;
const model = process.env.DOME_CHAT_POOL ?? "pool/coach";
const workspaceId = process.env.DOME_CHAT_WORKSPACE_ID;
const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? process.env.ALLOWED_ORIGIN ?? "http://localhost:3002")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

if (!gatewayUrl || !token) {
  throw new Error("DOME_GATEWAY_URL and DOME_CHAT_TOKEN must be configured.");
}

function gatewayCredential(value) {
  // Dome CLI and dashboard tokens may be a base64 JSON envelope. The gateway
  // authenticates that envelope directly, so forward it verbatim rather than
  // extracting its inner api_key value.
  return value.trim();
}

function domeModel(activityId) {
  const dome = createOpenAICompatible({
    name: "dome",
    baseURL: `${gatewayUrl}/v1`,
    apiKey: gatewayCredential(token),
    headers: activityId ? { "X-Dome-Activity-Id": activityId } : undefined,
  });
  return dome(model);
}

async function probeDomeChat() {
  try {
    // The logical /ready route cannot currently authenticate every API-key
    // representation supported by the LLM ingress. Probe the exact OpenAI
    // compatible path instead so a healthy response means chat can run.
    const response = await fetch(`${gatewayUrl}/v1/chat/completions`, {
      method: "POST",
      headers: {
        accept: "application/json",
        authorization: `Bearer ${gatewayCredential(token)}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: "Health check. Reply with OK." }],
        max_tokens: 1,
        temperature: 0,
        stream: false,
      }),
      signal: AbortSignal.timeout(4_000),
    });
    const body = await response.json().catch(() => null);
    const upstreamMessage = typeof body?.error?.message === "string"
      ? body.error.message
      : typeof body?.error_description === "string"
        ? body.error_description
        : "";

    if (response.status === 401) {
      return { ok: false, status: 503, reason: "invalid_runtime_key", message: "Dome did not accept the runtime key for this request." };
    }
    if (response.status === 404 || upstreamMessage.includes("not admitted")) {
      return { ok: false, status: 503, reason: "gateway_not_admitted", message: "Dome did not admit this runtime to the configured gateway." };
    }
    if (upstreamMessage.includes("policy stale")) {
      return { ok: false, status: 503, reason: "policy_stale", message: "Dome policy is stale; wait for the gateway policy sync, then try again." };
    }
    if (response.status === 403) {
      return { ok: false, status: 503, reason: "policy_denied", message: "Dome authenticated the runtime key, but its policy does not allow the configured model pool." };
    }
    if (!response.ok) {
      return { ok: false, status: 503, reason: "chat_unavailable", message: "Dome could not complete a chat readiness probe." };
    }
    return { ok: true, status: 200, reason: "ready", message: "Dome accepted a chat request for the configured model." };
  } catch {
    return { ok: false, status: 503, reason: "gateway_unreachable", message: "Couldn’t reach the Dome gateway." };
  }
}

async function checkDomeReadiness() {
  const startedAt = Date.now();
  const first = await probeDomeChat();

  // A newly created key or freshly deployed policy can briefly reach replicas
  // with different snapshots. Retry a failed probe once so that disagreement
  // is reported as a gateway-sync issue, not as a bad local configuration.
  if (!first.ok) {
    const retry = await probeDomeChat();
    if (retry.ok || retry.reason !== first.reason) {
      const result = {
        ok: false,
        status: 503,
        reason: "gateway_inconsistent",
        message: "Dome gateway replicas disagree about the runtime key or policy. The key may be correct; wait for gateway synchronization and try again.",
      };
      log("runtime.readiness", { duration_ms: Date.now() - startedAt, first_reason: first.reason, retry_reason: retry.reason });
      return result;
    }
  }

  log("runtime.readiness", { duration_ms: Date.now() - startedAt, first_reason: first.reason });
  return first;
}

function corsHeaders(origin) {
  const allowedOrigin = origin && allowedOrigins.includes(origin) ? origin : allowedOrigins[0];
  return {
    "access-control-allow-origin": allowedOrigin,
    "access-control-allow-methods": "POST, OPTIONS",
    "access-control-allow-headers": "content-type, x-vercel-ai-ui-message-stream",
    "access-control-expose-headers": "X-Dome-Activity-Id",
    vary: "Origin",
  };
}

function respond(response, status, body, headers = {}) {
  response.writeHead(status, { "content-type": "application/json", ...headers });
  response.end(JSON.stringify(body));
}

function log(event, fields = {}) {
  console.log(JSON.stringify({ event, ...fields }));
}

function messageText(message) {
  if (typeof message?.content === "string") return message.content;
  if (!Array.isArray(message?.parts)) return "";
  return message.parts
    .filter((part) => part?.type === "text" && typeof part.text === "string")
    .map((part) => part.text)
    .join("");
}

createServer(async (request, response) => {
  const startedAt = Date.now();
  const origin = request.headers.origin;
  const headers = corsHeaders(origin);
  response.once("finish", () => {
    log("chat.request", {
      method: request.method,
      path: request.url,
      status: response.statusCode,
      duration_ms: Date.now() - startedAt,
    });
  });

  if (request.method === "OPTIONS") {
    response.writeHead(204, headers);
    response.end();
    return;
  }
  if (request.method === "GET" && request.url === "/health") {
    const readiness = await checkDomeReadiness();
    log("runtime.readiness.result", { status: readiness.status, reason: readiness.reason });
    respond(response, readiness.status, {
      ok: readiness.ok,
      agent: "chess-chat-runtime",
      model,
      ...(workspaceId ? { workspaceId } : {}),
      reason: readiness.reason,
      message: readiness.message,
    }, headers);
    return;
  }
  if (request.method !== "POST" || request.url !== "/chat") {
    respond(response, 404, { error: "Use POST /chat." }, headers);
    return;
  }

  let body = "";
  for await (const chunk of request) body += chunk;
  let payload;
  try {
    payload = JSON.parse(body);
  } catch {
    respond(response, 400, { error: "Request body must be valid JSON." }, headers);
    return;
  }

  const messages = Array.isArray(payload.messages) ? payload.messages : [];
  const validMessages = messages
    .filter((message) => message && ["user", "assistant"].includes(message.role))
    .map((message) => ({ role: message.role, content: messageText(message).trim() }))
    .filter((message) => message.content)
    .slice(-20);
  if (!validMessages.length) {
    respond(response, 400, { error: "Provide at least one user or assistant message." }, headers);
    return;
  }

  const activityId = randomUUID();
  try {
    const result = streamText({
      model: domeModel(activityId),
      system: "You are a concise, friendly chess coach. Answer chess questions conversationally in plain prose. Lead with the useful move or idea, then explain it. Use short paragraphs; use a short bullet list only when it improves clarity. Do not use headings, horizontal rules, emoji, canned introductions, or a Getting Started format. Use algebraic notation when helpful. If a question lacks a board position, say what extra detail would make analysis more precise.",
      messages: validMessages,
      temperature: 0.4,
      maxOutputTokens: 400,
    });
    await result.pipeTextStreamToResponse(response, { headers: { ...headers, "X-Dome-Activity-Id": activityId } });
  } catch (error) {
    log("chat.error", {
      path: request.url,
      status: 502,
      reason: error instanceof Error && error.message.includes("policy stale") ? "policy_stale" : "upstream_request_failed",
    });
    respond(response, 502, { error: error instanceof Error ? error.message : "Unable to reach Dome." }, headers);
  }
}).listen(port, () => console.log(`Chess chat runtime listening on http://localhost:${port}`));
