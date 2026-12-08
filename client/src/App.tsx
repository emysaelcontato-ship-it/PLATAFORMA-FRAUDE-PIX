import { useEffect, useState } from "react";
import { api, brl, type Agent, type CaseRow, type Lead } from "./api";

type Tab = "funil" | "leads" | "casos" | "agentes" | "roteiro" | "referencia";

const TABS: { id: Tab; label: string }[] = [
  { id: "funil", label: "Funil" },
  { id: "leads", label: "Leads" },
  { id: "casos", label: "Casos" },
  { id: "agentes", label: "Agentes" },
  { id: "roteiro", label: "Roteiro POP" },
  { id: "referencia", label: "Referência" },
];

export default function App() {
  const [tab, setTab] = useState<Tab>("funil");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [cases, setCases] = useState<CaseRow[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [hideValues, setHideValues] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .listLeads()
      .then((d) => setLeads(d.leads))
      .catch((e) => setError(String(e.message ?? e)));
    api
      .listCases()
      .then((d) => setCases(d.cases))
      .catch((e) => setError(String(e.message ?? e)));
    api
      .listAgents()
      .then((d) => setAgents(d.agents))
      .catch((e) => setError(String(e.message ?? e)));
  }, []);

  const inDispute = cases
    .filter((c) => c.status !== "encerrado" && c.status !== "perdido")
    .reduce((s, c) => s + c.amountCents, 0);
  const recovered = cases.reduce((s, c) => s + c.recoveredCents, 0);
  const fees = cases.reduce(
    (s, c) => s + Math.round((c.amountCents * (c.feePercent ?? 5)) / 100) + Math.round((c.recoveredCents * 25) / 100),
    0,
  );
  const money = (v: number) => (hideValues ? "R$ ••••••" : brl(v));

  return (
    <div className="min-h-screen">
      {/* Cabeçalho — conta da operação (referência Atlas Bank) */}
      <header className="bg-graphite-900 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">Plataforma Fraude Pix</h1>
            <p className="text-sm text-white/60">Conta da operação · Emysael Torres + Dr. Ramon</p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="rounded-full bg-fintech-500/20 px-3 py-1 text-fintech-400">Sessão protegida</span>
            <span className="rounded-full bg-white/10 px-3 py-1">Dados protegidos</span>
            <button
              onClick={() => setHideValues((v) => !v)}
              className="rounded-full bg-white px-3 py-1 font-semibold text-graphite-900"
            >
              {hideValues ? "Mostrar valores" : "Ocultar valores"}
            </button>
          </div>
        </div>
        {/* Ticker de métricas (referência shadcn-fintech) */}
        <div className="border-t border-white/10 px-4 py-2 text-xs text-white/70">
          <div className="mx-auto flex max-w-6xl gap-6 overflow-x-auto whitespace-nowrap">
            <span>Leads: {leads.length}</span>
            <span>Casos ativos: {cases.filter((c) => c.status !== "encerrado").length}</span>
            <span>Em disputa: {money(inDispute)}</span>
            <span>Recuperado: {money(recovered)}</span>
            <span>Honorários (POP): {money(fees)}</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {error && (
          <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            API indisponível ({error}). Verifique se o servidor está rodando em :3001.
          </p>
        )}

        {/* Navegação em pílulas */}
        <nav className="mb-6 flex gap-2 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                tab === t.id ? "bg-graphite-900 text-white" : "bg-white text-graphite-700 shadow-sm"
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {tab === "funil" && (
          <section>
            {/* Carteira da operação (referência Strata) */}
            <div className="mb-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-fintech-600 p-5 text-white shadow">
                <p className="text-sm opacity-80">Em disputa</p>
                <p className="mt-1 text-2xl font-extrabold tabular-nums">{money(inDispute)}</p>
              </div>
              <div className="rounded-2xl bg-graphite-800 p-5 text-white shadow">
                <p className="text-sm opacity-80">Recuperado</p>
                <p className="mt-1 text-2xl font-extrabold tabular-nums">{money(recovered)}</p>
              </div>
              <div className="rounded-2xl bg-violet-600 p-5 text-white shadow">
                <p className="text-sm opacity-80">Honorários (POP)</p>
                <p className="mt-1 text-2xl font-extrabold tabular-nums">{money(fees)}</p>
                <p className="mt-1 text-xs opacity-80">Inicial 2–5% + 25% de êxito</p>
              </div>
            </div>
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <h2 className="font-bold">Extrato — Movimentações recentes</h2>
              {cases.length === 0 ? (
                <p className="mt-3 text-sm text-gray-500">
                  Nenhum caso ainda. O CRM abre vazio; cadastre um lead na aba Leads para
                  começar o fluxo.
                </p>
              ) : (
                <ul className="mt-3 divide-y text-sm">
                  {cases.map((c) => (
                    <li key={c.id} className="flex justify-between py-2">
                      <span>
                        {c.victimName} · cenário {c.scenario} · {c.status}
                      </span>
                      <span className="font-semibold tabular-nums">{money(c.amountCents)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        )}

        {tab === "leads" && (
          <section className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="font-bold">Leads — captação e qualificação SDR</h2>
            <p className="mt-1 text-sm text-gray-500">
              Primeira pergunta do SDR: data do Pix (prazo de 80 dias do MED). Marcar Pix
              no crédito e registrar o contato prévio com o banco (data/hora/protocolo).
            </p>
            {leads.length === 0 ? (
              <p className="mt-4 text-sm text-gray-500">Nenhum lead ainda.</p>
            ) : (
              <ul className="mt-4 divide-y text-sm">
                {leads.map((l) => (
                  <li key={l.id} className="flex justify-between py-2">
                    <span>
                      {l.name} · {l.channel} · {l.temperature}
                      {l.pixNoCredito ? " · Pix no crédito" : ""}
                    </span>
                    <span>{l.status}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {tab === "casos" && (
          <section className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="font-bold">Casos — due diligence, fechamento, execução, pós-venda</h2>
            {cases.length === 0 ? (
              <p className="mt-3 text-sm text-gray-500">
                Nenhum caso ainda. Converta um lead qualificado para abrir um caso em
                due diligence.
              </p>
            ) : (
              <ul className="mt-4 divide-y text-sm">
                {cases.map((c) => (
                  <li key={c.id} className="flex justify-between py-2">
                    <span>
                      {c.victimName} · {c.track === "conta_bloqueada" ? "conta bloqueada" : "padrão"} ·{" "}
                      {c.status} · MED {c.medStatus}
                    </span>
                    <span className="font-semibold tabular-nums">{money(c.amountCents)}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {tab === "agentes" && (
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold">Agentes — 7 no fluxo + 1 auditor</h2>
              <button
                onClick={() => api.seedAgents().then((d) => setAgents(d.agents))}
                className="rounded-full bg-graphite-900 px-4 py-2 text-sm font-semibold text-white"
              >
                Popular 8 agentes
              </button>
            </div>
            {agents.length === 0 ? (
              <p className="rounded-2xl bg-white p-5 text-sm text-gray-500 shadow-sm">
                Nenhum agente populado ainda. Clique em “Popular 8 agentes”.
              </p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {agents.map((a) => (
                  <article key={a.id} className="rounded-2xl bg-white p-5 shadow-sm">
                    <h3 className="font-bold">
                      {a.name} <span className="text-xs font-normal text-gray-500">· {a.stage} · {a.status}</span>
                    </h3>
                    <p className="mt-1 text-sm text-gray-600">{a.description}</p>
                    <p className="mt-2 text-xs text-gray-500">
                      <strong>Entrada:</strong> {a.input}
                    </p>
                    <p className="text-xs text-gray-500">
                      <strong>Saída (handoff):</strong> {a.outputHandoff}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {tab === "roteiro" && (
          <section className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="font-bold">Roteiro POP — resumo operacional</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-700">
              <li>SDR responde em até 5 min; coleta nome, telefone e e-mail.</li>
              <li>Classifica quente / morno / frio; follow-up em 3, 7 e 30 dias.</li>
              <li>Sem promessa de resultado e sem falar de honorários no primeiro contato (OAB Provimento 205/2021).</li>
              <li>Notificação aos bancos só 7 dias após a reclamação no banco, via consumidor.gov.br ou BCB; conferir em 10 dias úteis.</li>
              <li>MED: uma notificação por transação — não reabre. Confirmar que ainda não foi acionado antes de notificar.</li>
              <li>Honorários POP: inicial 2–5% + 25% de êxito só sobre o recuperado.</li>
            </ul>
            <p className="mt-3 text-xs text-gray-500">Documento completo: POP (8-pop-fraude_pix.docx) — ver docs/regras-negocio.md.</p>
          </section>
        )}

        {tab === "referencia" && (
          <section className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="font-bold">Referência — prazos do MED</h2>
            <p className="mt-2 text-sm text-gray-700">
              Contestação em até 80 dias do Pix; análise em 7 dias; tentativas de
              devolução por até 90 dias.
            </p>
            <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
              Atenção: as fontes divergem sobre os prazos do MED. Confirmar no FAQ
              oficial do BCB antes de publicar qualquer prazo ao cliente. Nunca
              prometer devolução garantida.
            </p>
          </section>
        )}
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-8 text-center text-xs text-gray-400">
        Plataforma Fraude Pix · Emysael Torres + Dr. Ramon · OAB Provimento 205/2021
      </footer>
    </div>
  );
}
