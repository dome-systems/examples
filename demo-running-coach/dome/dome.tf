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

resource "dome_gateway" "running_coach" {
  workspace_id = var.workspace_id
  name         = "running-coach"
}

resource "dome_mcp_connection" "club" {
  workspace_id  = var.workspace_id
  name          = "club"
  protocol      = "streamable-http"
  url           = "${var.demo_server_url}/running-club/mcp"
  auth_method   = "none"
  headers       = [{ name = "x-demo-token", source = "secret", secret = "DEMO_TOKEN" }]
  secret_values = { DEMO_TOKEN = var.demo_mcp_token }
}

resource "dome_gateway_tool_source" "club" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.running_coach.name
  mcp_connection = dome_mcp_connection.club.name
}

# demo_model is defined in the provider file you choose from ../models.
resource "dome_gateway_llm_model" "demo_model" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.running_coach.name
  llm_connection = dome_llm_connection.demo_model.name
}

# "required" refuses any call that does not carry a signed-in person's token.
resource "dome_agent" "running_coach" {
  workspace_id     = var.workspace_id
  name             = "running-coach"
  allowed_gateways = [dome_gateway.running_coach.name]
  act_as = {
    method   = "oidc"
    required = true
    # Sign-in is at the root of the server, even when the tools are under /api.
    oidc_discovery_url     = "${trimsuffix(var.demo_server_url, "/api")}/oidc"
    oidc_expected_audience = "running-coach"
  }
}

resource "dome_agent_rules_bundle" "running_coach" {
  workspace_id = var.workspace_id
  agent        = dome_agent.running_coach.name
  files = {
    "own-log.cedar" = <<-EOT
      // A runner may open one log: the one with their own ID on it.
      // The ID comes from the sign-in token, so nobody can type a different one.
      @id("coach.own_log_only")
      forbid(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      )
      when { resource.name == "club/get_training_log" }
      unless {
          principal has act_as &&
          resource has arguments &&
          resource.arguments has runner_id &&
          resource.arguments.runner_id == principal.act_as.sub
      };
    EOT
  }
}
