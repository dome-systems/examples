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

resource "dome_gateway" "recipe_studio" {
  workspace_id = var.workspace_id
  name         = "recipe-studio"
}

resource "dome_mcp_connection" "pantry" {
  workspace_id  = var.workspace_id
  name          = "pantry"
  protocol      = "streamable-http"
  url           = "${var.demo_server_url}/pantry/mcp"
  auth_method   = "none"
  headers       = [{ name = "x-demo-token", source = "secret", secret = "DEMO_TOKEN" }]
  secret_values = { DEMO_TOKEN = var.demo_mcp_token }
}

resource "dome_gateway_tool_source" "pantry" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.recipe_studio.name
  mcp_connection = dome_mcp_connection.pantry.name
}

# quick_model and careful_model are defined in the provider file you choose.
# Everyone gets this pool, unless another one matches them first.
resource "dome_llm_pool" "everyday" {
  workspace_id     = var.workspace_id
  name             = "everyday"
  description      = "Quick recipes for home cooks"
  routing_strategy = "priority_weighted"
  is_default       = true
}

resource "dome_llm_pool_member" "everyday_quick" {
  workspace_id   = var.workspace_id
  pool           = dome_llm_pool.everyday.name
  llm_connection = dome_llm_connection.quick_model.name
  priority       = 0
}

# Chosen for head chefs, from the role in their sign-in token.
resource "dome_llm_pool" "test_kitchen" {
  workspace_id     = var.workspace_id
  name             = "test-kitchen"
  description      = "The careful model, with the quick one as a spare"
  routing_strategy = "priority_weighted"
  match_when       = jsonencode({ "principal.act_as.roles" = { contains = "head-chef" } })
  # One pool at a time: creating both at once can fail.
  depends_on = [dome_llm_pool.everyday]
}

resource "dome_llm_pool_member" "kitchen_careful" {
  workspace_id   = var.workspace_id
  pool           = dome_llm_pool.test_kitchen.name
  llm_connection = dome_llm_connection.careful_model.name
  priority       = 0
}

# Used only when the careful model fails.
resource "dome_llm_pool_member" "kitchen_spare" {
  workspace_id   = var.workspace_id
  pool           = dome_llm_pool.test_kitchen.name
  llm_connection = dome_llm_connection.quick_model.name
  priority       = 1
}

resource "dome_gateway_llm_pool" "everyday" {
  workspace_id = var.workspace_id
  gateway      = dome_gateway.recipe_studio.name
  llm_pool     = dome_llm_pool.everyday.name
}

resource "dome_gateway_llm_pool" "test_kitchen" {
  workspace_id = var.workspace_id
  gateway      = dome_gateway.recipe_studio.name
  llm_pool     = dome_llm_pool.test_kitchen.name
}

# "required" refuses any call that does not carry a signed-in person's token.
resource "dome_agent" "recipe_studio" {
  workspace_id     = var.workspace_id
  name             = "recipe-studio"
  allowed_gateways = [dome_gateway.recipe_studio.name]
  act_as = {
    method   = "oidc"
    required = true
    # Sign-in is at the root of the server, even when the tools are under /api.
    oidc_discovery_url     = "${trimsuffix(var.demo_server_url, "/api")}/oidc"
    oidc_expected_audience = "recipe-studio"
  }
}
