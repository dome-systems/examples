/** A stateless Streamable HTTP MCP endpoint over a list of tools. */
export function result(value, isError = false) {
  return { content: [{ type: "text", text: JSON.stringify(value) }], structuredContent: value, isError };
}

/** `caller` says who is asking, for a server that needs to know. */
export async function handleMcp(server, message, caller = {}) {
  if (!message || typeof message !== "object" || Array.isArray(message)) {
    return { status: 200, body: { jsonrpc: "2.0", id: null, error: { code: -32600, message: "invalid request" } } };
  }
  // A notification has no id and expects no response body.
  if (message.id === undefined) return { status: 202 };

  const ok = (value) => ({ status: 200, body: { jsonrpc: "2.0", id: message.id, result: value } });
  const fail = (code, text) => ({ status: 200, body: { jsonrpc: "2.0", id: message.id, error: { code, message: text } } });

  switch (message.method) {
    case "initialize":
      return ok({
        protocolVersion: message.params?.protocolVersion ?? "2025-06-18",
        capabilities: { tools: {} },
        serverInfo: { name: server.name, version: "0.1.0" },
      });
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools: server.tools.map(({ run, ...tool }) => tool) });
    case "tools/call": {
      const tool = server.tools.find((t) => t.name === message.params?.name);
      if (!tool) return fail(-32602, "unknown tool");
      return ok(await tool.run(message.params.arguments ?? {}, caller));
    }
    default:
      return fail(-32601, "unknown method");
  }
}
