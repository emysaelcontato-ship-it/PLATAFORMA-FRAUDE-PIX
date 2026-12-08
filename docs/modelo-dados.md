# Modelo de dados

Tabelas (ver `server/src/schema.ts` e `server/drizzle/0001_init.sql`).
Espelham as ações do artefato original.

## leads

| Campo | Tipo | Notas |
|---|---|---|
| id | integer PK | |
| name | text | obrigatório |
| channel | text | whatsapp \| instagram \| messenger \| email \| anuncio \| indicacao \| outro |
| contact | text | telefone/e-mail |
| campaign | text | origem da captação |
| amount_cents | integer? | valor do Pix (centavos) |
| pix_date | text? | ISO |
| status | text | novo \| em_qualificacao \| qualificado \| desqualificado \| convertido |
| temperature | text | desconhecido \| quente \| morno \| frio |
| sdr_notes | text | resumo da qualificação |
| no_schedule_reason | text | motivo do não agendamento |
| next_followup_at | text? | ISO — follow-up 3/7/30 dias |
| pix_no_credito | boolean | **Pix no crédito?** (trilha própria) |
| bank_contact | json text | contato prévio com o banco: `{date, time, protocol, channel}` |

## cases

| Campo | Tipo | Notas |
|---|---|---|
| id | integer PK | |
| lead_id | integer? | origem |
| victim_name / victim_contact | text | |
| source | text | `canal · campanha` |
| pix_date | text | ISO — primeira pergunta da triagem |
| amount_cents | integer | valor fraudado |
| recovered_cents | integer | valor recuperado (0 até a devolução) |
| payer_bank / receiver_bank | text | |
| same_institution | boolean | mesma instituição participante? |
| scenario | text | pendente \| A \| B \| C \| D \| E |
| status | text | novo \| qualificacao \| due_diligence \| fechamento \| execucao \| encerrado \| perdido |
| track | text | padrao \| conta_bloqueada (segundo avatar) |
| responsible | text | nao_definido \| closer \| ramon |
| fee_model | text | pop (padrão) \| nao_definido \| exito \| fixo \| hibrido |
| fee_percent | integer? | honorário inicial POP: 2–5, padrão 5 |
| fee_fixed_cents | integer? | |
| med_status | text | nao_iniciado \| aguardando_recebedor \| aceito_bloqueado \| em_analise \| devolvido_total \| devolvido_parcial \| rejeitado \| expirado |
| med_opened_date | text? | |
| bank_claim_date / bank_claim_protocol | text | reclamação no banco |
| notification_channel | text | nao_enviada \| consumidor_gov \| bcb |
| notification_date / notification_checked_date | text? | conferir em 10 dias úteis |
| checklist | json text | gate de due diligence (10 documentos + item MED-ainda-não-acionado) |
| pop_review | json text | atendimento jurídico (detalhes do golpe + hábitos de Pix) |
| narrative / notes | text | narrativa inclui `[Triagem SDR]` na conversão |
| piece_minutes | integer? | tempo de peça |

## agents

slug único; name; stage (marketing | comercial | juridico | pos_venda |
auditoria); status (em_construcao | ativo | pausado); channels; tools;
knowledge_base; input; output_handoff; description; build_notes.
Roster canônico em `server/src/seed-agents.ts` (8 agentes).

## whatsapp_config

phone_number; status (nao_configurado | aguardando_qr | conectado); notes.
Número novo e dedicado, conectado por QR para teste.

## Ações (REST — espelham o artefato)

- `GET /api/health`
- `POST /api/leads`, `GET /api/leads`, `PATCH /api/leads/:id`
- `POST /api/leads/:id/convert` → cria caso em due diligence
- `POST /api/cases`, `GET /api/cases`, `PATCH /api/cases/:id`
- `GET /api/cases/:id/fees` → honorários POP do caso
- `GET /api/agents`, `POST /api/agents/seed`, `PATCH /api/agents/:id`
- `GET /api/whatsapp-config`, `PATCH /api/whatsapp-config`
