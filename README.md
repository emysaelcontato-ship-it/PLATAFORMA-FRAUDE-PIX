# Plataforma Fraude Pix — CRM de funil (port standalone)

> **Status: esqueleto inicial para port pelo Codex.** Este repositório é o port
> standalone do CRM hospedado no Muse (artefato `plataforma-fraude-pix`, v9).
> **Ainda não é um produto final rodando de ponta a ponta**: o esqueleto aqui
> (app shell, API, modelo de dados, migrações, Docker) está pronto, e o Codex
> deve completar o port seguindo `AGENTS.md` e `docs/`, usando o CRM no Muse
> como referência visual e funcional.

## O negócio (resumo)

Negócio já em operação: parceria **Emysael Torres + escritório do Dr. Ramon**.
O Dr. Ramon faz as peças e petições; Emysael faz captação, funil e sistema.
A brecha é que vítimas de golpe Pix não sabem como resolver; a solução é a
tese/mecanismo **MED/DICT**.

Documento-mestre do projeto: **POP — Procedimento Operacional Padrão**
(`8-pop-fraude_pix.docx`, pasta Drive `PROJETO AGENTES IA` / `MISSAO FRAUDE PIX`).
Material-base: 23 skills HMADV, 5 modelos de notificação (cenários A–E),
mapas do sucesso, modelos Word 2–15, slides e palestra de gestão de leads.

## Funil

Marketing (atração/anúncios) → Comercial (SDR qualifica → Closer fecha) →
Jurídico (Dr. Ramon, humano, revisa e assina as peças; envia ao Banco
Central, ao judicial e aos bancos) → Pós-venda (confirma a devolução do Pix
e cobra). 7 agentes no fluxo + 1 auditor fora do fluxo = 8 agentes. Eles se
comunicam **pelo CRM, com handoffs estruturados** — não conversam direto
entre si. Ver `docs/fluxo-funil.md` e `docs/agentes.md`.

## Cobrança (modelo do POP — definido)

Honorário inicial fixo calculado de **2% a 5%** do valor do caso (apresentar
o maior percentual primeiro; negociar se o cliente não puder pagar) +
**25% de êxito só sobre o valor recuperado**. Modelos anteriores (10% /
R$ 200 fixo; R$ 200 + 10%) foram descartados. Ver `docs/regras-negocio.md`.

## Stack

- Frontend: React 19 + TypeScript + Vite 6 + Tailwind CSS 3.4
- Backend: Node 20+ + Express 4 + Drizzle ORM
- Banco local (dev): SQLite em arquivo (`server/data/app.db`, ignorado no git)
- Banco via Docker: Postgres 16 (`docker-compose.yml`)
- WhatsApp (teste): número novo e dedicado, conectado por QR; migração para
  a API oficial da Meta quando o volume justificar.

## Como rodar (Codex no VS Code)

```bash
# 1. Clonar e instalar
git clone https://github.com/emysaelcontato-ship-it/PLATAFORMA-FRAUDE-PIX.git
cd PLATAFORMA-FRAUDE-PIX
cp .env.example .env        # ajustar só se for usar Postgres
npm install                  # raiz (scripts) — ver abaixo

# 2a. Dev local com SQLite (recomendado para começar)
cd server && npm install && npm run dev     # :3001
cd ../client && npm install && npm run dev  # :5173

# 2b. Ou tudo com Docker (Postgres)
docker compose up --build
```

Depois: abrir `http://localhost:5173`. O CRM abre **vazio** (0 leads, 0 casos);
só os 8 agentes são populados via `POST /api/agents/seed`. Não há dados de
teste de clientes no seed — o caso fictício "Maria Silva" existe apenas no
CRM hospedado e **não** deve ser copiado para cá como dado real.

## Estrutura

```
client/    # React + Vite + Tailwind — abas Funil, Leads, Casos, Agentes,
           # Roteiro POP, Referência
server/    # Express + Drizzle — ações createLead/updateLead/convertLeadToCase,
           # createCase/updateCase, listLeads/listCases, listAgents/seedAgents/
           # updateAgent, getWhatsappConfig/updateWhatsappConfig
server/drizzle/  # migrações SQL
docs/      # arquitetura, modelo de dados, funil, agentes, regras de negócio,
           # telas (design system) e estudo do avatar (Reclame Aqui)
```

## Regras que não se negocia

- **Nunca prometer devolução garantida** ao cliente (OAB Provimento 205/2021).
- **Nunca inventar** números, prazos, jurisprudência ou ranking de bancos.
- Prazos do MED divergem entre fontes — confirmar no FAQ do BCB antes de
  publicar qualquer prazo.
- Audit Hub e RvCell **não existem neste projeto** — não mencionar como ferramentas.
- Nenhuma peça vai ao Banco Central, ao judicial ou aos bancos sem revisão
  e assinatura humana do Dr. Ramon.

## Licença e referências de design

Design system inspirado em 3 repositórios MIT (apenas a linguagem visual,
nenhum código copiado): `abderrahimghazali/shadcn-fintech` (dashboard),
`Tanvir0072309/atlas-bank` (estrutura de banco/segurança) e
`flutterzip/strata` (carteira). **Nunca** usar a cópia `mygads/shadcn-fintech-template`
— ela contém pacotes maliciosos.
