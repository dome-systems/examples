// Who may spend at Snack HQ. Change buyer@example.com to the email of the person
// who holds the snack budget. They must also be on the gateway's sign-in list.
//
// Everyone on that list can already use every tool: Dome writes that rule itself.
// So this rule takes something away. A forbid wins over any permit.
@id("snacks.only_the_buyer_orders")
forbid(
    principal is Dome::Agent,
    action == Dome::Action::"mcp:call",
    resource is Dome::MCPTool
)
when { resource.name == "snacks/order_snacks" }
unless {
    principal has act_as &&
    principal.act_as has email &&
    principal.act_as.email == "buyer@example.com"
};
