# Telas — design system

O visual do CRM hospedado combina 3 repositórios MIT — **apenas a linguagem
visual, nenhum código copiado**. O Codex deve manter essa identidade no port.

## Fontes (verificadas, originais)

| Repositório | Papel no nosso visual | Licença |
|---|---|---|
| `abderrahimghazali/shadcn-fintech` | Base do painel: menu lateral escuro, stat cards de KPI com sparkline, ticker de métricas, gráfico de analytics | MIT |
| `Tanvir0072309/atlas-bank` | Estrutura de banco: cabeçalho "conta da operação", Central de segurança, extrato de movimentações | — |
| `flutterzip/strata` | Carteira: 3 cartões (em disputa / recuperado / honorários), botão ocultar valores, ações rápidas, navegação inferior no celular | MIT |

**Nunca usar** a cópia `mygads/shadcn-fintech-template` (também circulando
como `Weebapp003/shadcn-fintech-template`) — ela adiciona pacotes
maliciosos (`oscar-redis`, `oracle-redis`). Só o repositório oficial.

## Tokens

- **Cores**: grafite (`#17181c` / `#1f2126`) + verde fintech (`#16a34a`) +
  violeta (`#7c3aed`). Fundo claro `#f4f5f7`; cartões brancos.
- **Tipografia**: Manrope em tudo; valores em tabular-nums.
- **Componentes**: cartões elevados com sombra suave, chips refinados,
  navegação em pílula, inputs com foco verde, selos de confiança
  ("Sessão protegida", "Dados protegidos") no cabeçalho.

## Telas (abas)

1. **Funil**: carteira da operação (3 cartões), ticker, stat cards com
   delta, gráfico de valor em disputa por etapa, extrato de movimentações.
2. **Leads**: lista + triagem SDR reforçada (data do Pix primeiro, Pix no
   crédito, contato prévio com o banco com data/hora/protocolo, follow-ups
   vencidos em destaque).
3. **Casos**: detalhe com gate de due diligence (inclui "MED ainda não
   acionado"), cenário A–E, status do MED com prazos, bloco "Negativa do
   MED / do banco", painel de sinais de operação atípica, tese do Pix no
   crédito, trilha conta bloqueada, honorários POP calculados.
4. **Agentes**: 8 agentes com etapa, entrada, saída de handoff, base e
   status de construção editável.
5. **Roteiro POP**: roteiros copiáveis do SDR, perguntas-chave, follow-up
   3/7/30 dias, teses do atendimento jurídico, regras da notificação,
   Parte 4 com as teses do estudo do avatar.
6. **Referência**: fluxo do Mapa do Sucesso, cenários, regra de cobrança e
   o aviso de divergência dos prazos do MED.

## Comportamento

- O CRM abre **vazio** (0 leads, 0 casos); só os agentes são populados.
- Botão "Ocultar valores" mascara os 3 cartões da carteira.
- Mobile: navegação inferior fixa; abas rolam horizontalmente.
- Rodapé de conformidade OAB em todas as telas.
