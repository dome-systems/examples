# The two models for this demo, on OpenAI. Change them here if you like.
# Pass this file to dome import next to dome/dome.tf.
variable "openai_api_key" {
  type      = string
  sensitive = true
}

resource "dome_llm_connection" "understudy_model" {
  workspace_id        = var.workspace_id
  name                = "understudy-model"
  provider_id         = "openai"
  provider_config     = jsonencode({ model = "gpt-6.1-terra" })
  auth_method         = "api-key"
  credential_type     = "shared"
  managed_header_name = "Authorization"
  secret_values       = { Authorization = "Bearer ${var.openai_api_key}" }
}

resource "dome_llm_connection" "lead_model" {
  workspace_id        = var.workspace_id
  name                = "lead-model"
  provider_id         = "openai"
  provider_config     = jsonencode({ model = "gpt-6.1-sol" })
  auth_method         = "api-key"
  credential_type     = "shared"
  managed_header_name = "Authorization"
  secret_values       = { Authorization = "Bearer ${var.openai_api_key}" }
}
