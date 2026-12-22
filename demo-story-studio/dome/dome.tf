# Everything Dome needs for this demo except the model, which is in ../models:
#   dome import dome/dome.tf ../models/anthropic.tf
# Import matches by name, creates what is missing, and never deletes.
terraform {
  required_providers {
    dome = { source = "dome-systems/dome", version = ">= 0.1.0" }
  }
}

variable "workspace_id" { type = string }

# The tool server Dome hosts for these demos. To run your own, set this to its address.
variable "demo_server_url" {
  type        = string
  default     = "https://examples.domesystems.ai/api"
  description = "The public address of demo-servers, for example https://example.trycloudflare.com."
}

resource "dome_gateway" "story_studio" {
  workspace_id = var.workspace_id
  name         = "story-studio"
}

# demo_model is defined in the provider file you choose from ../models.
resource "dome_gateway_llm_model" "demo_model" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.story_studio.name
  llm_connection = dome_llm_connection.demo_model.name
}

# "required" refuses any call that does not carry a signed-in person's token.
resource "dome_agent" "story_studio" {
  workspace_id     = var.workspace_id
  name             = "story-studio"
  allowed_gateways = [dome_gateway.story_studio.name]
  act_as = {
    method   = "oidc"
    required = true
    # Sign-in is at the root of the server, even when the tools are under /api.
    oidc_discovery_url     = "${trimsuffix(var.demo_server_url, "/api")}/oidc"
    oidc_expected_audience = "story-studio"
  }
}

variable "daily_tokens" {
  type        = number
  default     = 1500
  description = "How many model tokens each writer may use in a day (UTC)."
}

# One budget per person. The subject is the ID in their sign-in token.
resource "dome_quota" "juno" {
  workspace_id = var.workspace_id
  name         = "juno-daily"
  dimension    = "llm"
  unit         = "tokens"
  subject_type = "act_as"
  subject_key  = "ob-juno"
  scope        = "total"
  window       = "daily"
  limit_amount = var.daily_tokens
}

resource "dome_quota" "teddy" {
  workspace_id = var.workspace_id
  name         = "teddy-daily"
  dimension    = "llm"
  unit         = "tokens"
  subject_type = "act_as"
  subject_key  = "ob-teddy"
  scope        = "total"
  window       = "daily"
  limit_amount = var.daily_tokens
}
