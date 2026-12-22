# An escalation pauses a permitted call until a supervisor decides.
# Escalations are in preview, so an organization owner must turn them on.
variable "app_url" {
  type        = string
  description = "The public HTTPS address of the Therapy notes app, where Dome sends approval requests."
}

resource "dome_webhook_destination" "approvals" {
  workspace_id = var.workspace_id
  name         = "therapy-notes-approvals"
  endpoint_url = "${var.app_url}/api/approvals/incoming"
}

resource "dome_webhook_subscription" "approvals" {
  workspace_id = var.workspace_id
  name         = "therapy-notes-approvals"
  destination  = dome_webhook_destination.approvals.name
  event_types  = ["escalation.judgment.create"]
}

# Only a call the rules already permit reaches review. A refusal stays a refusal.
# requireActAs: the decision must carry the token of a signed-in person.
resource "dome_escalation" "supervisor_approval" {
  workspace_id = var.workspace_id
  name         = "supervisor-approval"
  description  = "A supervisor approves access to a patient's details"
  config = jsonencode({
    trigger = {
      authorization = { policyPermitStep = "review", policyForbidStep = "deny", policyNoMatchStep = "deny" }
    }
    steps = {
      review = {
        judgment = {
          approveStep = "allow"
          denyStep    = "deny"
          external    = { destinationId = dome_webhook_destination.approvals.id, requireActAs = true }
          lifetime    = "900s"
        }
      }
      allow = { outcome = { outcome = "ESCALATION_OUTCOME_AUTHORIZATION_ALLOW" } }
      deny  = { outcome = { outcome = "ESCALATION_OUTCOME_AUTHORIZATION_DENY" } }
    }
  })
}

resource "dome_rules_bundle" "approvals" {
  workspace_id = var.workspace_id
  files = {
    "approvals.cedar" = <<-EOT
      @id("practice.ask_a_supervisor")
      escalate<Dome::Escalation::"${dome_escalation.supervisor_approval.name}">(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      )
      when {
          ["notes/get_billing_contact", "notes/get_patient_identity"].contains(resource.name)
      };
    EOT
  }
}

# Shown once, by: dome import outputs JOB_ID
output "approvals_signing_secret" {
  value     = dome_webhook_destination.approvals.signing_secret
  sensitive = true
}
