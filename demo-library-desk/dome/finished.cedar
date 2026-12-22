// The finished rules from the tutorial.

// Who may use which tool. A tool that is not listed is refused for everyone.
forbid(
    principal is Dome::Agent,
    action == Dome::Action::"mcp:call",
    resource is Dome::MCPTool
)
when { resource.connection_name == "library" }
unless {
    ["search_catalog", "place_hold"].contains(resource.tool_name) ||
    (["read_member", "waive_fee"].contains(resource.tool_name) &&
        principal has act_as && principal.act_as.groups.contains("librarians"))
};

// Being allowed to cancel a fee is not being allowed to cancel any fee.
forbid(
    principal is Dome::Agent,
    action == Dome::Action::"mcp:call",
    resource is Dome::MCPTool
)
when { resource.connection_name == "library" && resource.tool_name == "waive_fee" }
unless {
    resource has arguments && resource.arguments has dollars &&
    resource.arguments.dollars <= 10
};
