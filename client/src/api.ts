const API = import.meta.env.VITE_API_URL ?? "";

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  const body = await res.json();
  if (!body.ok) throw new Error(body.error ?? "erro na API");
  return body.data as T;
}

export interface Lead {
  id: number;
  name: string;
  channel: string;
  contact: string;
  campaign: string;
  amountCents: number | null;
  pixDate: string | null;
  status: string;
  temperature: string;
  sdrNotes: string;
  pixNoCredito: boolean;
}

export interface CaseRow {
  id: number;
  victimName: string;
  pixDate: string;
  amountCents: number;
  recoveredCents: number;
  scenario: string;
  status: string;
  track: string;
  feeModel: string;
  feePercent: number | null;
  medStatus: string;
}

export interface Agent {
  id: number;
  slug: string;
  name: string;
  stage: string;
  status: string;
  input: string;
  outputHandoff: string;
  description: string;
}

export const api = {
  health: () => call<{ status: string }>("/api/health"),
  listLeads: () => call<{ leads: Lead[] }>("/api/leads"),
  listCases: () => call<{ cases: CaseRow[] }>("/api/cases"),
  listAgents: () => call<{ agents: Agent[] }>("/api/agents"),
  seedAgents: () => call<{ agents: Agent[] }>("/api/agents/seed", { method: "POST" }),
  createLead: (body: Partial<Lead>) =>
    call<Lead>("/api/leads", { method: "POST", body: JSON.stringify(body) }),
  convertLead: (id: number) =>
    call<CaseRow>(`/api/leads/${id}/convert`, { method: "POST" }),
};

export function brl(cents: number | null | undefined): string {
  if (cents == null) return "—";
  return (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
