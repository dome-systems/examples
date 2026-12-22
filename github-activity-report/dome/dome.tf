# Everything Dome needs for the report except the model, which is in ../models:
#   dome import dome/dome.tf ../models/anthropic.tf
# Import matches by name, creates what is missing, and never deletes.
terraform {
  required_providers {
    dome = { source = "dome-systems/dome", version = ">= 0.1.0" }
  }
}

variable "workspace_id" { type = string }

variable "github_token" {
  type        = string
  sensitive   = true
  description = "A fine-grained GitHub token that can read issues and pull requests."
}

resource "dome_gateway" "github_report" {
  workspace_id = var.workspace_id
  name         = "github-report"
}

# GitHub's own server. It offers tools that write as well as read. The rules below
# decide which ones the report may use.
resource "dome_mcp_connection" "github" {
  workspace_id  = var.workspace_id
  name          = "github"
  protocol      = "streamable-http"
  url           = "https://api.githubcopilot.com/mcp/"
  auth_method   = "none"
  headers       = [{ name = "Authorization", source = "secret", secret = "GITHUB_AUTH" }]
  secret_values = { GITHUB_AUTH = "Bearer ${var.github_token}" }
}

resource "dome_gateway_tool_source" "github" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.github_report.name
  mcp_connection = dome_mcp_connection.github.name
}

# demo_model is defined in the provider file you choose from ../models.
resource "dome_gateway_llm_model" "demo_model" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.github_report.name
  llm_connection = dome_llm_connection.demo_model.name
}

# This agent acts for nobody, so there is no act_as.
resource "dome_agent" "github_activity_report" {
  workspace_id     = var.workspace_id
  name             = "github-activity-report"
  allowed_gateways = [dome_gateway.github_report.name]
}

resource "dome_agent_rules_bundle" "github_activity_report" {
  workspace_id = var.workspace_id
  agent        = dome_agent.github_activity_report.name
  # The rule names the github tools, so their connection has to exist first.
  depends_on = [dome_gateway_tool_source.github]
  files = {
    "report.cedar" = <<-EOT
      @id("report.two_reads_only")
      forbid(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      )
      unless { ["github/list_issues", "github/search_pull_requests"].contains(resource.name) };
    EOT
  }
}
