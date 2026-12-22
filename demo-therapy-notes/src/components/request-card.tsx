import { Badge } from "@dome-systems/ds-demos/components";
import type { AccessRequest } from "@/lib/approvals";

const STATUS = {
  sending: { color: "neutral", label: "On its way to June" },
  waiting: { color: "warning", label: "Waiting for June" },
  approved: { color: "success", label: "Approved" },
  rejected: { color: "error", label: "Rejected" },
  used: { color: "success", label: "Approved and used" },
  expired: { color: "neutral", label: "Expired" },
} as const;

export const WANTS: Record<string, string> = { "notes/get_billing_contact": "phone and insurance number", "notes/get_patient_identity": "name, birth date, and address" };

export function StatusBadge({ status }: { status: AccessRequest["status"] }) {
  return <Badge color={STATUS[status].color}>{STATUS[status].label}</Badge>;
}

export function RequestCard({ request }: { request: AccessRequest }) {
  const slow = request.status === "sending" && Date.now() - Date.parse(request.created_at) > 60_000;
  return (
    <div className="request">
      <header>
        <strong>
          Patient {request.patient_id}: {WANTS[request.tool]}
        </strong>
        <StatusBadge status={request.status} />
      </header>
      <p>Reason given: {request.reason}</p>
      {request.status === "waiting" && <p className="quiet">This chat carries on when June answers. To answer, switch to June at the top.</p>}
      {request.status === "expired" && <p className="quiet">Nobody answered in time. Ask again to send a new request.</p>}
      {slow && <p className="quiet">No notice from Dome yet. Check the app&apos;s public address and DOME_APPROVALS_SECRET.</p>}
    </div>
  );
}
