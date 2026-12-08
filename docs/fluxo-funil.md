# Fluxo do funil

```
Anúncio / inbound
  │  (WhatsApp, Instagram DM, Messenger, e-mail)
  ▼
[1] Marketing — atração e retenção
  │  lead captado com origem/campanha
  ▼
[2] SDR — qualificação (resposta em até 5 min)
  │  1ª pergunta: DATA DO PIX (prazo de 80 dias do MED)
  │  Pix no crédito? Contato prévio com o banco (data/hora/protocolo)?
  │  Classificação: quente / morno / frio
  │  Follow-up: 3, 7 e 30 dias (quem não agenda)
  ▼
[3] Due Diligence — viabilidade
  │  Gate de 8 itens + item: MED ainda não acionado nesta transação
  │  (o MED só admite UMA notificação por transação — não reabre)
  │  Cenário A–E; sinais de operação atípica; documentos (10 itens)
  ▼
[4] Closer — fechamento / aceite
  │  Honorários POP: inicial 2–5% (padrão 5%) + 25% de êxito
  │  Contrato + procuração assinados; agenda consulta com o advogado
  ▼
[5] Jurídico Peças — rascunho (gate humano)
  │  Dr. Ramon revisa e ASSINA — nada é enviado sem ele
  ▼
[6] Execução — envio e acompanhamento
  │  Notificação só 7 dias após a reclamação no banco
  │  Via consumidor.gov.br ou BCB; conferir resposta em 10 dias úteis
  │  MED: pagador → DICT → verificação → recebedor decide → bloqueio
  │  → análise em 7 dias → devolução; tentativas até 90 dias do Pix
  ▼
[7] Pós-venda — devolução e cobrança
   │  Confirma o Pix devolvido; cobra o êxito de 25%; retenção
   ▼
  Encerrado
```

## Trilhas especiais

- **Pix no crédito** (`track` continua `padrao`, com `pix_no_credito = true`):
  tese própria — declarar o débito inexistente, suspender fatura, juros e
  negativação, além da restituição. É a dor dobrada (dívida + juros).
- **Conta bloqueada / alerta de fraude** (`track = conta_bloqueada`): segundo
  avatar — a pessoa não perdeu Pix, teve a conta bloqueada preventivamente
  (até 90 dias) e o CPF com alerta. Trilha de desbloqueio + retirada do
  alerta, sem prazos do MED.

## Handoffs entre agentes

Os agentes **não conversam direto entre si**. Cada um lê a ficha do lead/
caso no CRM, executa a sua etapa e deixa um handoff estruturado (resumo,
classificação, documentos, cenário, prazos, próximo passo) que dispara o
próximo agente. Retornos voltam para a etapa anterior no CRM.
