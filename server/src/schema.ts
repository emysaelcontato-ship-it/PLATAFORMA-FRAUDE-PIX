import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

// Dinheiro sempre em centavos (inteiro). Datas em ISO (YYYY-MM-DD).
// JSON (checklist, pop_review, bank_contact) é gravado como texto JSON.

export const leads = sqliteTable("leads", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  channel: text("channel").notNull().default("whatsapp"), // whatsapp|instagram|messenger|email|anuncio|indicacao|outro
  contact: text("contact").notNull().default(""),
  campaign: text("campaign").notNull().default(""),
  amountCents: integer("amount_cents"),
  pixDate: text("pix_date"),
  status: text("status").notNull().default("novo"), // novo|em_qualificacao|qualificado|desqualificado|convertido
  temperature: text("temperature").notNull().default("desconhecido"), // desconhecido|quente|morno|frio
  sdrNotes: text("sdr_notes").notNull().default(""),
  noScheduleReason: text("no_schedule_reason").notNull().default(""),
  nextFollowupAt: text("next_followup_at"),
  pixNoCredito: integer("pix_no_credito", { mode: "boolean" }).notNull().default(false),
  bankContact: text("bank_contact").notNull().default("{}"), // {date, time, protocol, channel}
  createdAt: text("created_at").notNull().default(""),
  updatedAt: text("updated_at").notNull().default(""),
});

export const cases = sqliteTable("cases", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  leadId: integer("lead_id"),
  victimName: text("victim_name").notNull(),
  victimContact: text("victim_contact").notNull().default(""),
  source: text("source").notNull().default(""),
  pixDate: text("pix_date").notNull(),
  amountCents: integer("amount_cents").notNull(),
  recoveredCents: integer("recovered_cents").notNull().default(0),
  payerBank: text("payer_bank").notNull().default(""),
  receiverBank: text("receiver_bank").notNull().default(""),
  sameInstitution: integer("same_institution", { mode: "boolean" }).notNull().default(false),
  scenario: text("scenario").notNull().default("pendente"), // pendente|A|B|C|D|E
  status: text("status").notNull().default("due_diligence"), // novo|qualificacao|due_diligence|fechamento|execucao|encerrado|perdido
  track: text("track").notNull().default("padrao"), // padrao|conta_bloqueada
  responsible: text("responsible").notNull().default("nao_definido"), // nao_definido|closer|ramon
  feeModel: text("fee_model").notNull().default("pop"), // nao_definido|pop|exito|fixo|hibrido
  feePercent: integer("fee_percent"), // percentual do honorário inicial (POP: 2 a 5, padrão 5)
  feeFixedCents: integer("fee_fixed_cents"),
  medStatus: text("med_status").notNull().default("nao_iniciado"), // nao_iniciado|aguardando_recebedor|aceito_bloqueado|em_analise|devolvido_total|devolvido_parcial|rejeitado|expirado
  medOpenedDate: text("med_opened_date"),
  bankClaimDate: text("bank_claim_date"),
  bankClaimProtocol: text("bank_claim_protocol").notNull().default(""),
  notificationChannel: text("notification_channel").notNull().default("nao_enviada"), // nao_enviada|consumidor_gov|bcb
  notificationDate: text("notification_date"),
  notificationCheckedDate: text("notification_checked_date"),
  checklist: text("checklist").notNull().default("{}"),
  popReview: text("pop_review").notNull().default("{}"),
  narrative: text("narrative").notNull().default(""),
  notes: text("notes").notNull().default(""),
  pieceMinutes: integer("piece_minutes"),
  createdAt: text("created_at").notNull().default(""),
  updatedAt: text("updated_at").notNull().default(""),
});

export const agents = sqliteTable("agents", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  stage: text("stage").notNull(), // marketing|comercial|juridico|pos_venda|auditoria
  status: text("status").notNull().default("em_construcao"), // em_construcao|ativo|pausado
  channels: text("channels").notNull().default(""),
  tools: text("tools").notNull().default(""),
  knowledgeBase: text("knowledge_base").notNull().default(""),
  input: text("input").notNull().default(""),
  outputHandoff: text("output_handoff").notNull().default(""),
  description: text("description").notNull().default(""),
  buildNotes: text("build_notes").notNull().default(""),
});

export const whatsappConfig = sqliteTable("whatsapp_config", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  phoneNumber: text("phone_number").notNull().default(""),
  status: text("status").notNull().default("nao_configurado"), // nao_configurado|aguardando_qr|conectado
  notes: text("notes").notNull().default(""),
});
