# Agentes

7 no fluxo + 1 auditor fora do fluxo = **8 agentes**. Base: POP + 23 skills
HMADV do Drive compartilhado com o Dr. Ramon. Roster canônico em
`server/src/seed-agents.ts` (endpoint `POST /api/agents/seed`).

| # | Agente | Etapa | Canal | Papel |
|---|---|---|---|---|
| 1 | Marketing | marketing | Meta Ads, Instagram, Google | Atração e retenção; fala a dor do avatar |
| 2 | SDR | comercial | WhatsApp, IG DM, Messenger, e-mail | Qualifica em até 5 min; quente/morno/frio; follow-up 3/7/30 |
| 3 | Due Diligence | comercial | CRM | Viabilidade; gate; cenários A–E; MED ainda aberto? |
| 4 | Closer | comercial | WhatsApp, ligação, vídeo | Aceite; honorários POP; contrato; objeções |
| 5 | Jurídico Peças | jurídico | CRM (rascunho) | Redige peças dos modelos; **Dr. Ramon revisa e assina** |
| 6 | Execução | jurídico | consumidor.gov.br, BCB, judicial, bancos | Envia notificações; acompanha MED e prazos |
| 7 | Pós-venda | pos_venda | WhatsApp, ligação | Confirma devolução; cobra êxito; retenção |
| 8 | Auditoria | auditoria (fora do fluxo) | CRM | Revisa conversas e peças; OAB Provimento 205/2021 |

## Regras dos agentes

- **Comunicação via CRM**: handoff estruturado na ficha do lead/caso.
  Campos mínimos: resumo, classificação, documentos, cenário, prazos,
  próximo passo.
- **Gate humano**: nenhuma peça vai ao Banco Central, ao judicial ou aos
  bancos sem revisão e assinatura do Dr. Ramon.
- **SDR**: sem promessa de resultado e sem falar de honorários no primeiro
  contato (OAB Provimento 205/2021).
- **WhatsApp**: número novo e dedicado, conectado por QR para teste. Migração
  para a API oficial da Meta quando o volume justificar.
- **Descartados**: Audit Hub e RvCell não existem neste projeto — não
  mencionar como ferramentas em código, docs ou UI.
