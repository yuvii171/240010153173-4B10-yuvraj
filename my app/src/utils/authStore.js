// ── Simple localStorage-based auth store ───────────────────────────────────
// Users are stored as: { [username]: { name, email, passwordHash } }
// We use a simple hash so we never store plain-text passwords.

const STORE_KEY = "omnikit_users";

/** Cheap but non-reversible hash for demo purposes */
function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash.toString(36);
}

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveUsers(users) {
  localStorage.setItem(STORE_KEY, JSON.stringify(users));
}

/** Register a new user. Returns { ok, error } */
export function registerUser({ name, email, username, password }) {
  const users = getUsers();
  if (users[username]) {
    return { ok: false, error: "Username already taken. Please choose another." };
  }
  // also check email uniqueness
  const emailTaken = Object.values(users).some(u => u.email === email);
  if (emailTaken) {
    return { ok: false, error: "An account with that email already exists." };
  }
  users[username] = { name, email, passwordHash: simpleHash(password) };
  saveUsers(users);
  return { ok: true };
}

/** Verify credentials. Returns { ok, user, error } */
export function loginUser({ username, password }) {
  const users = getUsers();
  const user = users[username];
  if (!user) {
    return { ok: false, error: "No account found with that username." };
  }
  if (user.passwordHash !== simpleHash(password)) {
    return { ok: false, error: "Incorrect password. Please try again." };
  }
  return { ok: true, user: { name: user.name, email: user.email, username } };
}
