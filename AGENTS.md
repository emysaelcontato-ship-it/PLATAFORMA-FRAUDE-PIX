# AGENTS.md — Instruções para o Codex (VS Code)

Este arquivo é o contrato de trabalho para quem for portar a Plataforma
Fraude Pix neste repositório. Leia `README.md` e `docs/` antes de codar.

## 1. O que é este projeto

CRM de funil de um negócio já em operação (Emysael Torres + escritório do
Dr. Ramon) para vítimas de golpe Pix. O CRM hospedado no Muse (artefato
`plataforma-fraude-pix`, v9) é a **referência**: mesma estrutura de abas,
mesmas ações e mesmas regras — mas o código aqui deve ser standalone, sem
o SDK do Muse (`@hatch/space-sdk`) e sem depender do runtime do Muse.

## 2. Como rodar

```bash
cd server && npm install && npm run dev    # API em :3001, SQLite em server/data/app.db
cd client && npm install && npm run dev    # app em :5173 (VITE_API_URL=http://localhost:3001)
# ou: docker compose up --build           # app + Postgres 16
```

`GET /api/health` deve responder `{ "ok": true }`. O CRM abre vazio;
`POST /api/agents/seed` popula os 8 agentes canônicos.

## 3. O que portar (ordem sugerida)

1. API completa das ações do artefato (`server/src/actions.ts`): createLead,
   updateLead, convertLeadToCase, createCase, updateCase, listLeads,
   listCases, listAgents, seedAgents, updateAgent, getWhatsappConfig,
   updateWhatsappConfig. Regras de negócio em `server/src/fees.ts` (modelo
   POP) e `server/src/med.ts` (prazos MED com aviso de divergência).
2. Telas do `client/src/App.tsx`: Funil (stat cards, ticker, analytics,
   extrato, carteira), Leads (triagem SDR reforçada), Casos (gate de due
   diligence, cenários A–E, trilha Pix no crédito e trilha conta bloqueada),
   Agentes (8 agentes com entrada/saída de handoff), Roteiro POP e
   Referência. Seguir `docs/telas.md`.
3. WhatsApp: área de conexão por QR (número novo e dedicado). **Não**
   implementar envio real de mensagens sem uma conta/gateway configurado;
   registrar número e status de pareamento, como no artefato. A API oficial
   da Meta é um passo posterior, não deste port.
4. Auditoria: o agente Auditoria revisa conversas e peças; nada é enviado
   sem revisão humana do Dr. Ramon.

## 4. Definition of done

- [ ] `npm run dev` (client + server) sobe sem erro; `GET /api/health` OK.
- [ ] Fluxo completo funciona com dados fictícios marcados como TESTE:
      lead → qualificação SDR → conversão → due diligence → fechamento →
      execução → encerrado, com honorário POP calculado (5% inicial + 25%
      de êxito sobre o recuperado).
- [ ] `docker compose up` sobe app + Postgres.
- [ ] `npm run build` passa nos dois pacotes; `npm run typecheck` sem erro.
- [ ] Nenhum dado real de cliente no repositório; nenhum segredo commitado.

## 5. Regras de integridade (não negociar)

- Não inventar fatos, números, fontes, jurisprudência, prazos ou garantias.
- Não prometer devolução garantida (OAB Provimento 205/2021).
- Não afirmar ranking de bancos nem taxa de sucesso do MED — não há dado
  consolidado (ver `docs/estudo-avatar.md`).
- Prazos do MED: as fontes divergem; exibir o aviso e confirmar no FAQ do
  BCB antes de publicar qualquer prazo.
- Não usar Audit Hub nem RvCell — esses nomes foram descartados.
- Não usar a cópia `mygads/shadcn-fintech-template` (malware) — só o
  repositório oficial `abderrahimghazali/shadcn-fintech`.
- Não copiar o caso fictício "Maria Silva" como dado real; se precisar de
  seed de demonstração, marcá-lo explicitamente como TESTE e documentar.
- Peças jurídicas: o agente Jurídico Peças só **rascunh**; envio exige
  revisão e assinatura humana do Dr. Ramon.

## 6. Convenções

- Português (pt-BR) em UI, docs e mensagens de commit.
- Dinheiro sempre em centavos (`amount_cents`, inteiro) no banco e na API;
  formatar em reais só na apresentação.
- Datas no formato ISO (`YYYY-MM-DD`).
- Commits curtos, em português, no imperativo (`Adiciona triagem reforçada`).
