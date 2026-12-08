// Regras de cobrança — modelo do POP (definido por Emysael em 2026-12-07).
// Honorário inicial: 2% a 5% do valor do caso (padrão 5%; apresentar o maior
// percentual primeiro; negociar se o cliente não puder pagar).
// Êxito: 25% só sobre o valor RECUPERADO (não sobre o valor fraudado).
// Modelos descartados: 10% / R$ 200 fixo; R$ 200 fixo + 10%.

export const POP_FEE_PERCENT_DEFAULT = 5;
export const POP_FEE_PERCENT_MIN = 2;
export const POP_FEE_PERCENT_MAX = 5;
export const POP_SUCCESS_PERCENT = 25;

export function initialFeeCents(amountCents: number, feePercent: number | null): number {
  const pct = feePercent ?? POP_FEE_PERCENT_DEFAULT;
  const clamped = Math.min(POP_FEE_PERCENT_MAX, Math.max(POP_FEE_PERCENT_MIN, pct));
  return Math.round((amountCents * clamped) / 100);
}

export function successFeeCents(recoveredCents: number): number {
  return Math.round((recoveredCents * POP_SUCCESS_PERCENT) / 100);
}

export function totalFeesCents(amountCents: number, recoveredCents: number, feePercent: number | null): {
  initialCents: number;
  successCents: number;
  totalCents: number;
} {
  const initialCents = initialFeeCents(amountCents, feePercent);
  const successCents = successFeeCents(recoveredCents);
  return { initialCents, successCents, totalCents: initialCents + successCents };
}
