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

# The hosted server is open, so this is not a secret. Your own server needs a real one.
variable "demo_mcp_token" {
  type        = string
  sensitive   = true
  default     = "public"
  description = "DEMO_MCP_TOKEN from demo-servers/.env."
}

resource "dome_gateway" "bakery_helper" {
  workspace_id = var.workspace_id
  name         = "bakery-helper"
}

# Two headers go to the bakery's server with every call. The first proves the call
# came from Dome. The second is the signed-in person's own token, which the server
# checks for itself.
resource "dome_mcp_connection" "docs" {
  workspace_id = var.workspace_id
  name         = "docs"
  protocol     = "streamable-http"
  url          = "${var.demo_server_url}/bakery-docs/mcp"
  auth_method  = "none"
  headers = [
    { name = "x-demo-token", source = "secret", secret = "DEMO_TOKEN" },
    { name = "x-person", source = "actas" },
  ]
  secret_values = { DEMO_TOKEN = var.demo_mcp_token }
}

resource "dome_gateway_tool_source" "docs" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.bakery_helper.name
  mcp_connection = dome_mcp_connection.docs.name
}

# demo_model is defined in the provider file you choose from ../models.
resource "dome_gateway_llm_model" "demo_model" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.bakery_helper.name
  llm_connection = dome_llm_connection.demo_model.name
}

# "required" refuses any call that does not carry a signed-in person's token.
resource "dome_agent" "bakery_helper" {
  workspace_id     = var.workspace_id
  name             = "bakery-helper"
  allowed_gateways = [dome_gateway.bakery_helper.name]
  act_as = {
    method   = "oidc"
    required = true
    # Sign-in is at the root of the server, even when the tools are under /api.
    oidc_discovery_url     = "${trimsuffix(var.demo_server_url, "/api")}/oidc"
    oidc_expected_audience = "bakery-helper"
  }
}

# The handbook's own server returns the safe code to anyone who finds that page. This
# guard takes the field out, on every page, before the assistant sees it.
resource "dome_filter" "staff_only" {
  workspace_id = var.workspace_id
  name         = "handbook-staff-only"
  description  = "Leave out the staff-only part of a handbook page"
  config = jsonencode({
    json = {
      components = [{
        fieldActions = [{ matcher = { path = "found.staff_only" }, action = "FILTER_ACTION_OMIT" }]
      }]
    }
  })
}

resource "dome_mcp_connection_filters" "docs" {
  workspace_id   = var.workspace_id
  mcp_connection = dome_mcp_connection.docs.name
  direction      = "response"
  filters        = [dome_filter.staff_only.name]
}
