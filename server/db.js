const path = require("path");
const fs = require("fs");

let useSql = false;
let db = null;
try {
  const Database = require("better-sqlite3");
  const DB_FILE =
    process.env.SQLITE_FILE || path.join(__dirname, "data.sqlite");
  const dir = path.dirname(DB_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  db = new Database(DB_FILE);
  db.pragma("journal_mode = WAL");
  // Create tables
  db.prepare(
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      name TEXT,
      branch TEXT,
      career_goal TEXT,
      current_year TEXT,
      onboarded INTEGER DEFAULT 0,
      createdAt TEXT
    )`,
  ).run();

  // Run migrations to ensure existings tables get the columns
  for (const col of ["branch", "career_goal", "current_year"]) {
    try {
      db.prepare(`ALTER TABLE users ADD COLUMN ${col} TEXT`).run();
    } catch (e) {
      // Column already exists
    }
  }
  try {
    db.prepare(`ALTER TABLE users ADD COLUMN onboarded INTEGER DEFAULT 0`).run();
  } catch (e) {
    // Column already exists
  }
  db.prepare(
    `CREATE TABLE IF NOT EXISTS entities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      entityName TEXT,
      data TEXT,
      createdAt TEXT
    )`,
  ).run();
  useSql = true;
} catch (e) {
  console.warn(
    "better-sqlite3 not available — falling back to JSON file store. Install better-sqlite3 for SQLite support.",
  );
}

const JSON_FILE = process.env.JSON_DB_FILE || path.join(__dirname, "data.json");

function loadStore() {
  try {
    if (!fs.existsSync(JSON_FILE)) {
      const initial = { nextId: 1, users: {}, entities: {} };
      fs.writeFileSync(JSON_FILE, JSON.stringify(initial, null, 2));
      return initial;
    }
    const raw = fs.readFileSync(JSON_FILE, "utf8");
    return JSON.parse(raw || "{}");
  } catch (e) {
    return { nextId: 1, users: {}, entities: {} };
  }
}

function saveStore(store) {
  fs.writeFileSync(JSON_FILE, JSON.stringify(store, null, 2));
}

async function getOrCreateDevUser() {
  if (useSql) {
    const row = db
      .prepare("SELECT id, email, name, branch, career_goal, current_year, onboarded, createdAt FROM users LIMIT 1")
      .get();
    if (row)
      return {
        _id: String(row.id),
        email: row.email,
        name: row.name,
        branch: row.branch || "",
        career_goal: row.career_goal || "",
        current_year: row.current_year || "",
        onboarded: row.onboarded === 1,
        createdAt: row.createdAt,
      };
    const createdAt = new Date().toISOString();
    const info = db
      .prepare("INSERT INTO users (email, name, createdAt) VALUES (?, ?, ?)")
      .run("dev@local", "Developer", createdAt);
    return {
      _id: String(info.lastInsertRowid),
      email: "dev@local",
      name: "Developer",
      branch: "",
      career_goal: "",
      current_year: "",
      onboarded: false,
      createdAt,
    };
  }
  const store = loadStore();
  const users = Object.values(store.users || {});
  if (users.length) return users[0];
  const id = String(store.nextId++);
  const createdAt = new Date().toISOString();
  const user = {
    _id: id,
    email: "dev@local",
    name: "Developer",
    branch: "",
    career_goal: "",
    current_year: "",
    onboarded: false,
    createdAt
  };
  store.users[id] = user;
  saveStore(store);
  return user;
}

async function updateDevUser(updates) {
  const user = await getOrCreateDevUser();
  if (useSql) {
    db.prepare(`
      UPDATE users SET
        branch = COALESCE(?, branch),
        career_goal = COALESCE(?, career_goal),
        current_year = COALESCE(?, current_year),
        onboarded = COALESCE(?, onboarded)
      WHERE id = ?
    `).run(
      updates.branch ?? null,
      updates.career_goal ?? null,
      updates.current_year ?? null,
      updates.onboarded !== undefined ? (updates.onboarded ? 1 : 0) : null,
      user._id
    );
    return await getOrCreateDevUser();
  }
  const store = loadStore();
  const storedUser = store.users[user._id];
  if (storedUser) {
    Object.assign(storedUser, updates);
    saveStore(store);
  }
  return storedUser;
}

async function filterEntities(entityName, filter) {
  filter = filter || {};
  if (entityName === "User") {
    if (useSql) {
      const rows = db
        .prepare("SELECT id, email, name, branch, career_goal, current_year, onboarded, createdAt FROM users")
        .all();
      return rows.map((r) => ({
        id: String(r.id),
        email: r.email,
        name: r.name,
        full_name: r.name,
        branch: r.branch || "",
        career_goal: r.career_goal || "",
        current_year: r.current_year || "",
        onboarded: r.onboarded === 1,
        role: "admin",
        createdAt: r.createdAt,
      }));
    }
    const store = loadStore();
    return Object.values(store.users || {}).map((u) => ({
      id: u._id || u.id,
      ...u,
      role: u.role || "admin",
      full_name: u.name,
    }));
  }

  if (useSql) {
    const rows = db
      .prepare("SELECT id, data FROM entities WHERE entityName = ?")
      .all(entityName);
    const results = [];
    for (const r of rows) {
      let parsed = {};
      try {
        parsed = JSON.parse(r.data);
      } catch (e) {
        parsed = {};
      }
      let ok = true;
      for (const k of Object.keys(filter || {})) {
        if (parsed[k] !== filter[k]) {
          ok = false;
          break;
        }
      }
      if (ok) results.push({ id: String(r.id), ...parsed });
    }
    return results;
  }
  const store = loadStore();
  const results = [];
  for (const e of Object.values(store.entities || {})) {
    if (e.entityName !== entityName) continue;
    let ok = true;
    for (const k of Object.keys(filter || {})) {
      if ((e.data || {})[k] !== filter[k]) {
        ok = false;
        break;
      }
    }
    if (ok) results.push({ id: e.id, ...(e.data || {}) });
  }
  return results;
}

async function createEntity(entityName, data) {
  data = data || {};
  if (useSql) {
    const createdAt = new Date().toISOString();
    const info = db
      .prepare(
        "INSERT INTO entities (entityName, data, createdAt) VALUES (?, ?, ?)",
      )
      .run(entityName, JSON.stringify(data), createdAt);
    return { id: String(info.lastInsertRowid), ...data };
  }
  const store = loadStore();
  const id = String(store.nextId++);
  const createdAt = new Date().toISOString();
  const doc = { id, entityName, data, createdAt };
  store.entities[id] = doc;
  saveStore(store);
  return { id, ...data };
}

async function updateEntity(entityName, id, set) {
  if (!id) throw new Error("id required");
  if (useSql) {
    const row = db
      .prepare("SELECT id FROM entities WHERE id = ? AND entityName = ?")
      .get(id, entityName);
    if (!row) throw new Error("not found");
    db.prepare("UPDATE entities SET data = ? WHERE id = ?").run(
      JSON.stringify(set),
      id,
    );
    return { id: String(id), ...set };
  }
  const store = loadStore();
  const entry = store.entities[String(id)];
  if (!entry || entry.entityName !== entityName) throw new Error("not found");
  entry.data = set;
  store.entities[String(id)] = entry;
  saveStore(store);
  return { id: String(id), ...set };
}

async function deleteEntity(entityName, id) {
  if (!id) throw new Error("id required");
  if (useSql) {
    const info = db
      .prepare("DELETE FROM entities WHERE id = ? AND entityName = ?")
      .run(id, entityName);
    return info.changes > 0;
  }
  const store = loadStore();
  const existed = !!store.entities[String(id)];
  delete store.entities[String(id)];
  saveStore(store);
  return existed;
}

module.exports = {
  getOrCreateDevUser,
  updateDevUser,
  filterEntities,
  createEntity,
  updateEntity,
  deleteEntity,
};
