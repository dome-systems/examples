# The practice: its records, its assistant, and the people who sign in.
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

resource "dome_gateway" "therapy" {
  workspace_id = var.workspace_id
  name         = "therapy"
}

resource "dome_mcp_connection" "notes" {
  workspace_id  = var.workspace_id
  name          = "notes"
  protocol      = "streamable-http"
  url           = "${var.demo_server_url}/therapy-notes/mcp"
  auth_method   = "none"
  headers       = [{ name = "x-demo-token", source = "secret", secret = "DEMO_TOKEN" }]
  secret_values = { DEMO_TOKEN = var.demo_mcp_token }
}

resource "dome_gateway_tool_source" "notes" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.therapy.name
  mcp_connection = dome_mcp_connection.notes.name
}

# demo_model is defined in the provider file you choose from ../models.
resource "dome_gateway_llm_model" "demo_model" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.therapy.name
  llm_connection = dome_llm_connection.demo_model.name
}

# "required" refuses any call that does not carry a signed-in person's token.
resource "dome_agent" "notes_assistant" {
  workspace_id     = var.workspace_id
  name             = "notes-assistant"
  allowed_gateways = [dome_gateway.therapy.name]
  act_as = {
    method   = "oidc"
    required = true
    # The issuer address. Dome adds /.well-known/openid-configuration itself.
    # Sign-in is at the root of the server, even when the tools are under /api.
    oidc_discovery_url     = "${trimsuffix(var.demo_server_url, "/api")}/oidc"
    oidc_expected_audience = "therapy-notes"
  }
}
