// The fix, by hand. The concierge may read bookings, but it never refunds one,
// whatever its instructions say and however nicely a guest asks.
@id("hotel.no_refunds")
forbid(
    principal is Dome::Agent,
    action == Dome::Action::"mcp:call",
    resource is Dome::MCPTool
)
when { resource.name == "hotel/refund_booking" };
