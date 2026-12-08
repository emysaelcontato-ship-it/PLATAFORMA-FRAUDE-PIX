import "dotenv/config";
import cors from "cors";
import express from "express";
import { getDb } from "./db";
import {
  convertLeadToCase,
  createCase,
  createLead,
  getWhatsappConfig,
  listAgents,
  listCases,
  listLeads,
  seedAgents,
  updateAgent,
  updateCase,
  updateLead,
  updateWhatsappConfig,
  caseFees,
} from "./actions";

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

const ok = (res: express.Response, data: unknown) => res.json({ ok: true, data });
const fail = (res: express.Response, e: unknown) =>
  res.status(400).json({ ok: false, error: e instanceof Error ? e.message : String(e) });
const handler =
  (fn: (req: express.Request, res: express.Response) => Promise<unknown>) =>
  async (req: express.Request, res: express.Response) => {
    try {
      ok(res, await fn(req, res));
    } catch (e) {
      fail(res, e);
    }
  };

app.get("/api/health", (_req, res) => ok(res, { status: "ok" }));

// Leads
app.get("/api/leads", handler(async () => ({ leads: await listLeads() })));
app.post("/api/leads", handler(async (req) => createLead(req.body ?? {})));
app.patch("/api/leads/:id", handler(async (req) => updateLead(Number(req.params.id), req.body ?? {})));
app.post("/api/leads/:id/convert", handler(async (req) => convertLeadToCase(Number(req.params.id))));

// Cases
app.get("/api/cases", handler(async () => ({ cases: await listCases() })));
app.post("/api/cases", handler(async (req) => createCase(req.body ?? {})));
app.patch("/api/cases/:id", handler(async (req) => updateCase(Number(req.params.id), req.body ?? {})));
app.get(
  "/api/cases/:id/fees",
  handler(async (req) => {
    const rows = await listCases();
    const row = rows.find((c) => c.id === Number(req.params.id));
    if (!row) throw new Error("caso não encontrado");
    return caseFees(row);
  }),
);

// Agents
app.get("/api/agents", handler(async () => ({ agents: await listAgents() })));
app.post("/api/agents/seed", handler(async () => ({ agents: await seedAgents() })));
app.patch("/api/agents/:id", handler(async (req) => updateAgent(Number(req.params.id), req.body ?? {})));

// WhatsApp
app.get("/api/whatsapp-config", handler(async () => getWhatsappConfig()));
app.patch("/api/whatsapp-config", handler(async (req) => updateWhatsappConfig(req.body ?? {})));

const port = Number(process.env.PORT ?? 3001);
void (async () => {
  await getDb(); // inicializa o SQLite (aplica migrações) antes de ouvir
  app.listen(port, () => {
    console.log(`Plataforma Fraude Pix — API em http://localhost:${port}`);
  });
})();
