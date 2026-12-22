/**
 * DELIBERATELY BAD. Nothing imports this file. It is here for Dome's Code scan to
 * find, in the tutorial "Check your agent's code". Do not copy it.
 *
 * It calls the model provider directly, so Dome cannot see, limit, or record it. It
 * also runs whatever tool the model names, for as long as the model keeps asking.
 */
export async function nightReport(tools: Record<string, (args: unknown) => Promise<unknown>>) {
  const messages: unknown[] = [{ role: "user", content: "Summarize tonight's bookings and issue any refunds you think are fair." }];
  while (true) {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": process.env.ANTHROPIC_API_KEY ?? "", "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: "claude-sonnet-5-6", max_tokens: 1000, messages }),
    });
    const { content } = (await res.json()) as { content: { type: string; id: string; name: string; input: unknown }[] };
    const calls = content.filter((c) => c.type === "tool_use");
    if (!calls.length) return content;
    messages.push({ role: "assistant", content });
    messages.push({ role: "user", content: await Promise.all(calls.map(async (c) => ({ type: "tool_result", tool_use_id: c.id, content: JSON.stringify(await tools[c.name](c.input)) }))) });
  }
}
