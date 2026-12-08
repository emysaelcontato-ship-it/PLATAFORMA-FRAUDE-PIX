// Roster canônico dos 8 agentes (7 no fluxo + 1 auditor fora do fluxo).
// Fonte: POP + 23 skills HMADV do Drive compartilhado com o Dr. Ramon.
// Os agentes se comunicam pelo CRM com handoffs estruturados — não
// conversam direto entre si. O Dr. Ramon é o gate humano das peças.

export interface AgentSeed {
  slug: string;
  name: string;
  stage: string;
  channels: string;
  tools: string;
  knowledgeBase: string;
  input: string;
  outputHandoff: string;
  description: string;
}

export const AGENT_SEEDS: AgentSeed[] = [
  {
    slug: "marketing",
    name: "Marketing",
    stage: "marketing",
    channels: "Meta Ads, Instagram, Google",
    tools: "Anúncios, landing page, artigos (skills studio-social-hmadv, landing-page-hmadv, artigo-migalhas-homero, artigo-linkedin-homero)",
    knowledgeBase: "POP; estudo do avatar (Reclame Aqui); teses do MED",
    input: "Público-alvo: vítima de golpe Pix que não sabe como resolver",
    outputHandoff: "Lead captado com origem/campanha e canal → SDR",
    description: "Atração e retenção: anúncios e conteúdo que falam a dor do avatar ('o banco negou o MED? isso não é o fim').",
  },
  {
    slug: "sdr",
    name: "SDR",
    stage: "comercial",
    channels: "WhatsApp, Instagram DM, Messenger, e-mail",
    tools: "Roteiro POP; CRM; follow-up 3/7/30 dias",
    knowledgeBase: "POP (atendimento inicial); estudo do avatar",
    input: "Lead do anúncio; primeira pergunta: data do Pix (prazo de 80 dias do MED)",
    outputHandoff: "Lead qualificado: temperatura (quente/morno/frio), cenário provável, Pix no crédito?, contato prévio com o banco (data/hora/protocolo), documentos → Due Diligence",
    description: "Responde em até 5 min, coleta nome/telefone/e-mail, qualifica sem prometer resultado e sem falar de honorários no primeiro contato, agenda a consulta.",
  },
  {
    slug: "due-diligence",
    name: "Due Diligence",
    stage: "comercial",
    channels: "CRM",
    tools: "Gate de 8 itens + item MED-ainda-não-acionado; perfil transacional; análise de contrato",
    knowledgeBase: "POP; skills perfil-transacional-hmadv, analise-contrato-bancario-pf/pj-hmadv, auditoria-juiz-peticao-hmadv",
    input: "Lead qualificado + documentos",
    outputHandoff: "Viabilidade: cenário A–E, sinais de operação atípica, MED ainda aberto? → Closer (ou desqualificado com motivo)",
    description: "Confere documentos, prazo do MED e viabilidade. O MED só admite uma notificação por transação — não pode ser desperdiçado.",
  },
  {
    slug: "closer",
    name: "Closer",
    stage: "comercial",
    channels: "WhatsApp, ligação, vídeo",
    tools: "Proposta de honorários POP; contrato; objeções",
    knowledgeBase: "POP (apresentação, honorários, objeções); teses do MED",
    input: "Caso viável com cenário e valor",
    outputHandoff: "Aceite assinado: honorário inicial (2–5%, padrão 5%) + 25% de êxito; contrato e procuração → Jurídico Peças",
    description: "Fecha o serviço, apresenta os honorários do POP e agenda a consulta com o advogado.",
  },
  {
    slug: "juridico-pecas",
    name: "Jurídico Peças",
    stage: "juridico",
    channels: "CRM (rascunho)",
    tools: "Modelos de notificação A–E, petição inicial, réplica, agravo, memoriais (skills HMADV)",
    knowledgeBase: "POP; skills peticao-inicial, notificacao-fraude-pix, replica-impugnacao-contestacao-hmadv, agravo-instrumento-hmadv, memoriais-despacho-hmadv",
    input: "Caso fechado + atendimento jurídico assinado pelo cliente",
    outputHandoff: "Peça em rascunho → Dr. Ramon (humano) revisa e assina. NADA é enviado sem ele.",
    description: "Redige as peças a partir dos modelos do Dr. Ramon. Gate humano obrigatório.",
  },
  {
    slug: "execucao",
    name: "Execução",
    stage: "juridico",
    channels: "consumidor.gov.br, BCB, judicial, bancos",
    tools: "Notificação (7 dias após a reclamação no banco); MED; acompanhamento",
    knowledgeBase: "POP (notificação dos bancos); mapas do sucesso na fraude Pix",
    input: "Peça assinada pelo Dr. Ramon",
    outputHandoff: "Notificação enviada (canal + data); MED aberto; resposta conferida em 10 dias úteis → Pós-venda",
    description: "Envia ao Banco Central, ao judicial e aos bancos e acompanha prazos e respostas.",
  },
  {
    slug: "pos-venda",
    name: "Pós-venda",
    stage: "pos_venda",
    channels: "WhatsApp, ligação",
    tools: "Confirmação de devolução; cobrança do êxito; retenção",
    knowledgeBase: "POP; modelo de honorários",
    input: "Caso executado com MED/judicial em andamento",
    outputHandoff: "Pix devolvido? Valor recuperado; êxito de 25% cobrado; caso encerrado",
    description: "Confirma a devolução do Pix, cobra o êxito e cuida da retenção do cliente.",
  },
  {
    slug: "auditoria",
    name: "Auditoria",
    stage: "auditoria",
    channels: "CRM (fora do fluxo)",
    tools: "Revisão de conversas e peças; checklist OAB",
    knowledgeBase: "POP; OAB Provimento 205/2021; skill auditoria-juiz-peticao-hmadv",
    input: "Conversas dos agentes e peças em rascunho",
    outputHandoff: "Relatório de auditoria: promessas indevidas, dados faltantes, riscos → correção antes do envio",
    description: "Fora do fluxo: audita tudo, checa promessas e conformidade com a OAB.",
  },
];
