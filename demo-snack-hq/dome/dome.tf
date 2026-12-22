# Everything Dome needs for this demo. People bring their own model, in their editor:
#   dome import dome/dome.tf
# The rules are in snacks.cedar. They go on an agent that Dome creates with this
# gateway, so they need a second command.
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

variable "people" {
  type        = string
  description = "Who may sign in: the emails of their Dome accounts, separated by commas. Matched exactly."
}

# Interactive access replaces shared keys. Each person signs in to Dome from their
# own editor, and every call carries who they are.
resource "dome_gateway" "snack_hq" {
  workspace_id = var.workspace_id
  name         = "snack-hq"
  interactive_access = {
    enabled        = true
    allowed_emails = [for email in split(",", var.people) : trimspace(email)]
  }
}

resource "dome_mcp_connection" "snacks" {
  workspace_id  = var.workspace_id
  name          = "snacks"
  protocol      = "streamable-http"
  url           = "${var.demo_server_url}/snacks/mcp"
  auth_method   = "none"
  headers       = [{ name = "x-demo-token", source = "secret", secret = "DEMO_TOKEN" }]
  secret_values = { DEMO_TOKEN = var.demo_mcp_token }
}

resource "dome_gateway_tool_source" "snacks" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.snack_hq.name
  mcp_connection = dome_mcp_connection.snacks.name
}
