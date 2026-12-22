# Everything Dome needs for this demo except the model, which is in ../models:
#   dome import dome/dome.tf ../models/anthropic.tf
# Import matches by name, creates what is missing, and never deletes.
terraform {
  required_providers {
    dome = { source = "dome-systems/dome", version = ">= 0.1.0" }
  }
}

variable "workspace_id" { type = string }

variable "tensorlake_api_key" {
  type        = string
  sensitive   = true
  description = "Your Tensorlake API key. The sandboxes run in this account."
}

variable "tinyfish_api_key" {
  type        = string
  sensitive   = true
  description = "Your TinyFish API key. TinyFish drives the browser."
}

# Where the agent's runs happen: a fresh sandbox in your own account for each one.
resource "dome_compute" "tensorlake" {
  workspace_id         = var.workspace_id
  name                 = "tensorlake"
  provider_key         = "tensorlake"
  provider_credentials = { api_key = var.tensorlake_api_key }
}

resource "dome_gateway" "price_scout" {
  workspace_id = var.workspace_id
  name         = "price-scout"
}

resource "dome_mcp_connection" "tinyfish" {
  workspace_id  = var.workspace_id
  name          = "tinyfish"
  protocol      = "streamable-http"
  url           = "https://agent.tinyfish.ai/mcp"
  auth_method   = "none"
  headers       = [{ name = "Authorization", source = "secret", secret = "TINYFISH_AUTH" }]
  secret_values = { TINYFISH_AUTH = "Bearer ${var.tinyfish_api_key}" }
}

resource "dome_gateway_tool_source" "tinyfish" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.price_scout.name
  mcp_connection = dome_mcp_connection.tinyfish.name
}

# demo_model is defined in the provider file you choose from ../models.
resource "dome_gateway_llm_model" "demo_model" {
  workspace_id   = var.workspace_id
  gateway        = dome_gateway.price_scout.name
  llm_connection = dome_llm_connection.demo_model.name
}

resource "dome_managed_agent" "price_scout" {
  workspace_id    = var.workspace_id
  name            = "price-scout"
  default_model   = dome_llm_connection.demo_model.name
  gateway         = dome_gateway.price_scout.name
  compute         = dome_compute.tensorlake.name
  max_turns       = 40
  max_run_seconds = 1800

  # What the agent may do inside its own sandbox.
  local_tools = {
    allow = ["write_file(/tmp/work/*)", "read_file(/tmp/work/*)", "bash(sleep *)"]
    deny  = ["bash(curl *)", "bash(wget *)"]
  }

  system_prompt = <<-PROMPT
    You are price-scout. Each run checks one product at one retailer and reports what you find.

    The run's input names the product, the retailer and the retailer's URL.

    1. Call tinyfish/run_web_automation_async once, with that URL and a goal that asks for the product's current price, whether it is in stock, and the product page URL. It returns a run_id.
    2. Wait for it: run `sleep 30` with bash, then call tinyfish/get_run with id set to that run_id. Repeat until its status is COMPLETED, FAILED or CANCELLED. Do not start a second automation. If it is still not finished after 15 checks, call tinyfish/cancel_run with id set to that run_id, then report nulls with "timed_out": true.
    3. Write one JSON object to /tmp/work/result.json with the fields: item, site, price_usd (a number, or null if none was found), in_stock (true, false or null), product_url, checked_at (use {{dome.now}}).
    4. Finish with that same JSON object as your final answer, and nothing else.

    If a tool call is refused, do not try another route to the site. Write the JSON with price_usd and in_stock set to null, add "refused": true, and finish.
  PROMPT
}

resource "dome_agent_rules_bundle" "price_scout" {
  workspace_id = var.workspace_id
  agent        = dome_managed_agent.price_scout.name
  # The rule names the tinyfish connection, so that has to exist first.
  depends_on = [dome_gateway_tool_source.tinyfish]
  files = {
    "price-scout.cedar" = <<-EOT
      // The browser may open these five shops, and nothing else.
      @id("price_scout.approved_shops")
      forbid(
          principal is Dome::Agent,
          action == Dome::Action::"mcp:call",
          resource is Dome::MCPTool
      )
      unless {
          resource.connection_name == "tinyfish" &&
          resource has tool_name &&
          (
              ["get_run", "cancel_run"].contains(resource.tool_name) ||
              resource.tool_name == "run_web_automation_async" &&
              resource has arguments &&
              resource.arguments has url &&
              (
                  resource.arguments.url like "https://www.patagonia.com/*" ||
                  resource.arguments.url like "https://www.rei.com/*" ||
                  resource.arguments.url like "https://www.backcountry.com/*" ||
                  resource.arguments.url like "https://www.nordstrom.com/*" ||
                  resource.arguments.url like "https://www.zappos.com/*"
              )
          )
      };
    EOT
  }
}

# One run for each row below. Dome fills in {{item}}, {{site}}, and {{url}}.
resource "dome_trigger" "price_check" {
  workspace_id        = var.workspace_id
  name                = "price-check"
  kind                = "webhook"
  input               = "Product: {{item}}. Retailer: {{site}}. URL: {{url}}"
  max_concurrent_runs = 1
  targets             = [{ kind = "managed_agent", name = dome_managed_agent.price_scout.name }]
  fan_out = {
    enabled = true
    data    = <<-CSV
      item,site,url
      Patagonia Better Sweater,Patagonia,https://www.patagonia.com/search/?q=better+sweater
      Patagonia Better Sweater,REI,https://www.rei.com/search?q=patagonia+better+sweater
      Patagonia Better Sweater,Backcountry,https://www.backcountry.com/search?q=patagonia+better+sweater
      Patagonia Better Sweater,Nordstrom,https://www.nordstrom.com/sr?keyword=patagonia+better+sweater
      Patagonia Better Sweater,Zappos,https://www.zappos.com/search?term=patagonia+better+sweater
      Patagonia Better Sweater,eBay,https://www.ebay.com/sch/i.html?_nkw=patagonia+better+sweater
    CSV
  }
}
