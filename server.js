const http = require("node:http");
const { DatabaseSync } = require("node:sqlite");

const db = new DatabaseSync("/data/app.db");
db.exec(
  "CREATE TABLE IF NOT EXISTS migrations (id INTEGER PRIMARY KEY AUTOINCREMENT, applied_at TEXT NOT NULL)",
);

const server = http.createServer((req, res) => {
  if (req.url === "/migrations") {
    const row = db.prepare("SELECT count(*) AS count FROM migrations").get();
    res.writeHead(200, { "content-type": "text/plain" });
    res.end(String(row.count));
    return;
  }
  if (req.url === "/healthz" || req.url === "/") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("ok");
    return;
  }
  res.writeHead(404, { "content-type": "text/plain" });
  res.end("not found");
});

server.listen(3000, "0.0.0.0", () => {
  console.log("lares-sample-db-public listening on 0.0.0.0:3000");
});
