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

variable "app_url" {
  type        = string
  default     = "http://localhost:3000"
  description = "Where you open this app. People return here after they connect a calendar."
}

resource "dome_gateway" "dinner_planner" {
  workspace_id = var.workspace_id
  name         = "dinner-planner"
}

# "per-user" is the setting that matters. There is no shared calendar token:
# Dome keeps one for each person, and sends only the one for whoever is asking.
resource "dome_mcp_connection" "sundial" {
  workspace_id    = var.workspace_id
  name            = "sundial"
  protocol        = "streamable-http"
  url             = "${var.demo_server_url}/calendar/mcp"
  auth_method     = "oauth"
  credential_type = "per-user"
  # Offer the calendar's tools as soon as the first person connects.
  auto_publish_tools = true
  oauth = {
    authorize_url    = "${var.demo_server_url}/calendar/login/authorize"
    token_url        = "${var.demo_server_url}/calendar/login/token"
    registration_url = "${var.demo_server_url}/calendar/login/register"
    default_scopes   = ["calendar"]
    # Dome registers itself with the calendar, so there is no client ID to copy.
    client_origin              = "dcr"
    token_endpoint_auth_method = "none"
    return_url                 = "${var.app_url}/?connected"
  }
}

resource "dome_gateway_tool_source" "sundial" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.dinner_planner.name
  mcp_connection = dome_mcp_connection.sundial.name
}

# demo_model is defined in the provider file you choose from ../models.
resource "dome_gateway_llm_model" "demo_model" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.dinner_planner.name
  llm_connection = dome_llm_connection.demo_model.name
}

# "required" refuses any call that does not carry a signed-in person's token.
resource "dome_agent" "dinner_planner" {
  workspace_id     = var.workspace_id
  name             = "dinner-planner"
  allowed_gateways = [dome_gateway.dinner_planner.name]
  act_as = {
    method   = "oidc"
    required = true
    # Sign-in is at the root of the server, even when the tools are under /api.
    oidc_discovery_url     = "${trimsuffix(var.demo_server_url, "/api")}/oidc"
    oidc_expected_audience = "dinner-planner"
  }
}
