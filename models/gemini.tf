# The model for a demo, on Gemini through Google Vertex AI. Dome's Google
# provider uses a Google Cloud service account, not an AI Studio API key.
# Pass this file to dome import next to the demo's own file.
variable "google_project_id" { type = string }

variable "google_service_account_json" {
  type        = string
  sensitive   = true
  description = "The full JSON key of a service account with the Vertex AI User role."
}

resource "dome_llm_connection" "demo_model" {
  workspace_id        = var.workspace_id
  name                = "demo-model"
  provider_id         = "google"
  provider_config     = jsonencode({ model = "gemini-3.8-flash", project = var.google_project_id, location = "global" })
  auth_method         = "api-key"
  credential_type     = "shared"
  managed_header_name = "service_account_json"
  secret_values       = { service_account_json = var.google_service_account_json }
}
