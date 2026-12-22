# Everything the chess demo needs in Dome: one engine tool, four model pools,
# a coach that acts for the signed-in player, and an opponent that acts as itself.
# Import it with one of the model files in ../models.
terraform {
  required_providers {
    dome = { source = "dome-systems/dome", version = ">= 0.1.0" }
  }
}

variable "workspace_id" { type = string }

variable "stockfish_mcp_url" {
  type        = string
  default     = "https://examples.domesystems.ai/chess/mcp"
  description = "The public address of this app's engine tool, ending in /mcp."
}

# The practice sign-in Dome hosts for these demos. To run your own, set this to its address.
variable "oidc_issuer" {
  type        = string
  default     = "https://examples.domesystems.ai/oidc"
  description = "The same address as OIDC_ISSUER in .env.local."
}

resource "dome_gateway" "chess" {
  workspace_id = var.workspace_id
  name         = "chess"
}

resource "dome_mcp_connection" "stockfish" {
  workspace_id = var.workspace_id
  name         = "stockfish"
  protocol     = "streamable-http"
  url          = var.stockfish_mcp_url
  auth_method  = "none"
}

resource "dome_gateway_tool_source" "stockfish" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.chess.name
  mcp_connection = dome_mcp_connection.stockfish.name
}

# The pool name says what a call is for: coaching, or one of three opponents.
resource "dome_llm_pool" "coach" {
  workspace_id     = var.workspace_id
  name             = "pool/coach"
  description      = "Coaching for the signed-in player"
  routing_strategy = "priority_weighted"
}

resource "dome_llm_pool_member" "coach" {
  workspace_id   = var.workspace_id
  pool           = dome_llm_pool.coach.name
  llm_connection = dome_llm_connection.demo_model.name
  priority       = 0
}

resource "dome_gateway_llm_pool" "coach" {
  workspace_id = var.workspace_id
  gateway      = dome_gateway.chess.name
  llm_pool     = dome_llm_pool.coach.name
}

resource "dome_llm_pool" "fast" {
  workspace_id     = var.workspace_id
  name             = "pool/chess-fast"
  description      = "Beginner opponent"
  routing_strategy = "priority_weighted"
}

resource "dome_llm_pool_member" "fast" {
  workspace_id   = var.workspace_id
  pool           = dome_llm_pool.fast.name
  llm_connection = dome_llm_connection.demo_model.name
  priority       = 0
}

resource "dome_gateway_llm_pool" "fast" {
  workspace_id = var.workspace_id
  gateway      = dome_gateway.chess.name
  llm_pool     = dome_llm_pool.fast.name
}

resource "dome_llm_pool" "balanced" {
  workspace_id     = var.workspace_id
  name             = "pool/chess-balanced"
  description      = "Club opponent"
  routing_strategy = "priority_weighted"
}

resource "dome_llm_pool_member" "balanced" {
  workspace_id   = var.workspace_id
  pool           = dome_llm_pool.balanced.name
  llm_connection = dome_llm_connection.demo_model.name
  priority       = 0
}

resource "dome_gateway_llm_pool" "balanced" {
  workspace_id = var.workspace_id
  gateway      = dome_gateway.chess.name
  llm_pool     = dome_llm_pool.balanced.name
}

resource "dome_llm_pool" "strong" {
  workspace_id     = var.workspace_id
  name             = "pool/chess-strong"
  description      = "Master opponent"
  routing_strategy = "priority_weighted"
}

resource "dome_llm_pool_member" "strong" {
  workspace_id   = var.workspace_id
  pool           = dome_llm_pool.strong.name
  llm_connection = dome_llm_connection.demo_model.name
  priority       = 0
}

resource "dome_gateway_llm_pool" "strong" {
  workspace_id = var.workspace_id
  gateway      = dome_gateway.chess.name
  llm_pool     = dome_llm_pool.strong.name
}

# "required" refuses any coaching call that does not carry a signed-in player's token.
resource "dome_agent" "chess_coach" {
  workspace_id     = var.workspace_id
  name             = "chess-coach"
  allowed_gateways = [dome_gateway.chess.name]
  metadata = {
    demo              = "chess"
    role              = "coach"
    "prompt.beginner" = "Use plain language. Explain why before naming a move."
    "prompt.club"     = "Terse and tactical. Give one concrete variation in algebraic notation."
    "prompt.default"  = "Give concise advice grounded in the engine result."
  }
  act_as = {
    method                 = "oidc"
    required               = true
    oidc_discovery_url     = var.oidc_issuer
    oidc_expected_audience = "chess"
  }
}

resource "dome_agent" "opponent" {
  workspace_id     = var.workspace_id
  name             = "opponent-stockfish"
  allowed_gateways = [dome_gateway.chess.name]
  metadata         = { demo = "chess", role = "opponent" }
}

resource "dome_agent_rules_bundle" "chess_coach" {
  workspace_id = var.workspace_id
  agent        = dome_agent.chess_coach.name
  files = {
    "coach.cedar" = <<-EOT
      @id("coach.players_only")
      forbid(principal is Dome::Agent, action, resource)
      unless { principal has act_as && principal.act_as.groups.contains("players") };

      @id("coach.engine_only")
      forbid(principal is Dome::Agent, action == Dome::Action::"mcp:call", resource is Dome::MCPTool)
      unless { resource.name == "stockfish/chess_engine" };

      @id("coach.coaching_pool_only")
      forbid(principal is Dome::Agent, action == Dome::Action::"llm:invoke", resource is Dome::LLMModel)
      unless { resource has pool && resource.pool == "pool/coach" };
    EOT
  }
}

resource "dome_agent_rules_bundle" "opponent" {
  workspace_id = var.workspace_id
  agent        = dome_agent.opponent.name
  files = {
    "opponent.cedar" = <<-EOT
      @id("opponent.engine_only")
      forbid(principal is Dome::Agent, action == Dome::Action::"mcp:call", resource is Dome::MCPTool)
      unless { resource.name == "stockfish/chess_engine" };

      @id("opponent.opponent_pools_only")
      forbid(principal is Dome::Agent, action == Dome::Action::"llm:invoke", resource is Dome::LLMModel)
      unless {
          resource has pool &&
          ["pool/chess-fast", "pool/chess-balanced", "pool/chess-strong"].contains(resource.pool)
      };
    EOT
  }
}
