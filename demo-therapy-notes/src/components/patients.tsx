import { day } from "@/lib/client";
import type { Role } from "@/lib/people";

export type Session = { session_id: string; patient_id: string; date: string; themes: string[] };

/** A person without a face, because nobody here may see who it is. */
export function PatientIcon() {
  return (
    <span className="face patient" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
        <circle cx="9" cy="6" r="3.2" />
        <path d="M2.8 15.5a6.2 6.2 0 0 1 12.4 0Z" />
      </svg>
    </span>
  );
}

export function Patients({ sessions, note, chosen, role, onChoose }: { sessions: Session[]; note: React.ReactNode; chosen: string; role: Role; onChoose: (id: string) => void }) {
  const ids = [...new Set(sessions.map((s) => s.patient_id))];
  return (
    <nav className="patients" aria-label="Patients">
      <h2 className="head">{role === "therapist" ? "Your patients" : "Patients"}</h2>
      {note && <div className="quiet">{note}</div>}
      <ul>
        {ids.map((id) => {
          const theirs = sessions.filter((s) => s.patient_id === id);
          const last = theirs[theirs.length - 1];
          return (
            <li key={id}>
              <button type="button" aria-current={id === chosen ? "true" : undefined} onClick={() => onChoose(id)}>
                <PatientIcon />
                <span>
                  <strong>
                    <span>Patient </span>
                    {id}
                  </strong>
                  <small>
                    {theirs.length} {theirs.length === 1 ? "session" : "sessions"}, last {day(last.date)}
                  </small>
                  <small>{last.themes.join(", ")}</small>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="quiet">Patients appear by number. Dome hides their names before the records get here.</p>
    </nav>
  );
}
