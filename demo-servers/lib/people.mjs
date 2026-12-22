import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/**
 * The invented people who come with the demos. The admin page can change them,
 * and "Reset to default" returns to exactly this list.
 *
 * `apps` holds the client IDs a person can sign in to. Someone with no apps can
 * sign in to any app that has no people of its own.
 */
export const PEOPLE = [
  { sub: "demo-ava", name: "Ava Lindqvist", email: "ava@example.com", groups: ["members"], roles: ["free"] },
  { sub: "demo-ben", name: "Ben Okafor", email: "ben@example.com", groups: ["members"], roles: ["pro"] },
  { sub: "demo-priya", name: "Priya Raman", email: "priya@example.com", groups: ["members", "reviewers"], roles: ["pro", "reviewer"] },
  // Kettle & Couch, the practice in the Therapy notes demo.
  { sub: "kc-nadia", name: "Nadia Okoye", email: "nadia@kettleandcouch.example", groups: ["therapists"], roles: ["therapist"], apps: ["therapy-notes"] },
  { sub: "kc-theo", name: "Theo Marsh", email: "theo@kettleandcouch.example", groups: ["office-admins"], roles: ["office-admin"], apps: ["therapy-notes"] },
  { sub: "kc-june", name: "June Halloran", email: "june@kettleandcouch.example", groups: ["supervisors"], roles: ["clinical-supervisor"], apps: ["therapy-notes"] },
  // Second Wind, the running club in the Running coach demo.
  { sub: "sw-mina", name: "Mina Kessler", email: "mina@secondwind.example", groups: ["runners"], roles: [], apps: ["running-coach"] },
  { sub: "sw-rafa", name: "Rafa Duarte", email: "rafa@secondwind.example", groups: ["runners"], roles: [], apps: ["running-coach"] },
  // Dog-Ear Library, in the Library desk demo.
  { sub: "de-pip", name: "Pip Alder", email: "pip@dogear.example", groups: ["members"], roles: [], apps: ["library-desk"] },
  { sub: "de-wren", name: "Wren Castellan", email: "wren@dogear.example", groups: ["librarians"], roles: [], apps: ["library-desk"] },
  // Two travellers, in the Trip planner demo.
  { sub: "dt-odette", name: "Odette Marlow", email: "odette@detour.example", groups: ["travellers"], roles: [], apps: ["trip-planner"] },
  { sub: "dt-kit", name: "Kit Sandoval", email: "kit@detour.example", groups: ["travellers"], roles: [], apps: ["trip-planner"] },
  // Whisk & Tell, in the Recipe studio demo.
  { sub: "wt-bea", name: "Bea Lindgren", email: "bea@whiskandtell.example", groups: ["cooks"], roles: ["home-cook"], apps: ["recipe-studio"] },
  { sub: "wt-otis", name: "Otis Bram", email: "otis@whiskandtell.example", groups: ["cooks"], roles: ["head-chef"], apps: ["recipe-studio"] },
  // Once Upon a Budget, in the Story studio demo.
  { sub: "ob-juno", name: "Juno Vale", email: "juno@onceupon.example", groups: ["writers"], roles: [], apps: ["story-studio"] },
  { sub: "ob-teddy", name: "Teddy Brandt", email: "teddy@onceupon.example", groups: ["writers"], roles: [], apps: ["story-studio"] },
  // Two friends, in the Dinner planner demo.
  { sub: "ov-nell", name: "Nell Abara", email: "nell@overlap.example", groups: ["friends"], roles: [], apps: ["dinner-planner"] },
  { sub: "ov-gus", name: "Gus Thornquist", email: "gus@overlap.example", groups: ["friends"], roles: [], apps: ["dinner-planner"] },
  // The Museum of Mildly Haunted Objects, in the Museum loans demo.
  { sub: "mh-ambrose", name: "Ambrose Pell", email: "ambrose@mildlyhaunted.example", groups: ["registrars"], roles: [], apps: ["museum-loans"] },
  { sub: "mh-cordelia", name: "Cordelia Vane", email: "cordelia@mildlyhaunted.example", groups: ["curators"], roles: [], apps: ["museum-loans"] },
  // Crumb & Co., in the Bakery helper demo.
  { sub: "cc-inez", name: "Inez Calloway", email: "inez@crumbandco.example", groups: ["staff"], roles: [], apps: ["bakery-helper"] },
  { sub: "cc-bo", name: "Bo Lindqvist", email: "bo@crumbandco.example", groups: ["staff"], roles: [], apps: ["bakery-helper"] },
  // Two players, in the Chess Coach demo. "club" gets the coach's terser voice.
  { sub: "alex", name: "Alex Rivera", email: "alex@example.com", groups: ["players", "club"], roles: [], apps: ["chess"] },
  { sub: "sam", name: "Sam Doyle", email: "sam@example.com", groups: ["players"], roles: [], apps: ["chess"] },
  // Three employees, in the Govern per end user tutorial. The IDs match the HR tools' records.
  { sub: "E005", name: "Eva Martinez", email: "eva@example.com", groups: ["hr"], roles: [], apps: ["hr-desk"] },
  { sub: "E001", name: "Alice Johnson", email: "alice@example.com", groups: ["engineering"], roles: [], apps: ["hr-desk"] },
  { sub: "E003", name: "Carol Williams", email: "carol@example.com", groups: ["engineering"], roles: [], apps: ["hr-desk"] },
];

