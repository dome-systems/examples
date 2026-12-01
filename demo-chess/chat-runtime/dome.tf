terraform {
  required_providers {
    dome = { source = "dome-systems/dome", version = ">= 0.1.0" }
  }
}

variable "workspace_id" { type = string }

# This is a standalone runtime agent. The gateway and pool already belong to
# the active workspace; import converges the agent and its policy by name.
resource "dome_agent" "chess_chat_demo" {
  workspace_id     = var.workspace_id
  name             = "chess-chat-demo"
  allowed_gateways = ["Default"]
}

resource "dome_agent_rules_bundle" "chess_chat_demo" {
  workspace_id = var.workspace_id
  agent        = dome_agent.chess_chat_demo.name
  files = {
    "chess-chat-demo.cedar" = <<-EOT
      permit (
        principal is Dome::Agent,
        action == Dome::Action::"llm:invoke",
        resource is Dome::LLMModel
      ) when {
        resource.pool == "pool/coach"
      };
    EOT
  }
}

resource "dome_agent_key" "runtime" {
  workspace_id = var.workspace_id
  agent        = dome_agent.chess_chat_demo.name
  name         = "runtime"
}

output "chess_chat_demo_token" {
  value     = dome_agent_key.runtime.token
  sensitive = true
}
