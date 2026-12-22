# Lets the curator decide inside the app. It changes the escalation that
# approve-in-dome.tf made, and needs webhook.tf.
# requireActAs: a decision through the link must carry the token of a signed-in person.
# allowOperatorFallback: someone in Dome can still decide instead.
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
        judgment = {
          approveStep = "allow"
          denyStep    = "deny"
          external    = { destinationId = dome_webhook_destination.loans.id, requireActAs = true, allowOperatorFallback = true }
          lifetime    = "900s"
        }
      }
      allow = { outcome = { outcome = "ESCALATION_OUTCOME_AUTHORIZATION_ALLOW" } }
      deny  = { outcome = { outcome = "ESCALATION_OUTCOME_AUTHORIZATION_DENY" } }
    }
  })
}

resource "dome_agent_rules_bundle" "museum_loans" {
  workspace_id = var.workspace_id
  agent        = "museum-loans"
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
