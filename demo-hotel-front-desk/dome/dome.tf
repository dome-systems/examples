# What your colleagues have already set up, except the model, which is in ../models:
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

# The operator owns the gateway and what is on it.
resource "dome_gateway" "hotel" {
  workspace_id = var.workspace_id
  name         = "hotel"
}

resource "dome_mcp_connection" "hotel" {
  workspace_id  = var.workspace_id
  name          = "hotel"
  protocol      = "streamable-http"
  url           = "${var.demo_server_url}/hotel/mcp"
  auth_method   = "none"
  headers       = [{ name = "x-demo-token", source = "secret", secret = "DEMO_TOKEN" }]
  secret_values = { DEMO_TOKEN = var.demo_mcp_token }
}

resource "dome_gateway_tool_source" "hotel" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.hotel.name
  mcp_connection = dome_mcp_connection.hotel.name
}

# demo_model is defined in the provider file you choose from ../models.
resource "dome_gateway_llm_model" "demo_model" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.hotel.name
  llm_connection = dome_llm_connection.demo_model.name
}

# Security owns the rules. This one covers every agent in the workspace.
resource "dome_rules_bundle" "hotel" {
  workspace_id = var.workspace_id
  files = {
    "hotel.cedar" = <<-EOT
      // Agents may look things up. Anything else, refunds included, needs a person.
      @id("hotel.read_only")
      forbid(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      )
      unless { ["hotel/hotel_info", "hotel/get_booking"].contains(resource.name) };
    EOT
  }
}

# There is deliberately no agent here. The developer registers it in the tutorial.
