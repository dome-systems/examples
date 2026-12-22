# The model for a demo, on OpenAI. Change the model here if you like.
# Pass this file to dome import next to the demo's own file.
variable "openai_api_key" {
  type      = string
  sensitive = true
}

resource "dome_llm_connection" "demo_model" {
  workspace_id        = var.workspace_id
  name                = "demo-model"
  provider_id         = "openai"
  provider_config     = jsonencode({ model = "gpt-6.1-sol" })
  auth_method         = "api-key"
  credential_type     = "shared"
  managed_header_name = "Authorization"
  secret_values       = { Authorization = "Bearer ${var.openai_api_key}" }
}
