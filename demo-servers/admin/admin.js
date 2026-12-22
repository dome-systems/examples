const $ = (id) => document.getElementById(id);
const ALL = null;
const SHARED = "";

let key = sessionStorage.getItem("demo-admin-key") ?? "";
let users = [];
let kept = true; // Whether edits outlive the server.
let app = ALL;
let editing = null; // A user ID, "" for a new user, or null.

/** Makes an element. Text always goes in as text, never as HTML. */
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (name.startsWith("aria-")) node.setAttribute(name, value);
    else node[name] = value;
  }
  node.append(...children.filter((c) => c !== null && c !== undefined));
  return node;
}

/** Paths have no leading slash, because this page can live under another one, such as /oidc. */
async function call(method, path, body) {
  const res = await fetch(path, { method, headers: { authorization: `Bearer ${key}` }, body: body && JSON.stringify(body) });
  const answer = await res.json().catch(() => ({}));
  if (res.status === 401) lock();
  if (!res.ok) throw new Error(answer.error ?? "The server did not answer. Is it running?");
  users = answer.users;
  kept = answer.kept;
}

function say(text, error = false) {
  $("status").textContent = text;
  $("status").className = error ? "error" : "";
}

function ask(title, text, action) {
  const box = $("confirm");
  box.querySelector("h2").textContent = title;
  box.querySelector("p").textContent = text;
  box.querySelector(".danger").textContent = action;
  box.returnValue = "no";
  box.showModal();
  return new Promise((done) => box.addEventListener("close", () => done(box.returnValue === "yes"), { once: true }));
}

/** Changes something, then draws the page again. Returns whether it worked. */
async function change(method, path, body, done) {
  try {
    await call(method, path, body);
    editing = null;
    draw();
    say(done);
  } catch (err) {
    const place = document.querySelector("#editor .error");
    if (place && !$("editor").hidden) place.textContent = err.message;
    else say(err.message, true);
  }
}

// The lock.
function lock(message = "") {
  key = "";
  sessionStorage.removeItem("demo-admin-key");
  users = [];
  editing = null;
  $("users").replaceChildren();
  $("editor").replaceChildren();
  $("app").hidden = true;
  $("lock").hidden = false;
  $("key").value = "";
  document.querySelector("#unlock .error").textContent = message;
  $("key").focus();
}
async function open() {
  try {
    await call("GET", "admin/users");
    sessionStorage.setItem("demo-admin-key", key);
    $("lock").hidden = true;
    $("app").hidden = false;
    draw();
  } catch (err) {
    lock(err.message);
  }
}
$("unlock").addEventListener("submit", (event) => {
  event.preventDefault();
  key = $("key").value.trim();
  // A header can carry only plain characters.
  if (/^[\x21-\x7e]+$/.test(key)) open();
  else lock("That key is not right.");
});
$("leave").addEventListener("click", () => {
  say("");
  lock();
});

// The list.
const inApp = (u) => app === ALL || (app === SHARED ? !u.apps.length : u.apps.includes(app));
const tags = (items) => items.map((t) => el("span", { className: "tag" }, t));
const written = (v) => (typeof v === "string" ? v : JSON.stringify(v));

