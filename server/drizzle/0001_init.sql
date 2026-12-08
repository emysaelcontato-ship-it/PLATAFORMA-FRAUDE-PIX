CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  channel TEXT NOT NULL DEFAULT 'whatsapp',
  contact TEXT NOT NULL DEFAULT '',
  campaign TEXT NOT NULL DEFAULT '',
  amount_cents INTEGER,
  pix_date TEXT,
  status TEXT NOT NULL DEFAULT 'novo',
  temperature TEXT NOT NULL DEFAULT 'desconhecido',
  sdr_notes TEXT NOT NULL DEFAULT '',
  no_schedule_reason TEXT NOT NULL DEFAULT '',
  next_followup_at TEXT,
  pix_no_credito INTEGER NOT NULL DEFAULT 0,
  bank_contact TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS cases (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id INTEGER,
  victim_name TEXT NOT NULL,
  victim_contact TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT '',
  pix_date TEXT NOT NULL,
  amount_cents INTEGER NOT NULL,
  recovered_cents INTEGER NOT NULL DEFAULT 0,
  payer_bank TEXT NOT NULL DEFAULT '',
  receiver_bank TEXT NOT NULL DEFAULT '',
  same_institution INTEGER NOT NULL DEFAULT 0,
  scenario TEXT NOT NULL DEFAULT 'pendente',
  status TEXT NOT NULL DEFAULT 'due_diligence',
  track TEXT NOT NULL DEFAULT 'padrao',
  responsible TEXT NOT NULL DEFAULT 'nao_definido',
  fee_model TEXT NOT NULL DEFAULT 'pop',
  fee_percent INTEGER,
  fee_fixed_cents INTEGER,
  med_status TEXT NOT NULL DEFAULT 'nao_iniciado',
  med_opened_date TEXT,
  bank_claim_date TEXT,
  bank_claim_protocol TEXT NOT NULL DEFAULT '',
  notification_channel TEXT NOT NULL DEFAULT 'nao_enviada',
  notification_date TEXT,
  notification_checked_date TEXT,
  checklist TEXT NOT NULL DEFAULT '{}',
  pop_review TEXT NOT NULL DEFAULT '{}',
  narrative TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  piece_minutes INTEGER,
  created_at TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS agents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  stage TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'em_construcao',
  channels TEXT NOT NULL DEFAULT '',
  tools TEXT NOT NULL DEFAULT '',
  knowledge_base TEXT NOT NULL DEFAULT '',
  input TEXT NOT NULL DEFAULT '',
  output_handoff TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  build_notes TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS whatsapp_config (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  phone_number TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'nao_configurado',
  notes TEXT NOT NULL DEFAULT ''
);
