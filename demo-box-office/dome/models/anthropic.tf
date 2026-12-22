# The two models for this demo, on Anthropic. Change them here if you like.
# Pass this file to dome import next to dome/dome.tf.
variable "anthropic_api_key" {
  type      = string
  sensitive = true
}

resource "dome_llm_connection" "understudy_model" {
  workspace_id        = var.workspace_id
  name                = "understudy-model"
  provider_id         = "anthropic"
  provider_config     = jsonencode({ model = "claude-haiku-5-5" })
  auth_method         = "api-key"
  credential_type     = "shared"
  managed_header_name = "x-api-key"
  secret_values       = { "x-api-key" = var.anthropic_api_key }
}

resource "dome_llm_connection" "lead_model" {
  workspace_id        = var.workspace_id
  name                = "lead-model"
  provider_id         = "anthropic"
  provider_config     = jsonencode({ model = "claude-sonnet-5-6" })
  auth_method         = "api-key"
  credential_type     = "shared"
  managed_header_name = "x-api-key"
  secret_values       = { "x-api-key" = var.anthropic_api_key }
}
