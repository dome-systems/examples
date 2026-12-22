# Dome tells the app about each paused loan, with a link that can decide it.
# Import this before approve-in-app.tf, and copy the secret it outputs.
variable "app_url" {
  type        = string
  description = "The public HTTPS address of the Museum loans app, where Dome sends paused loans."
}

resource "dome_webhook_destination" "loans" {
  workspace_id = var.workspace_id
  name         = "museum-loans"
  endpoint_url = "${var.app_url}/api/approvals/incoming"
}

resource "dome_webhook_subscription" "loans" {
  workspace_id = var.workspace_id
  name         = "museum-loans"
  destination  = dome_webhook_destination.loans.name
  event_types  = ["escalation.judgment.create", "escalation.judgment.resolve"]
}

# Shown once, by: dome import outputs JOB_ID
output "approvals_signing_secret" {
  value     = dome_webhook_destination.loans.signing_secret
  sensitive = true
}
