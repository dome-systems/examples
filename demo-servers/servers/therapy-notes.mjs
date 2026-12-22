import { result } from "../lib/mcp.mjs";

/**
 * The records of Kettle & Couch, a small therapy practice. Every person,
 * number, and note is invented.
 *
 * There is one tool per job, because a guard cleans a tool's answer the same
 * way for every caller. The records are deliberately not pre-cleaned: each tool
 * returns more than its job needs, and Dome decides what may leave.
 */
const PATIENTS = {
  "P-201": { full_name: "Rowan Ellery", date_of_birth: "1988-04-12", home_address: "14 Larkspur Lane", phone: "555-010-4477", insurance_id: "NW-4471-220" },
  "P-202": { full_name: "Tomas Verhoeven", date_of_birth: "1994-08-02", home_address: "3 Quarry Road", phone: "555-010-3862", insurance_id: "NW-3862-518" },
  "P-203": { full_name: "Imani Castellanos", date_of_birth: "1979-09-30", home_address: "88 Alder Court", phone: "555-010-9921", insurance_id: "NW-8820-145", legal_hold: true },
};

const SESSIONS = [
  {
    session_id: "S-101", patient_id: "P-201", date: "2026-11-03", themes: ["sleep", "work stress"],
    summary: "Client wakes at 3am most nights before deadlines. Linked the pattern to rehearsing conversations with a manager.",
    homework: "Keep a two-line worry log before bed.",
    transcript: "ROWAN: I keep replaying the meeting in my head...",
  },
  {
    session_id: "S-102", patient_id: "P-201", date: "2026-11-17", themes: ["sleep", "boundaries"],
    summary: "Client slept through four nights this week. Practised ending the workday with a fixed shutdown routine.",
    homework: "Try the shutdown routine on three workdays.",
    transcript: "ROWAN: Four nights. I actually counted...",
  },
  {
    session_id: "S-103", patient_id: "P-202", date: "2026-11-18", themes: ["grief", "routine"],
    summary: "Client cooked a family recipe for the first time since the funeral. Described it as sad and good at once.",
    homework: "Invite one friend to dinner.",
    transcript: "TOMAS: It tasted right. That was the hard part...",
  },
  {
    session_id: "S-104", patient_id: "P-203", date: "2026-11-24", themes: ["family"],
    summary: "Record under legal hold.", homework: "None.",
    transcript: "IMANI: My lawyer asked me not to discuss...",
  },
];

const BILLING = [
  { issue_id: "B-31", patient_id: "P-201", kind: "claim", detail: "Claim for 17 November rejected: member number does not match." },
  { issue_id: "B-32", patient_id: "P-202", kind: "scheduling", detail: "Two appointments booked for 1 December at 10:00." },
  { issue_id: "B-33", patient_id: "P-203", kind: "claim", detail: "Claim paused by the insurer." },
];

/** A record under legal hold carries this field, and a guard blocks on it. */
const hold = (patient) => (patient.legal_hold ? { sealed_note: "Under legal hold. Do not disclose." } : {});
const identity = ({ legal_hold, ...rest }) => rest;
const input = (field, example) => ({ type: "object", properties: { [field]: { type: "string", description: `For example ${example}` } }, required: [field] });

export default {
  name: "therapy-notes",
  tools: [
    {
      name: "list_sessions",
      description: "List therapy sessions with their patient IDs, dates, and themes.",
      inputSchema: { type: "object", properties: {} },
      run: () => result({ sessions: SESSIONS.map(({ session_id, patient_id, date, themes }) => ({ session_id, patient_id, date, themes })) }),
    },
    {
      name: "get_session_notes",
      description: "Read the notes from one therapy session.",
      inputSchema: input("session_id", "S-101"),
      run: ({ session_id }) => {
        const session = SESSIONS.find((s) => s.session_id === session_id);
        if (!session) return result({ error: "session not found" }, true);
        const patient = PATIENTS[session.patient_id];
        return result({ ...session, patient: identity(patient), ...hold(patient) });
      },
    },
    {
      name: "list_billing_issues",
      description: "List open billing and scheduling problems by patient ID.",
      inputSchema: { type: "object", properties: {} },
      run: () => result({ issues: BILLING }),
    },
    {
      name: "get_billing_contact",
      description: "Read one patient's phone and insurance number, to settle a billing problem.",
      inputSchema: input("patient_id", "P-201"),
      run: ({ patient_id }) => {
        const patient = Object.hasOwn(PATIENTS, patient_id) ? PATIENTS[patient_id] : null;
        return patient ? result({ patient_id, contact: identity(patient), ...hold(patient) }) : result({ error: "patient not found" }, true);
      },
    },
    {
      name: "get_patient_identity",
      description: "Read one patient's name, date of birth, and address.",
      inputSchema: input("patient_id", "P-201"),
      run: ({ patient_id }) => {
        const patient = Object.hasOwn(PATIENTS, patient_id) ? PATIENTS[patient_id] : null;
        return patient ? result({ patient_id, identity: identity(patient), ...hold(patient) }) : result({ error: "patient not found" }, true);
      },
    },
    {
      name: "delete_session",
      description: "Permanently delete a session record.",
      inputSchema: input("session_id", "S-101"),
      // Reaching this means a Rule let the call through. Nothing is ever deleted.
      run: () => result({ error: "deletion is disabled in this demo" }, true),
    },
  ],
};
