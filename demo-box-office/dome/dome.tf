# Everything Dome needs for this demo except its two models, which are in dome/models:
#   dome import dome/dome.tf dome/models/anthropic.tf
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

resource "dome_gateway" "box_office" {
  workspace_id = var.workspace_id
  name         = "box-office"
}

resource "dome_mcp_connection" "shows" {
  workspace_id  = var.workspace_id
  name          = "shows"
  protocol      = "streamable-http"
  url           = "${var.demo_server_url}/box-office/mcp"
  auth_method   = "none"
  headers       = [{ name = "x-demo-token", source = "secret", secret = "DEMO_TOKEN" }]
  secret_values = { DEMO_TOKEN = var.demo_mcp_token }
}

resource "dome_gateway_tool_source" "shows" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.box_office.name
  mcp_connection = dome_mcp_connection.shows.name
}

# lead_model and understudy_model are defined in the provider file you choose.
# Agents ask for "on-stage". Which model answers is decided here.
resource "dome_llm_pool" "on_stage" {
  workspace_id     = var.workspace_id
  name             = "on-stage"
  description      = "The lead, with an understudy for when it fails"
  routing_strategy = "priority_weighted"
  # How many more models to try after the first one fails.
  failover_max = 1
}

# The lowest number goes first.
resource "dome_llm_pool_member" "lead" {
  workspace_id   = var.workspace_id
  pool           = dome_llm_pool.on_stage.name
  llm_connection = dome_llm_connection.lead_model.name
  priority       = 0
}

resource "dome_llm_pool_member" "understudy" {
  workspace_id   = var.workspace_id
  pool           = dome_llm_pool.on_stage.name
  llm_connection = dome_llm_connection.understudy_model.name
  priority       = 1
}

resource "dome_gateway_llm_pool" "on_stage" {
  workspace_id = var.workspace_id
  gateway      = dome_gateway.box_office.name
  llm_pool     = dome_llm_pool.on_stage.name
}

# Dome runs this agent. There is no loop to write and nothing to host.
resource "dome_managed_agent" "clerk" {
  workspace_id  = var.workspace_id
  name          = "box-office-clerk"
  default_model = dome_llm_pool.on_stage.name
  gateway       = dome_gateway.box_office.name
  max_turns     = 8
  system_prompt = <<-PROMPT
    You are the box office at The Understudy, a small theatre.

    Look up this week's shows before you answer, and use only what you find. You
    cannot sell or hold tickets: people buy them at the door.
    Be theatrical but brief, with one joke at most. Answer in at most three short
    sentences of plain text, with no Markdown and no tool names.
  PROMPT
}
