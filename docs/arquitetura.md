# Arquitetura

## Visão geral

```
                    ┌─────────────────────────────┐
                    │  client (React + Vite)      │
                    │  :5173 — abas do CRM        │
                    └──────────────┬──────────────┘
                                   │ REST /api/*
                    ┌──────────────▼──────────────┐
                    │  server (Express + Drizzle) │
                    │  :3001 — ações do CRM       │
                    └──────────────┬──────────────┘
                                   │
              ┌────────────────────┴────────────────────┐
              │ SQLite (dev, server/data/app.db)        │
              │ Postgres 16 (Docker Compose)            │
              └─────────────────────────────────────────┘
```

O port **não usa o SDK do Muse** (`@hatch/space-sdk`). O artefato original
era um `web_fullstack` do Muse (React + server actions + Drizzle/SQLite);
aqui as server actions viraram endpoints REST com os mesmos nomes e a mesma
semântica (ver `modelo-dados.md`).

## Decisões

- **Dinheiro em centavos** (inteiro) em todo o backend e no banco; formatação
  em reais só na apresentação (`client/src/api.ts` → `brl()`).
- **Datas ISO** (`YYYY-MM-DD`) em pix_date, med_opened_date etc.
- **JSON como texto** para checklist, pop_review e bank_contact (SQLite não
  tem JSON nativo prático via Drizzle; no Postgres, o Codex pode migrar para
  `jsonb` — ver `modelo-dados.md`).
- **Estado no servidor, não no cliente**: leads, casos, agentes e config do
  WhatsApp vivem no banco; o frontend só lê e escreve via API.
- **WhatsApp por QR (teste)**: o CRM registra número e status de pareamento.
  Não há envio real de mensagens neste esqueleto — isso exige um gateway
  (ex.: Evolution API) e uma conta configurada; a API oficial da Meta é um
  passo posterior.

## O que o port precisa adaptar (diferenças do artefato)

1. Autenticação: o artefato não tinha login; para produção, adicionar auth
   (o Atlas Bank, referência, usa JWT) antes de expor o CRM.
2. Postgres: `server/src/db.ts` hoje usa `sql.js` (SQLite em JS puro, sem
   módulo nativo). Com `DATABASE_URL` de Postgres, trocar o driver para
   `drizzle-orm/node-postgres` e ajustar as migrações (tipos
   `boolean`/`jsonb`).
3. Upload de documentos (BO, prints, extratos): ainda não implementado —
   hoje só há registro de checklist. Definir armazenamento (disco/S3) com
   LGPD em mente.
4. Envio de notificações: o agente Execução registra canal/data; o envio
   real (consumidor.gov.br / BCB) é manual pelo Dr. Ramon.

## Segurança

- Repositório privado; nunca commitar `.env`, `app.db*` ou dados de clientes.
- Nenhum segredo neste esqueleto; `docker-compose.yml` usa senha placeholder
  que deve ser trocada via variável de ambiente.
- Logs não devem conter dados pessoais de vítimas.
