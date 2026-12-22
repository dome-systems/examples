# Guards decide which fields come back, for every caller.
# Each tool returns its data under its own key, so each gets its own treatment.
resource "dome_filter" "patient_details" {
  workspace_id = var.workspace_id
  name         = "patient-details"
  description  = "Return only the patient details each tool is for"
  config = jsonencode({
    json = {
      components = [{
        fieldActions = [
          # get_session_notes: no identity at all.
          { matcher = { path = "patient.full_name" }, action = "FILTER_ACTION_REDACT" },
          { matcher = { path = "patient.date_of_birth" }, action = "FILTER_ACTION_REDACT" },
          { matcher = { path = "patient.home_address" }, action = "FILTER_ACTION_REDACT" },
          { matcher = { path = "patient.phone" }, action = "FILTER_ACTION_REDACT" },
          { matcher = { path = "patient.insurance_id" }, action = "FILTER_ACTION_REDACT" },
          { matcher = { path = "transcript" }, action = "FILTER_ACTION_OMIT" },
          # get_billing_contact: phone and insurance only.
          { matcher = { path = "contact.full_name" }, action = "FILTER_ACTION_OMIT" },
          { matcher = { path = "contact.date_of_birth" }, action = "FILTER_ACTION_OMIT" },
          { matcher = { path = "contact.home_address" }, action = "FILTER_ACTION_OMIT" },
          # get_patient_identity: no billing details.
          { matcher = { path = "identity.phone" }, action = "FILTER_ACTION_OMIT" },
          { matcher = { path = "identity.insurance_id" }, action = "FILTER_ACTION_OMIT" },
          # Any tool: a record under legal hold never comes back.
          { matcher = { path = "sealed_note" }, action = "FILTER_ACTION_BLOCK" },
        ]
      }]
    }
  })
}

resource "dome_mcp_connection_filters" "notes" {
  workspace_id   = var.workspace_id
  mcp_connection = "notes"
  direction      = "response"
  filters        = [dome_filter.patient_details.name]
}
