// Move Bilga data from the JSON file into PostgreSQL (one row per record), e.g. when the pilot grows.
//   DATABASE_URL=postgres://... node migrate.mjs data/bilga.json
// The bilga_docs table must be empty: the script refuses to overwrite existing data.
import fs from "node:fs";
const url = process.env.DATABASE_URL, file = process.argv[2] || "data/bilga.json";
if (!url) { console.error("DATABASE_URL bering"); process.exit(1); }
const pg = (await import("pg")).default, R = JSON.parse(fs.readFileSync(file, "utf8")), c = new pg.Client({ connectionString: url });
await c.connect();
await c.query(`CREATE TABLE IF NOT EXISTS bilga_docs (coll text NOT NULL, id text NOT NULL, doc jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY (coll, id))`);
if ((await c.query("SELECT 1 FROM bilga_docs LIMIT 1")).rowCount) { console.error("bilga_docs bo'sh emas: ko'chirish to'xtatildi"); process.exit(1); }
const rows = [];
for (const [k, v] of Object.entries(R)) { if (k === "v") rows.push(["meta", "v", { v }]); else if (Array.isArray(v)) rows.push([k, "_", v]); else for (const [id, d] of Object.entries(v || {})) rows.push([k, id, d]); }
await c.query("BEGIN");
for (let i = 0; i < rows.length; i += 2000) { const ch = rows.slice(i, i + 2000); await c.query("INSERT INTO bilga_docs (coll, id, doc) SELECT * FROM unnest($1::text[], $2::text[], $3::jsonb[])", [ch.map(r => r[0]), ch.map(r => r[1]), ch.map(r => JSON.stringify(r[2]))]); }
await c.query("COMMIT"); await c.end();
console.log(`${rows.length} ta yozuv PostgreSQL'ga ko'chirildi`);
