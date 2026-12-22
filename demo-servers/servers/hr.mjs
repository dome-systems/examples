/**
 * An invented company's HR, finance, IT, and sales records, for the get started tutorials.
 * Every tool returns the same record whatever you ask for, so the tutorials' answers never change.
 */
const fixed = (value) => () => ({ content: [{ type: "text", text: JSON.stringify(value, null, 2) }] });

export default {
  name: "hr",
  tools: [
    {
      name: "hr/list_employees",
      description: "List all employees",
      inputSchema: { type: "object", properties: {} },
      run: fixed([
        { id: "E001", name: "Alice Johnson", department: "Engineering", title: "Senior Engineer" },
        { id: "E002", name: "Bob Smith", department: "Marketing", title: "Marketing Manager" },
        { id: "E003", name: "Carol Williams", department: "Engineering", title: "Staff Engineer" },
        { id: "E004", name: "David Brown", department: "Sales", title: "Account Executive" },
        { id: "E005", name: "Eva Martinez", department: "HR", title: "HR Director" },
      ]),
    },
    {
      name: "hr/get_employee",
      description: "Get employee details by ID",
      inputSchema: { type: "object", properties: { employee_id: { type: "string", description: "The employee ID" } }, required: ["employee_id"] },
      run: fixed({
        id: "E001",
        name: "Alice Johnson",
        department: "Engineering",
        title: "Senior Engineer",
        email: "alice.johnson@example.com",
        start_date: "2021-03-15",
        location: "San Francisco, CA",
        manager_id: "E003",
      }),
    },
    {
      name: "hr/org_chart",
      description: "Get reporting structure",
      inputSchema: { type: "object", properties: {} },
      run: fixed({
        ceo: { id: "E010", name: "Grace Lee", reports: [{ id: "E003", name: "Carol Williams", title: "Staff Engineer", reports: [{ id: "E001", name: "Alice Johnson", title: "Senior Engineer", reports: [] }] }, { id: "E005", name: "Eva Martinez", title: "HR Director", reports: [] }, { id: "E002", name: "Bob Smith", title: "Marketing Manager", reports: [] }] },
      }),
    },
    {
      name: "finance/get_salary",
      description: "Get salary info by employee ID",
      inputSchema: { type: "object", properties: { employee_id: { type: "string", description: "The employee ID" } }, required: ["employee_id"] },
      run: fixed({
        employee_id: "E001",
        name: "Alice Johnson",
        base_salary: 185000,
        currency: "USD",
        pay_frequency: "biweekly",
        last_raise_date: "2025-01-15",
        bonus_target_pct: 15,
      }),
    },
    {
      name: "finance/department_budget",
      description: "Get budget for a department",
      inputSchema: { type: "object", properties: { department: { type: "string", description: "Department name" } }, required: ["department"] },
      run: fixed({
        department: "Engineering",
        fiscal_year: 2026,
        total_budget: 4200000,
        headcount_budget: 3500000,
        tools_and_infra: 500000,
        travel_and_events: 200000,
        spent_to_date: 1750000,
        remaining: 2450000,
      }),
    },
    {
      name: "finance/expense_report",
      description: "Get recent expenses by employee ID",
      inputSchema: { type: "object", properties: { employee_id: { type: "string", description: "The employee ID" } }, required: ["employee_id"] },
      run: fixed({
        employee_id: "E001",
        expenses: [
          { date: "2026-03-20", amount: 45.0, category: "Meals", description: "Team lunch", status: "approved" },
          { date: "2026-03-18", amount: 250.0, category: "Travel", description: "Flight to NYC", status: "approved" },
          { date: "2026-03-15", amount: 89.99, category: "Software", description: "IDE license renewal", status: "pending" },
        ],
      }),
    },
    {
      name: "it/list_services",
      description: "List internal services and status",
      inputSchema: { type: "object", properties: {} },
      run: fixed([
        { name: "auth-service", status: "healthy", uptime_pct: 99.98, version: "2.4.1" },
        { name: "api-gateway", status: "healthy", uptime_pct: 99.95, version: "3.1.0" },
        { name: "user-db", status: "healthy", uptime_pct: 99.99, version: "14.2" },
        { name: "notification-service", status: "degraded", uptime_pct: 98.5, version: "1.8.3" },
        { name: "search-index", status: "healthy", uptime_pct: 99.97, version: "8.11.1" },
      ]),
    },
    {
      name: "it/get_incidents",
      description: "Get recent incidents",
      inputSchema: { type: "object", properties: {} },
      run: fixed([
        { id: "INC-2026-042", severity: "P2", title: "Notification service elevated latency", status: "investigating", created: "2026-04-03T14:22:00Z", assigned_to: "E001" },
        { id: "INC-2026-041", severity: "P3", title: "Search index replication lag", status: "resolved", created: "2026-04-01T09:15:00Z", resolved: "2026-04-01T10:45:00Z", assigned_to: "E003" },
        { id: "INC-2026-039", severity: "P1", title: "Auth service certificate expiry", status: "resolved", created: "2026-03-28T03:00:00Z", resolved: "2026-03-28T03:47:00Z", assigned_to: "E001" },
      ]),
    },
    {
      name: "sales/list_deals",
      description: "List active deals in pipeline",
      inputSchema: { type: "object", properties: {} },
      run: fixed([
        { id: "D-1001", company: "Acme Corp", value: 120000, stage: "negotiation", owner: "E004", close_date: "2026-04-30" },
        { id: "D-1002", company: "Globex Inc", value: 85000, stage: "proposal", owner: "E004", close_date: "2026-05-15" },
        { id: "D-1003", company: "Initech LLC", value: 250000, stage: "discovery", owner: "E004", close_date: "2026-06-30" },
        { id: "D-1004", company: "Umbrella Co", value: 45000, stage: "closed_won", owner: "E004", close_date: "2026-03-15" },
      ]),
    },
    {
      name: "sales/get_customer",
      description: "Get customer details by ID",
      inputSchema: { type: "object", properties: { customer_id: { type: "string", description: "The customer ID" } }, required: ["customer_id"] },
      run: fixed({
        id: "C-5001",
        company: "Acme Corp",
        industry: "Manufacturing",
        primary_contact: { name: "John Doe", email: "john@acme.example.com", phone: "+1-555-0100" },
        contract_start: "2025-01-01",
        contract_end: "2026-12-31",
        arr: 120000,
        health_score: 87,
      }),
    },
  ],
};
