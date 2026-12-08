import fs from "node:fs";
import path from "node:path";
import initSqlJs, { type Database as SqlJsDatabase } from "sql.js";
import { drizzle } from "drizzle-orm/sql-js";
import * as schema from "./schema";

// Dev local: SQLite em arquivo, via sql.js (JavaScript puro, sem módulo
// nativo — o better-sqlite3 travava no download do prebuild neste ambiente,
// por isso foi descartado do esqueleto).
// Em produção (Docker), DATABASE_URL aponta para Postgres — o Codex deve
// trocar este driver por drizzle-orm/node-postgres (ver docs/arquitetura.md).
// O arquivo do banco nunca vai para o git.

const dbPath = process.env.DATABASE_URL || path.join(__dirname, "..", "data", "app.db");

let ready: Promise<{ db: ReturnType<typeof drizzle>; sql: SqlJsDatabase }> | null = null;

export function getDb() {
  if (!ready) {
    ready = (async () => {
      fs.mkdirSync(path.dirname(dbPath), { recursive: true });
      const SQL = await initSqlJs({
        // O wasm fica no mesmo diretório do pacote sql.js — que, com
        // workspaces npm, pode estar hoistado para a raiz do monorepo.
        locateFile: (file) => path.join(path.dirname(require.resolve("sql.js")), file),
      });
      const existing = fs.existsSync(dbPath) ? fs.readFileSync(dbPath) : undefined;
      const sql = new SQL.Database(existing);
      // Aplica as migrações SQL de server/drizzle na ordem, de forma idempotente.
      const migrationsDir = path.join(__dirname, "..", "drizzle");
      for (const file of fs.readdirSync(migrationsDir).sort()) {
        if (!file.endsWith(".sql")) continue;
        sql.exec(fs.readFileSync(path.join(migrationsDir, file), "utf-8"));
      }
      persist(sql);
      return { db: drizzle(sql, { schema }), sql };
    })();
  }
  return ready;
}

/** Grava o banco em disco (sql.js é em memória; sem isto os dados se perdem). */
export function persist(sql: SqlJsDatabase) {
  fs.writeFileSync(dbPath, Buffer.from(sql.export()));
}

export async function persistDb() {
  const { sql } = await getDb();
  persist(sql);
}
