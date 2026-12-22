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

resource "dome_gateway" "festival_planner" {
  workspace_id = var.workspace_id
  name         = "festival-planner"
}

resource "dome_mcp_connection" "festival" {
  workspace_id  = var.workspace_id
  name          = "festival"
  protocol      = "streamable-http"
  url           = "${var.demo_server_url}/festival/mcp"
  auth_method   = "none"
  headers       = [{ name = "x-demo-token", source = "secret", secret = "DEMO_TOKEN" }]
  secret_values = { DEMO_TOKEN = var.demo_mcp_token }
}

resource "dome_gateway_tool_source" "festival" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.festival_planner.name
  mcp_connection = dome_mcp_connection.festival.name
}

# demo_model is defined in the provider file you choose from ../models.
resource "dome_gateway_llm_model" "demo_model" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.festival_planner.name
  llm_connection = dome_llm_connection.demo_model.name
}

# The planner writes the plan. It has no tools of its own.
resource "dome_agent" "festival_planner" {
  workspace_id     = var.workspace_id
  name             = "festival-planner"
  allowed_gateways = [dome_gateway.festival_planner.name]
}

resource "dome_agent_rules_bundle" "festival_planner" {
  workspace_id = var.workspace_id
  agent        = dome_agent.festival_planner.name
  files = {
    "planner.cedar" = <<-EOT
      @id("planner.no_tools")
      forbid(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      );
    EOT
  }
}

# Three scouts, one tool each.
resource "dome_agent" "lineup_scout" {
  workspace_id     = var.workspace_id
  name             = "lineup-scout"
  allowed_gateways = [dome_gateway.festival_planner.name]
}

resource "dome_agent_rules_bundle" "lineup_scout" {
  workspace_id = var.workspace_id
  agent        = dome_agent.lineup_scout.name
  files = {
    "scout.cedar" = <<-EOT
      @id("scout.one_tool")
      forbid(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      )
      unless { resource.name == "festival/get_lineup" };
    EOT
  }
}

resource "dome_agent" "weather_scout" {
  workspace_id     = var.workspace_id
  name             = "weather-scout"
  allowed_gateways = [dome_gateway.festival_planner.name]
}

resource "dome_agent_rules_bundle" "weather_scout" {
  workspace_id = var.workspace_id
  agent        = dome_agent.weather_scout.name
  files = {
    "scout.cedar" = <<-EOT
      @id("scout.one_tool")
      forbid(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      )
      unless { resource.name == "festival/get_forecast" };
    EOT
  }
}

resource "dome_agent" "food_scout" {
  workspace_id     = var.workspace_id
  name             = "food-scout"
  allowed_gateways = [dome_gateway.festival_planner.name]
}

resource "dome_agent_rules_bundle" "food_scout" {
  workspace_id = var.workspace_id
  agent        = dome_agent.food_scout.name
  files = {
    "scout.cedar" = <<-EOT
      @id("scout.one_tool")
      forbid(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      )
      unless { resource.name == "festival/get_food_stalls" };
    EOT
  }
}
