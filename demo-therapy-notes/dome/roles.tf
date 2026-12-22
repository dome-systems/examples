# Rules decide who can call each tool, from the signed-in person's groups.
# A tool that is not listed here is refused for everyone, delete_session included.
resource "dome_agent_rules_bundle" "roles" {
  workspace_id = var.workspace_id
  agent        = "notes-assistant"
  files = {
    "roles.cedar" = <<-EOT
      @id("practice.tools_by_role")
      forbid(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      )
      unless {
          principal has act_as && (
              (["notes/list_sessions", "notes/get_session_notes"].contains(resource.name) &&
                  principal.act_as.groups.containsAny(["therapists", "supervisors"])) ||
              (resource.name == "notes/get_patient_identity" &&
                  principal.act_as.groups.contains("therapists")) ||
              (["notes/list_billing_issues", "notes/get_billing_contact"].contains(resource.name) &&
                  principal.act_as.groups.contains("office-admins"))
          )
      };
    EOT
  }
}
