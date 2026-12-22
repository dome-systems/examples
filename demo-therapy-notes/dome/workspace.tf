# Which workspace to set up. Every import needs this file, once.
#   First:       dome import dome/workspace.tf dome/practice.tf ../models/anthropic.tf
#   Then add one: dome import dome/workspace.tf dome/redact.tf
# The controls (redact, roles, approve) need the practice to exist, so import it first.
# Import matches by name, creates what is missing, and never deletes.
terraform {
  required_providers {
    dome = { source = "dome-systems/dome", version = ">= 0.1.0" }
  }
}

variable "workspace_id" { type = string }