function draw() {
  const apps = [...new Set(users.flatMap((u) => u.apps))].sort();
  if (app && !apps.includes(app)) app = ALL;
  const tab = (id, label, count) => {
    const button = el("button", { onclick: () => ((app = id), say(""), draw()) }, el("span", {}, label), el("span", {}, String(count)));
    if (id === app) button.setAttribute("aria-current", "true");
    return button;
  };
  $("apps").replaceChildren(
    tab(ALL, "All users", users.length),
    ...apps.map((id) => tab(id, id, users.filter((u) => u.apps.includes(id)).length)),
    tab(SHARED, "Any other app", users.filter((u) => !u.apps.length).length),
  );
  $("title").textContent = app === ALL ? "All users" : app || "Any other app";
  $("note").textContent =
    app === ALL ? "Everyone here is invented, and nobody has a password. Changes apply the next time someone signs in."
    : app ? `Only these people can sign in to ${app}.`
    : "These people can sign in to any app that has no users of its own.";
  if (!kept) $("note").textContent += " Every visitor shares this list, and it goes back to default when the server restarts.";
  const changed = users.filter((u) => u.changed).length;
  $("reset-all").disabled = !changed;
  $("reset-all").title = changed ? "" : "The demo users have not been changed";

  $("users").replaceChildren(
    ...users.filter(inApp).map((u) => {
      const name = el("button", { onclick: () => edit(u.sub) }, u.name);
      const mark = u.changed ? "Changed" : u.demo ? "" : "Added";
      const row = el("tr", { onclick: (e) => e.target.closest("button") || edit(u.sub) },
        el("td", {}, name, mark ? el("span", { className: "mark" }, mark) : null, el("small", {}, u.sub)),
        el("td", {}, ...(u.apps.length ? tags(u.apps) : [el("span", { className: "soft" }, "Any other app")])),
        el("td", {}, ...tags([...u.groups, ...u.roles])),
        el("td", {}, ...tags(Object.entries(u.attributes).map(([k, v]) => `${k}: ${written(v)}`))),
      );
      row.setAttribute("aria-selected", String(u.sub === editing));
      return row;
    }),
  );
  drawEditor();
}

$("add").addEventListener("click", () => edit(""));
$("reset-all").addEventListener("click", async () => {
  const changed = users.filter((u) => u.changed);
  const kept = users.some((u) => !u.demo) ? " Users you added stay." : "";
  if (await ask("Reset the demo users?", `This undoes your changes to ${changed.map((u) => u.name).join(", ")}.${kept}`, "Reset to default")) change("POST", "admin/reset", {}, "The demo users are back to default.");
});

// The editor.
function edit(sub) {
  editing = sub;
  say("");
  draw();
  $("editor").querySelector("input:not(:disabled)")?.focus();
}