/** Claims the sign-in provider sets itself, so nobody can set them as an extra attribute. */
const RESERVED = new Set(["iss", "sub", "aud", "exp", "iat", "nbf", "nonce", "jti", "azp", "act", "typ", "auth_time", "name", "email", "email_verified", "groups", "roles", "apps", "attributes"]);
const ID = /^[A-Za-z0-9][A-Za-z0-9._:@-]{0,99}$/;
const CLAIM = /^[A-Za-z][A-Za-z0-9._:/-]{0,99}$/;

class Invalid extends Error {}
const need = (ok, message) => {
  if (!ok) throw new Invalid(message);
};

function list(value, label, pattern) {
  need(Array.isArray(value) && value.length <= 50, `${label} must be a list of up to 50.`);
  const items = [...new Set(value.map((v) => String(v).trim()).filter(Boolean))];
  need(items.every((v) => v.length <= 100), `Each entry in ${label.toLowerCase()} can have up to 100 characters.`);
  need(!pattern || items.every((v) => pattern.test(v)), `${label} can use letters, numbers, and . _ : @ -`);
  return items;
}

function scalar(v) {
  return typeof v === "string" ? v.length <= 500 : typeof v === "boolean" || Number.isFinite(v);
}

/** Checks one person, and drops anything it does not know. */
function clean(input) {
  need(input && typeof input === "object", "Send a user.");
  const sub = String(input.sub ?? "").trim();
  const name = String(input.name ?? "").trim();
  const email = String(input.email ?? "").trim();
  need(ID.test(sub), "User ID can use letters, numbers, and . _ : @ -");
  need(name && name.length <= 100, "Enter a name of up to 100 characters.");
  need(email.length <= 200 && /^[^\s@]+@[^\s@]+$/.test(email), "Enter an email address, such as sam@example.com.");
  const extra = Object.entries(input.attributes ?? {});
  need(extra.length <= 30, "A user can have up to 30 extra attributes.");
  for (const [key, value] of extra) {
    need(CLAIM.test(key), `"${key}" is not a valid attribute name. Start with a letter, with no spaces.`);
    need(!RESERVED.has(key), `"${key}" is set by the sign-in provider. Choose another name.`);
    need(scalar(value) || (Array.isArray(value) && value.length <= 50 && value.every(scalar)), `"${key}" must be text, a number, true or false, or a list of those.`);
  }
  return {
    sub, name, email,
    groups: list(input.groups ?? [], "Groups"),
    roles: list(input.roles ?? [], "Roles"),
    apps: list(input.apps ?? [], "Apps", ID),
    attributes: Object.fromEntries(extra),
  };
}

const DEFAULTS = new Map(PEOPLE.map((p) => [p.sub, clean(p)]));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/**
 * The people who can sign in: the demos' own, plus any changes. Only the changes
 * are stored, in `file`. Without a file they last until the server stops.
 */
export function createPeople(file) {
  const changes = new Map();
  if (file && existsSync(file)) {
    // A file that cannot be read stops the server, so it is never overwritten by accident.
    for (const p of JSON.parse(readFileSync(file, "utf8"))) changes.set(p.sub, clean(p));
  }
  const save = () => {
    if (!file) return;
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(`${file}.tmp`, `${JSON.stringify([...changes.values()], null, 2)}\n`, { mode: 0o600 });
    renameSync(`${file}.tmp`, file);
  };
  const all = () => [...[...DEFAULTS.keys()].map((sub) => changes.get(sub) ?? DEFAULTS.get(sub)), ...[...changes.values()].filter((p) => !DEFAULTS.has(p.sub))];
  const get = (sub) => changes.get(sub) ?? DEFAULTS.get(sub);

  return {
    get,
    /** For the admin page: `demo` people can be reset, and the others deleted. */
    list: () => all().map((p) => ({ ...p, demo: DEFAULTS.has(p.sub), changed: DEFAULTS.has(p.sub) && changes.has(p.sub) })),
    /** An app with people of its own sees only them. */
    forApp(clientId) {
      const own = all().filter((p) => p.apps.includes(clientId));
      return own.length ? own : all().filter((p) => !p.apps.length);
    },
    add(input) {
      const person = clean(input);
      need(!get(person.sub), `Someone already has the user ID ${person.sub}.`);
      need(changes.size < 500, "This mock holds up to 500 changed or added users.");
      changes.set(person.sub, person);
      save();
    },
    update(sub, input) {
      need(get(sub), "That user no longer exists.");
      const person = clean({ ...input, sub });
      if (same(person, DEFAULTS.get(sub))) changes.delete(sub);
      else changes.set(sub, person);
      save();
    },
    remove(sub) {
      need(!DEFAULTS.has(sub), "This user comes with a demo. Reset them instead.");
      need(changes.delete(sub), "That user no longer exists.");
      save();
    },
    /** One demo person, or all of them. People you added stay. */
    reset(sub) {
      need(sub === undefined || DEFAULTS.has(sub), "Only the demos' own users have a default.");
      for (const key of sub === undefined ? DEFAULTS.keys() : [sub]) changes.delete(key);
      save();
    },
  };
}

export const isInvalid = (err) => err instanceof Invalid;
