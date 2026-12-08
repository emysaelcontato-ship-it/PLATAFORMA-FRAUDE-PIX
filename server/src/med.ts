// Prazos do MED (Mecanismo Especial de Devolução).
// ATENÇÃO: as fontes divergem. Os valores abaixo são os usados no CRM
// hospedado e devem ser confirmados no FAQ oficial do BCB
// (bcb.gov.br/meubc/faqs) antes de publicar qualquer prazo ao cliente.
// Nunca prometer devolução garantida.

export const MED_CONTEST_DAYS = 80; // vítima pode contestar em até 80 dias do Pix
export const MED_ANALYSIS_DAYS = 7; // análise do recebedor
export const MED_MONITOR_DAYS = 90; // tentativas de devolução / monitoramento

export function medDeadline(pixDateISO: string): { contestUntil: string; analysisNote: string } {
  const pix = new Date(`${pixDateISO}T00:00:00Z`);
  const until = new Date(pix);
  until.setUTCDate(until.getUTCDate() + MED_CONTEST_DAYS);
  return {
    contestUntil: until.toISOString().slice(0, 10),
    analysisNote: `Análise em até ${MED_ANALYSIS_DAYS} dias; novas tentativas por até ${MED_MONITOR_DAYS} dias do Pix. Prazos a confirmar no FAQ do BCB.`,
  };
}

/** Dias corridos desde o Pix; negativo = data futura. */
export function daysSincePix(pixDateISO: string, now = new Date()): number {
  const pix = new Date(`${pixDateISO}T00:00:00Z`);
  return Math.floor((now.getTime() - pix.getTime()) / 86_400_000);
}

/** O MED só admite UMA notificação de infração por transação — não reabre. */
export function medStillOpen(pixDateISO: string, alreadyOpened: boolean): boolean {
  return !alreadyOpened && daysSincePix(pixDateISO) <= MED_CONTEST_DAYS;
}
