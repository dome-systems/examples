# Everything Dome needs for this demo except the model, which is in ../models:
#   dome import dome/dome.tf ../models/anthropic.tf
# Import matches by name, creates what is missing, and never deletes.
terraform {
  required_providers {
    dome = { source = "dome-systems/dome", version = ">= 0.1.0" }
  }
}

variable "workspace_id" { type = string }

# The tool server Dome hosts for these demos. To run your own, set this to its address.
variable "demo_server_url" {
  type        = string
  default     = "https://examples.domesystems.ai/api"
  description = "The public address of demo-servers, for example https://example.trycloudflare.com."
}

# The hosted server is open, so this is not a secret. Your own server needs a real one.
variable "demo_mcp_token" {
  type        = string
  sensitive   = true
  default     = "public"
  description = "DEMO_MCP_TOKEN from demo-servers/.env."
}

variable "app_url" {
  type        = string
  description = "The public HTTPS address of the Trip planner app, where the stay booker answers."
}

resource "dome_gateway" "trip_planner" {
  workspace_id = var.workspace_id
  name         = "trip-planner"
}

resource "dome_mcp_connection" "trips" {
  workspace_id  = var.workspace_id
  name          = "trips"
  protocol      = "streamable-http"
  url           = "${var.demo_server_url}/trips/mcp"
  auth_method   = "none"
  headers       = [{ name = "x-demo-token", source = "secret", secret = "DEMO_TOKEN" }]
  secret_values = { DEMO_TOKEN = var.demo_mcp_token }
}

resource "dome_gateway_tool_source" "trips" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.trip_planner.name
  mcp_connection = dome_mcp_connection.trips.name
}

# demo_model is defined in the provider file you choose from ../models.
resource "dome_gateway_llm_model" "demo_model" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.trip_planner.name
  llm_connection = dome_llm_connection.demo_model.name
}

# "required" refuses any call that does not carry a signed-in person's token.
resource "dome_agent" "trip_planner" {
  workspace_id     = var.workspace_id
  name             = "trip-planner"
  allowed_gateways = [dome_gateway.trip_planner.name]
  act_as = {
    method   = "oidc"
    required = true
    # Sign-in is at the root of the server, even when the tools are under /api.
    oidc_discovery_url     = "${trimsuffix(var.demo_server_url, "/api")}/oidc"
    oidc_expected_audience = "trip-planner"
  }
}

# invocations lets other agents call this one, through Dome, at its Agent Card.
resource "dome_agent" "stay_booker" {
  workspace_id     = var.workspace_id
  name             = "stay-booker"
  allowed_gateways = [dome_gateway.trip_planner.name]
  invocations = [{
    protocol = "a2a"
    url      = "${var.app_url}/api/stay-booker/.well-known/agent-card.json"
  }]
}

# The planner finds places and may ask the stay booker. It cannot touch a room itself.
resource "dome_agent_rules_bundle" "trip_planner" {
  workspace_id = var.workspace_id
  agent        = dome_agent.trip_planner.name
  files = {
    "planner.cedar" = <<-EOT
      @id("planner.places_only")
      forbid(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      )
      unless { resource.name == "trips/search_places" };

      @id("planner.may_ask_the_stay_booker")
      permit(
          principal == Dome::Agent::"${dome_agent.trip_planner.name}",
          action in [Dome::Action::"agent:discover", Dome::Action::"agent:call"],
          resource == Dome::Agent::"${dome_agent.stay_booker.name}"
      );
    EOT
  }
}

# The booker can hold rooms, but only when the planner asked.
resource "dome_agent_rules_bundle" "stay_booker" {
  workspace_id = var.workspace_id
  agent        = dome_agent.stay_booker.name
  files = {
    "booker.cedar" = <<-EOT
      @id("booker.stays_only")
      forbid(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      )
      unless { ["trips/search_stays", "trips/hold_room"].contains(resource.name) };

      // Holding a room needs the planner above it. Called any other way, it is refused.
      @id("booker.only_for_the_planner")
      forbid(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      )
      when { resource.name == "trips/hold_room" }
      unless { principal.chain.contains(Dome::Agent::"${dome_agent.trip_planner.name}") };
    EOT
  }
}
