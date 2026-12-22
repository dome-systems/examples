# Which workspace to set up. Every import needs this file, once.
#   First:  dome import dome/workspace.tf dome/dome.tf dome/approve-in-dome.tf ../models/anthropic.tf
# Then, only to let the curator decide inside the app:
#   dome import dome/workspace.tf dome/webhook.tf
#   dome import dome/workspace.tf dome/webhook.tf dome/approve-in-app.tf
# Import matches by name, creates what is missing, and never deletes.
terraform {
  required_providers {
    dome = { source = "dome-systems/dome", version = ">= 0.1.0" }
  }
}

variable "workspace_id" { type = string }
