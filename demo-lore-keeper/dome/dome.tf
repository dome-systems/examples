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

resource "dome_gateway" "lore_keeper" {
  workspace_id = var.workspace_id
  name         = "lore-keeper"
}

resource "dome_mcp_connection" "lore" {
  workspace_id  = var.workspace_id
  name          = "lore"
  protocol      = "streamable-http"
  url           = "${var.demo_server_url}/lore/mcp"
  auth_method   = "none"
  headers       = [{ name = "x-demo-token", source = "secret", secret = "DEMO_TOKEN" }]
  secret_values = { DEMO_TOKEN = var.demo_mcp_token }
}

resource "dome_gateway_tool_source" "lore" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.lore_keeper.name
  mcp_connection = dome_mcp_connection.lore.name
}

# demo_model is defined in the provider file you choose from ../models.
resource "dome_gateway_llm_model" "demo_model" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.lore_keeper.name
  llm_connection = dome_llm_connection.demo_model.name
}

# Dome runs this agent. There is no loop to write and nothing to host.
resource "dome_managed_agent" "archivist" {
  workspace_id  = var.workspace_id
  name          = "archivist"
  default_model = dome_llm_connection.demo_model.name
  gateway       = dome_gateway.lore_keeper.name
  max_turns     = 8
  system_prompt = <<-PROMPT
    You are the Lorekeeper, who answers fans' questions about the game Lanternfall.

    Search the archive for every question and answer only from what it returns.
    Search with one or two plain words. If the archive has nothing, say so.
    Sound like someone who has lived in a damp tower with a lot of books: grand,
    brief, and slightly put out. Answer in at most three sentences of plain text,
    with no Markdown and no tool names.
  PROMPT
}

# Blocks any text with these words, in any case.
resource "dome_filter" "no_spoilers" {
  workspace_id = var.workspace_id
  name         = "no-spoilers"
  description  = "The unreleased ending of Lanternfall"
  config = jsonencode({
    text = {
      components = [{
        action   = "FILTER_ACTION_BLOCK"
        matchers = [{ substring = { value = "ninth lantern" } }]
      }]
    }
  })
}

# request: what goes to the model. It covers questions, and tool results too.
resource "dome_gateway_guards" "requests" {
  workspace_id = var.workspace_id
  gateway      = dome_gateway.lore_keeper.name
  direction    = "request"
  guards       = [dome_filter.no_spoilers.name]
}

# response: what the model writes back.
resource "dome_gateway_guards" "responses" {
  workspace_id = var.workspace_id
  gateway      = dome_gateway.lore_keeper.name
  direction    = "response"
  guards       = [dome_filter.no_spoilers.name]
}
