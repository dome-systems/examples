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
