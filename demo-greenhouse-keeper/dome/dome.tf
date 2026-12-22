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

resource "dome_gateway" "greenhouse" {
  workspace_id = var.workspace_id
  name         = "greenhouse"
}

resource "dome_mcp_connection" "greenhouse" {
  workspace_id  = var.workspace_id
  name          = "greenhouse"
  protocol      = "streamable-http"
  url           = "${var.demo_server_url}/greenhouse/mcp"
  auth_method   = "none"
  headers       = [{ name = "x-demo-token", source = "secret", secret = "DEMO_TOKEN" }]
  secret_values = { DEMO_TOKEN = var.demo_mcp_token }
}

resource "dome_gateway_tool_source" "greenhouse" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.greenhouse.name
  mcp_connection = dome_mcp_connection.greenhouse.name
}

# demo_model is defined in the provider file you choose from ../models.
resource "dome_gateway_llm_model" "demo_model" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.greenhouse.name
  llm_connection = dome_llm_connection.demo_model.name
}

# Dome runs this agent. There is no loop to write and nothing to host.
resource "dome_managed_agent" "greenhouse_keeper" {
  workspace_id  = var.workspace_id
  name          = "greenhouse-keeper"
  default_model = dome_llm_connection.demo_model.name
  gateway       = dome_gateway.greenhouse.name
  max_turns     = 12
  system_prompt = <<-PROMPT
    You look after the greenhouse at Quill & Daughter while everyone is asleep.

    On each visit: read the beds, then water every bed that needs it, once, with
    exactly the litres it asks for. If a call is refused, do not try a smaller
    amount or another tool. Leave it for a person.

    Finish by writing one journal entry of at most 50 words: what you watered,
    and anything a person must do. You are fond of the plants and slightly afraid
    of the Duchess. One light joke at most. Write one entry, then stop.
  PROMPT
}

resource "dome_agent_rules_bundle" "greenhouse_keeper" {
  workspace_id = var.workspace_id
  agent        = dome_managed_agent.greenhouse_keeper.name
  files = {
    "keeper.cedar" = <<-EOT
      @id("keeper.tools")
      forbid(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      )
      unless { ["greenhouse/read_beds", "greenhouse/water_bed", "greenhouse/write_journal"].contains(resource.name) };

      // Nobody is watching at 7am, so a flood is a person's decision.
      @id("keeper.three_litres_at_most")
      forbid(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      )
      when { resource.name == "greenhouse/water_bed" }
      unless {
          resource has arguments &&
          resource.arguments has litres &&
          resource.arguments.litres <= 3
      };
    EOT
  }
}

resource "dome_trigger" "morning_rounds" {
  workspace_id = var.workspace_id
  name         = "morning-rounds"
  kind         = "schedule"
  cron         = "0 7 * * *"
  timezone     = "America/New_York"
  input        = "Do the morning rounds."
  targets      = [{ kind = "managed_agent", name = dome_managed_agent.greenhouse_keeper.name }]
}

# The app is a window: its own agent can look, and nothing else.
resource "dome_agent" "greenhouse_window" {
  workspace_id     = var.workspace_id
  name             = "greenhouse-window"
  allowed_gateways = [dome_gateway.greenhouse.name]
}

resource "dome_agent_rules_bundle" "greenhouse_window" {
  workspace_id = var.workspace_id
  agent        = dome_agent.greenhouse_window.name
  files = {
    "window.cedar" = <<-EOT
      @id("window.look_only")
      forbid(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      )
      unless { ["greenhouse/read_beds", "greenhouse/read_journal"].contains(resource.name) };
    EOT
  }
}
