import { eq } from "drizzle-orm";
import { getDb, persistDb } from "./db";
import { totalFeesCents } from "./fees";
import { AGENT_SEEDS } from "./seed-agents";
import { agents, cases, leads, whatsappConfig } from "./schema";

const now = () => new Date().toISOString();
const json = (v: unknown) => JSON.stringify(v ?? {});

// ---------- Leads ----------
export async function listLeads() {
  const { db } = await getDb();
  return db.select().from(leads).orderBy(leads.id);
}

export async function createLead(input: {
  name: string;
  channel?: string;
  contact?: string;
  campaign?: string;
  amountCents?: number | null;
  pixDate?: string | null;
  status?: string;
  temperature?: string;
  sdrNotes?: string;
  pixNoCredito?: boolean;
  bankContact?: Record<string, unknown>;
}) {
  if (!input.name?.trim()) throw new Error("name é obrigatório");
  const { db } = await getDb();
  const [row] = await db
    .insert(leads)
    .values({
      name: input.name.trim(),
      channel: input.channel ?? "whatsapp",
      contact: input.contact ?? "",
      campaign: input.campaign ?? "",
      amountCents: input.amountCents ?? null,
      pixDate: input.pixDate ?? null,
      status: input.status ?? "novo",
      temperature: input.temperature ?? "desconhecido",
      sdrNotes: input.sdrNotes ?? "",
      pixNoCredito: input.pixNoCredito ?? false,
      bankContact: json(input.bankContact ?? {}),
      createdAt: now(),
      updatedAt: now(),
    })
    .returning();
  await persistDb();
  return row;
}

export async function updateLead(
  id: number,
  patch: Record<string, unknown> & { nextFollowupAt?: string | null; noScheduleReason?: string },
) {
  const { db } = await getDb();
  const values: Record<string, unknown> = { updatedAt: now() };
  for (const [k, v] of Object.entries(patch)) {
    if (v === undefined) continue;
    if (k === "bankContact") values.bankContact = json(v);
    else values[k] = v;
  }
  const [row] = await db.update(leads).set(values).where(eq(leads.id, id)).returning();
  await persistDb();
  return row;
}

// ---------- Cases ----------
export async function listCases() {
  const { db } = await getDb();
  return db.select().from(cases).orderBy(cases.id);
}

export async function createCase(input: {
  victimName: string;
  pixDate: string;
  amountCents: number;
  leadId?: number | null;
  victimContact?: string;
  source?: string;
  feePercent?: number | null;
}) {
  const { db } = await getDb();
  const [row] = await db
    .insert(cases)
    .values({
      leadId: input.leadId ?? null,
      victimName: input.victimName,
      victimContact: input.victimContact ?? "",
      source: input.source ?? "",
      pixDate: input.pixDate,
      amountCents: input.amountCents,
      feeModel: "pop",
      feePercent: input.feePercent ?? 5,
      status: "due_diligence",
      createdAt: now(),
      updatedAt: now(),
    })
    .returning();
  await persistDb();
  return row;
}

export async function updateCase(id: number, patch: Record<string, unknown>) {
  const { db } = await getDb();
  const values: Record<string, unknown> = { updatedAt: now() };
  for (const [k, v] of Object.entries(patch)) {
    if (v === undefined) continue;
    if (k === "checklist" || k === "popReview") values[k] = json(v);
    else values[k] = v;
  }
  const [row] = await db.update(cases).set(values).where(eq(cases.id, id)).returning();
  await persistDb();
  return row;
}

/** Converte um lead qualificado em caso (entra em due diligence). */
export async function convertLeadToCase(leadId: number) {
  const { db } = await getDb();
  const [lead] = await db.select().from(leads).where(eq(leads.id, leadId));
  if (!lead) throw new Error("lead não encontrado");
  if (lead.status !== "qualificado") throw new Error("só leads qualificados viram caso");
  if (!lead.pixDate || !lead.amountCents) throw new Error("lead sem data/valor do Pix");
  const narrative = lead.sdrNotes ? `[Triagem SDR] ${lead.sdrNotes}` : "";
  const popReview = {
    pix_credito: lead.pixNoCredito ? "sim" : "nao",
    bank_contact: JSON.parse(lead.bankContact || "{}"),
  };
  const [row] = await db
    .insert(cases)
    .values({
      leadId: lead.id,
      victimName: lead.name,
      victimContact: lead.contact,
      source: `${lead.channel} · ${lead.campaign}`.replace(" · $", "").trim(),
      pixDate: lead.pixDate,
      amountCents: lead.amountCents,
      feeModel: "pop",
      feePercent: 5,
      status: "due_diligence",
      narrative,
      popReview: json(popReview),
      createdAt: now(),
      updatedAt: now(),
    })
    .returning();
  await db.update(leads).set({ status: "convertido", updatedAt: now() }).where(eq(leads.id, leadId));
  await persistDb();
  return row;
}

/** Honorários do caso no modelo POP (para exibição no detalhe do caso). */
export function caseFees(caseRow: { amountCents: number; recoveredCents: number; feePercent: number | null }) {
  return totalFeesCents(caseRow.amountCents, caseRow.recoveredCents, caseRow.feePercent);
}

// ---------- Agents ----------
export async function listAgents() {
  const { db } = await getDb();
  return db.select().from(agents).orderBy(agents.id);
}

/** Reconcilia a tabela com o roster canônico (idempotente). */
export async function seedAgents() {
  const { db } = await getDb();
  for (const seed of AGENT_SEEDS) {
    const [existing] = await db.select().from(agents).where(eq(agents.slug, seed.slug));
    if (existing) {
      await db
        .update(agents)
        .set({
          name: seed.name,
          stage: seed.stage,
          channels: seed.channels,
          tools: seed.tools,
          knowledgeBase: seed.knowledgeBase,
          input: seed.input,
          outputHandoff: seed.outputHandoff,
          description: seed.description,
        })
        .where(eq(agents.id, existing.id));
    } else {
      await db.insert(agents).values({ ...seed, status: "em_construcao" });
    }
  }
  await persistDb();
  return listAgents();
}

export async function updateAgent(id: number, patch: Record<string, unknown>) {
  const { db } = await getDb();
  const [row] = await db.update(agents).set(patch).where(eq(agents.id, id)).returning();
  await persistDb();
  return row;
}

// ---------- WhatsApp ----------
export async function getWhatsappConfig() {
  const { db } = await getDb();
  const [row] = await db.select().from(whatsappConfig).orderBy(whatsappConfig.id);
  return row ?? { id: null, phoneNumber: "", status: "nao_configurado", notes: "" };
}

export async function updateWhatsappConfig(input: { phoneNumber?: string; status?: string; notes?: string }) {
  const { db } = await getDb();
  const existing = await getWhatsappConfig();
  if (existing.id) {
    const [row] = await db
      .update(whatsappConfig)
      .set(input)
      .where(eq(whatsappConfig.id, existing.id))
      .returning();
    await persistDb();
    return row;
  }
  const [row] = await db
    .insert(whatsappConfig)
    .values({ phoneNumber: input.phoneNumber ?? "", status: input.status ?? "nao_configurado", notes: input.notes ?? "" })
    .returning();
  await persistDb();
  return row;
}