/** true, 3, and ["a"] keep their type. Anything else is text. */
function read(text) {
  try {
    const value = JSON.parse(text);
    return value === null || (typeof value === "object" && !Array.isArray(value)) ? text : value;
  } catch {
    return text;
  }
}
const show = (value) => (typeof value === "string" && read(value) === value ? value : JSON.stringify(value));
const split = (text) => text.split(",").map((t) => t.trim()).filter(Boolean);
const slug = (text) => text.normalize("NFD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function drawEditor() {
  const panel = $("editor");
  panel.hidden = editing === null;
  if (editing === null) return panel.replaceChildren();
  const isNew = editing === "";
  const user = isNew ? { sub: "", name: "", email: "", groups: [], roles: [], apps: app ? [app] : [], attributes: {} } : users.find((u) => u.sub === editing);

  const field = (label, value, hint, props) => {
    const input = el("input", { value, autocomplete: "off", ...props });
    return [input, el("label", {}, label, input, hint ? el("small", {}, hint) : null)];
  };
  const [name, nameField] = field("Name", user.name, "", { required: true });
  const [sub, subField] = field("User ID", user.sub, isNew ? "The sub claim. You cannot change it later." : "The sub claim. It cannot change.", { required: true, disabled: !isNew });
  const [email, emailField] = field("Email", user.email, "", { required: true });
  const [apps, appsField] = field("Apps", user.apps.join(", "), "Client IDs, separated by commas. Leave it empty for any app that has no users of its own.");
  const [groups, groupsField] = field("Groups", user.groups.join(", "), "Separated by commas.");
  const [roles, rolesField] = field("Roles", user.roles.join(", "), "Separated by commas.");

  const pairs = el("div", { className: "pairs" });
  const addPair = (k = "", v = "") => {
    const row = el("div", { className: "pair" },
      el("input", { value: k, placeholder: "Name", autocomplete: "off", "aria-label": "Attribute name" }),
      el("input", { value: v, placeholder: "Value", autocomplete: "off", "aria-label": "Attribute value" }),
      el("button", { type: "button", "aria-label": "Remove attribute", onclick: () => (row.remove(), preview()) }, "×"),
    );
    pairs.append(row);
    return row;
  };
  for (const [k, v] of Object.entries(user.attributes)) addPair(k, show(v));

  const current = () => ({
    sub: sub.value.trim(), name: name.value.trim(), email: email.value.trim(),
    groups: split(groups.value), roles: split(roles.value), apps: split(apps.value),
    attributes: Object.fromEntries([...pairs.children].map((row) => [...row.querySelectorAll("input")].map((i) => i.value.trim())).filter(([k]) => k).map(([k, v]) => [k, read(v)])),
  });
  const claims = el("pre", {});
  const preview = () => {
    const { apps: _, attributes, ...standard } = current();
    claims.textContent = JSON.stringify({ ...standard, ...attributes }, null, 2);
  };
  if (isNew) {
    // Suggest an ID and an email until someone types their own.
    let ownSub = false, ownEmail = false;
    sub.addEventListener("input", () => (ownSub = true));
    email.addEventListener("input", () => (ownEmail = true));
    name.addEventListener("input", () => {
      if (!ownSub) sub.value = slug(name.value);
      if (!ownEmail) email.value = name.value ? `${slug(name.value)}@example.com` : "";
    });
  }

  const form = el("form", { noValidate: true },
    el("div", { className: "top" }, el("h2", { id: "editor-title" }, isNew ? "Add user" : user.name), el("button", { type: "button", className: "quiet", onclick: close }, "Close")),
    nameField, subField, emailField, appsField, groupsField, rolesField,
    el("fieldset", {}, el("legend", {}, "Other attributes"), pairs, el("button", { type: "button", onclick: () => addPair().querySelector("input").focus() }, "Add attribute"),
      el("small", {}, 'Text, or true, 3, and ["a", "b"] to keep their type.')),
    el("details", {}, el("summary", {}, "What the app receives"), claims),
    el("p", { className: "error" }),
    el("div", { className: "foot" },
      el("button", { className: "primary" }, isNew ? "Add user" : "Save"),
      user.changed ? el("button", { type: "button", onclick: resetOne }, "Reset to default") : null,
      !isNew && !user.demo ? el("button", { type: "button", className: "danger", onclick: removeOne }, "Delete") : null,
    ),
  );
  form.querySelector(".error").setAttribute("role", "alert");
  form.addEventListener("input", preview);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const names = [...pairs.children].map((r) => r.querySelector("input").value.trim()).filter(Boolean);
    const twice = names.find((n, i) => names.indexOf(n) !== i);
    if (twice) return (form.querySelector(".error").textContent = `"${twice}" is there twice.`);
    const next = current();
    if (isNew) change("POST", "admin/users", next, `Added ${next.name}.`);
    else change("PUT", `admin/users/${encodeURIComponent(user.sub)}`, next, `Saved ${next.name}. Sign in again to use the changes.`);
  });
  async function resetOne() {
    if (await ask(`Reset ${user.name}?`, "This undoes your changes to this user.", "Reset to default")) change("POST", "admin/reset", { sub: user.sub }, `${user.name} is back to default.`);
  }
  async function removeOne() {
    if (await ask(`Delete ${user.name}?`, "They can no longer sign in. You cannot undo this.", "Delete")) change("DELETE", `admin/users/${encodeURIComponent(user.sub)}`, undefined, `Deleted ${user.name}.`);
  }
  preview();
  panel.replaceChildren(form);
}
function close() {
  editing = null;
  draw();
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && editing !== null && !$("confirm").open) close();
});

if (key) open();
else lock();
