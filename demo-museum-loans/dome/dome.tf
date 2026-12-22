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

resource "dome_gateway" "museum_loans" {
  workspace_id = var.workspace_id
  name         = "museum-loans"
}

resource "dome_mcp_connection" "museum" {
  workspace_id  = var.workspace_id
  name          = "museum"
  protocol      = "streamable-http"
  url           = "${var.demo_server_url}/museum/mcp"
  auth_method   = "none"
  headers       = [{ name = "x-demo-token", source = "secret", secret = "DEMO_TOKEN" }]
  secret_values = { DEMO_TOKEN = var.demo_mcp_token }
}

resource "dome_gateway_tool_source" "museum" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.museum_loans.name
  mcp_connection = dome_mcp_connection.museum.name
}

# demo_model is defined in the provider file you choose from ../models.
resource "dome_gateway_llm_model" "demo_model" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.museum_loans.name
  llm_connection = dome_llm_connection.demo_model.name
}

resource "dome_agent" "museum_loans" {
  workspace_id     = var.workspace_id
  name             = "museum-loans"
  allowed_gateways = [dome_gateway.museum_loans.name]
}

# An escalation pauses a call until a person decides, in Dome.
# Escalations are in preview, so an organization owner must turn them on.
resource "dome_escalation" "curator_approval" {
  workspace_id = var.workspace_id
  name         = "curator-approval"
  description  = "A curator approves each loan"
  config = jsonencode({
    trigger = {
      authorization = { policyPermitStep = "review", policyForbidStep = "deny", policyNoMatchStep = "deny" }
    }
    steps = {
      review = {
        judgment = { approveStep = "allow", denyStep = "deny", operator = {}, lifetime = "900s" }
      }
      allow = { outcome = { outcome = "ESCALATION_OUTCOME_AUTHORIZATION_ALLOW" } }
      deny  = { outcome = { outcome = "ESCALATION_OUTCOME_AUTHORIZATION_DENY" } }
    }
  })
}

resource "dome_agent_rules_bundle" "museum_loans" {
  workspace_id = var.workspace_id
  agent        = dome_agent.museum_loans.name
  files = {
    "loans.cedar" = <<-EOT
      @id("loans.ask_the_curator")
      escalate<Dome::Escalation::"${dome_escalation.curator_approval.name}">(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      )
      when { resource.name == "museum/loan_object" };
    EOT
  }
}
