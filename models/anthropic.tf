# The model for a demo, on Anthropic. Change the model here if you like.
# Pass this file to dome import next to the demo's own file.
variable "anthropic_api_key" {
  type      = string
  sensitive = true
}

resource "dome_llm_connection" "demo_model" {
  workspace_id        = var.workspace_id
  name                = "demo-model"
  provider_id         = "anthropic"
  provider_config     = jsonencode({ model = "claude-sonnet-5-6" })
  auth_method         = "api-key"
  credential_type     = "shared"
  managed_header_name = "x-api-key"
  secret_values       = { "x-api-key" = var.anthropic_api_key }
}
