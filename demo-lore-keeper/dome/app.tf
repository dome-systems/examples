# The agent for the web app, which runs its own loop. Skip this file if you only run the
# managed agent in dome.tf. Import it together with the files you used before:
#   dome import dome/dome.tf dome/app.tf ../models/anthropic.tf
resource "dome_agent" "lore_keeper" {
  workspace_id     = var.workspace_id
  name             = "lore-keeper"
  allowed_gateways = [dome_gateway.lore_keeper.name]
}
