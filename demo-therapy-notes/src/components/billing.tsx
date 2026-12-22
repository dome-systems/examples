import { Badge, Button } from "@dome-systems/ds-demos/components";
import type { AccessRequest } from "@/lib/approvals";
import { StatusBadge } from "./request-card";
import { Page } from "./page";
import { PatientIcon } from "./patients";

export type Issue = { issue_id: string; patient_id: string; kind: string; detail: string };

export const opener = (i: Issue) => (i.kind === "claim" ? `I want to call about the claim for patient ${i.patient_id}` : `I want to call patient ${i.patient_id} about their booking`);

export function Billing({ issues, note, requests, onStart }: { issues: Issue[]; note: React.ReactNode; requests: AccessRequest[]; onStart: (text: string) => void }) {
  return (
    <Page title="Open problems">
      {note && <div className="quiet">{note}</div>}
      {issues.map((i) => {
        const latest = requests.find((r) => r.patient_id === i.patient_id);
        return (
          <article className="entry" key={i.issue_id}>
            <header>
              <div className="named">
                <PatientIcon />
                <div>
                  <h2>Patient {i.patient_id}</h2>
                  <small>{i.detail}</small>
                </div>
              </div>
              <Button size="sm" emphasis="low" onClick={() => onStart(opener(i))} aria-label={`Start in chat for patient ${i.patient_id}`}>
                Start in chat
              </Button>
            </header>
            <div className="actions">
              <Badge color="neutral">{i.kind}</Badge>
              {latest && <StatusBadge status={latest.status} />}
            </div>
          </article>
        );
      })}
    </Page>
  );
}
