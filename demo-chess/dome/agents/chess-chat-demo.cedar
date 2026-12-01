// The local Chat-pattern runtime may invoke the conversational chess pool only.
permit(
  principal is Dome::Agent,
  action == Dome::Action::"llm:invoke",
  resource is Dome::LLMModel
) when {
  resource.pool == "pool/coach"
};
