const { DatabaseSync } = require("node:sqlite");

const db = new DatabaseSync("/data/app.db");
db.exec(
  "CREATE TABLE IF NOT EXISTS migrations (id INTEGER PRIMARY KEY AUTOINCREMENT, applied_at TEXT NOT NULL)",
);
db.prepare("INSERT INTO migrations (applied_at) VALUES (?)").run(new Date().toISOString());

const row = db.prepare("SELECT count(*) AS count FROM migrations").get();
console.log(`migration applied; ${row.count} row(s) in migrations`);
