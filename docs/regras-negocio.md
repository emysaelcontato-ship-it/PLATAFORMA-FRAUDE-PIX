# Regras de negócio

Fonte: POP (`8-pop-fraude_pix.docx`, documento-mestre) + material do Drive
(`PROJETO AGENTES IA` / `MISSAO FRAUDE PIX`) + estudo do avatar
(Reclame Aqui, 2026-12-08). Em caso de conflito, vale o POP, e a palavra
final jurídica é do Dr. Ramon.

## 1. Atendimento inicial (SDR)

- Responder em até **5 minutos** após o primeiro contato.
- Coletar: nome completo, telefone com DDD, e-mail.
- Perguntas-chave: o que aconteceu (pode ser áudio), banco envolvido, se
  tentou resolver antes e como foi, documentos que possui, por qual meio
  encontrou o escritório.
- Classificar: **quente** (urgente, quer contratar), **morno** (interesse
  médio), **frio** (curiosidade).
- Apresentar o serviço **sem prometer resultado** e **sem falar de
  honorários na primeira interação** (OAB Provimento 205/2021).
- Fechamento: agendar consulta (presencial ou vídeo) com o advogado.
- Quem não agenda: follow-up em **3, 7 e 30 dias**.
- Status no CRM: reunião agendada / aberto / perdido (+ motivo).

## 2. Atendimento jurídico

- Registro **detalhado e assinado pelo cliente**: data, hora, como foi o
  golpe, quem fez o Pix, acesso de terceiros, comprovante, perda de celular,
  hábitos de Pix (noturno, fim de semana, valores médios de Pix/TED nos
  últimos 6 meses, Pix anterior para a mesma chave, limite, empréstimo).
- O registro assinado protege contra acusação de litígio predatório e
  problemas com a OAB — o cliente pode contar versões diferentes.
- Checklist de documentos (10 itens): RG/CPF, comprovante de endereço,
  extrato (6 meses), protocolo da reclamação no banco, comprovação de renda
  (justiça gratuita), comprovante do Pix, BO, provas da fraude, provas de
  prejuízo extrapatrimonial, procuração.
- Materializar provas digitais (ex.: sites de certificação) — print sozinho
  pode ser impugnado (art. 429, II, CPC; STJ).

## 3. Notificação aos bancos e MED

- Notificar **só depois de 7 dias** da reclamação do cliente junto ao banco.
- Canais: `consumidor.gov.br` ou sistema de reclamação do BCB (em nome do
  consumidor, com cadastro gov.br — não em nome do advogado).
- Conferir resposta após **10 dias úteis**; sem resposta ou com negativa,
  notificar pelo segundo canal.
- Fluxo MED: pagador → DICT → verificação de segurança (Circular 3.978/20)
  → notificação de infração aberta só pelo PSP pagador → análise preliminar
  (Pix com mais de 80 dias é rejeitado) → decisão do recebedor → bloqueio
  imediato se aceita → análise em 7 dias → devolução; novas tentativas até
  90 dias do Pix.
- **O MED só admite uma notificação por transação — não reabre.** Confirmar
  que ainda não foi acionado antes de notificar (item do gate).
- Prazos: contestação em até **80 dias**, análise em **7 dias**, tentativas
  até **90 dias**. **Atenção: as fontes divergem sobre os prazos do MED —
  confirmar no FAQ oficial do BCB antes de publicar qualquer prazo.**

## 4. Teses (o que atacar)

- **Negativa do MED por falta de saldo não encerra o caso**: atacar o
  recebedor — por que não bloqueou de imediato, por que demorou, como abriu
  a conta do fraudador (Resoluções 4.753/2019 e 96/2021 do BCB).
- **"Você digitou a senha" não encerra o caso**: operação atípica (valor,
  horário, frequência, primeira transferência para a chave, Pix no crédito,
  aumento de limite) que o banco não bloqueou = defeito na prestação do
  serviço. Súmula 479/STJ, Tema 466/STJ, REsp 2.052.228/DF; inversão do ônus
  da prova.
- **Pix no crédito**: tese própria — declarar o débito inexistente,
  suspender fatura/juros/negativação, restituição + dano moral.
- **Conta bloqueada / CPF com alerta**: trilha própria de desbloqueio e
  retirada do alerta (bloqueio preventivo de até 90 dias).

## 5. Cobrança — modelo do POP (definido)

- Honorário inicial fixo calculado de **2% a 5%** do valor do caso
  (apresentar o maior percentual primeiro; negociar se o cliente não puder
  pagar) + **25% de êxito só sobre o valor recuperado**.
- Implementação: `server/src/fees.ts` (`initialFeeCents`, `successFeeCents`).
- Descartados: 10% / R$ 200 fixo; R$ 200 fixo + 10% sobre recuperado/ação.

## 6. Cenários A–E (notificação de fraude Pix)

- **A**: Pix feito por terceiro / invasão de conta (cliente não autorizou).
- **B**: Cliente fez o Pix induzido por engenharia social.
- **C**: Empréstimo seguido de Pix fraudulento.
- **D**: Notificação só contra o banco recebedor.
- **E**: Pagador + recebedor juntos (solidário).
- Fonte única: os 5 modelos da skill `notificacao-fraude-pix` — nunca
  inventar norma, jurisprudência ou doutrina.

## 7. O que NÃO fazer

- Não prometer devolução garantida nem resultado.
- Não afirmar ranking de bancos nem taxa de sucesso do MED.
- Não vender dano moral como certo.
- Não tratar Pix errado ou desacordo comercial como golpe (fora do MED —
  desqualificar o lead).
