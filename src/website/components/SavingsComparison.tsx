import React, { useState } from 'react';
import { Check, X, ArrowRight, TrendingDown } from 'lucide-react';
import { COMPETITORS, COMPARISON_ROWS, APP_URL } from '../data';

const NUTRIPLAN_ANNUAL_MONTHLY = 19.9;

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  });
}

export const SavingsComparison: React.FC = () => {
  const [selectedCompId, setSelectedCompId] = useState<'dietbox' | 'webdiet' | 'nutrium'>('dietbox');
  const [years, setYears] = useState<number>(1);

  const competitor = COMPETITORS.find((c) => c.id === selectedCompId) || COMPETITORS[0];
  const months = years * 12;

  const competitorTotal = competitor.regularMonthly * months;
  const nutriplanTotal = NUTRIPLAN_ANNUAL_MONTHLY * months;
  const savings = Math.max(0, competitorTotal - nutriplanTotal);
  const nutriBarWidth = Math.max(18, Math.round((nutriplanTotal / competitorTotal) * 100));

  return (
    <section
      id="comparativo"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#071311] text-white overflow-hidden"
    >
      {/* Subtle emerald ambient glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[380px] w-[720px] rounded-full bg-emerald-600/15 blur-[110px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-400/25 px-3.5 py-1 text-xs font-mono font-semibold text-emerald-300 uppercase tracking-wider mb-4">
            <TrendingDown className="w-3.5 h-3.5" />
            Comparativo transparente
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight leading-[1.08] mb-4">
            Por que pagar R$ 90+ todo mês se você pode ter tudo por R$ 19,90?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Outras plataformas atraem com preço baixo nos primeiros 90 dias e triplicam o valor na renovação. No NutriPlan Pro, o preço cabe no bolso desde o início e continua justo o ano inteiro.
          </p>
        </div>

        {/* Interactive Savings Calculator Card */}
        <div className="rounded-[2rem] bg-white/[0.04] border border-white/10 p-6 sm:p-8 lg:p-10 mb-10 backdrop-blur-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Controls */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-semibold mb-2.5">
                  1. Compare o NutriPlan Pro com:
                </p>
                <div className="flex flex-wrap gap-2">
                  {COMPETITORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedCompId(c.id)}
                      className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer border ${
                        selectedCompId === c.id
                          ? 'bg-emerald-500 text-[#071311] border-emerald-400 shadow-lg shadow-emerald-500/20'
                          : 'bg-white/5 text-slate-200 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-400 mt-2">{competitor.promoNote}</p>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-semibold mb-2.5">
                  2. Período de uso no consultório:
                </p>
                <div className="inline-flex rounded-xl bg-white/5 p-1 border border-white/10">
                  {[1, 2, 3].map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setYears(yr)}
                      className={`px-4 py-2 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                        years === yr
                          ? 'bg-white text-[#071311]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {yr} {yr === 1 ? 'ano' : 'anos'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Visual Cost Bars */}
              <div className="space-y-3 pt-1">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span className="text-slate-300">{competitor.name} (mensal padrão × {months}m)</span>
                    <span className="font-mono text-rose-300">{formatBRL(competitorTotal)}</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-rose-500/80 to-rose-400/80" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span className="text-emerald-300 font-bold">NutriPlan Pro Anual (R$ 19,90/mês × {months}m)</span>
                    <span className="font-mono text-emerald-300 font-bold">{formatBRL(nutriplanTotal)}</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
                      style={{ width: `${nutriBarWidth}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Big Savings Output */}
            <div className="lg:col-span-6 rounded-3xl bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-transparent border border-emerald-400/25 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-lg bg-amber-400/15 border border-amber-300/30 px-2.5 py-1 text-[11px] font-mono font-bold text-amber-300 mb-3">
                  ECONOMIA ESTIMADA EM {years} {years === 1 ? 'ANO' : 'ANOS'}
                </span>
                <div className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white">
                  {formatBRL(savings)}
                </div>
                <p className="text-sm text-emerald-100/85 mt-2">
                  Ficam no caixa do seu consultório comparando o NutriPlan Pro Anual com a renovação mensal padrão do {competitor.name}.
                </p>
              </div>

              <div className="mt-6">
                <a
                  href={APP_URL}
                  data-cta="savings-calculator"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#071311] font-extrabold text-sm px-6 py-3.5 transition-all shadow-lg shadow-emerald-500/25"
                >
                  <span>Começar meus 14 dias grátis</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-[1.75rem] border border-white/10 bg-white/[0.03]">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-white/10">
                <th className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-slate-400">
                  Recurso / Custo
                </th>
                <th className="py-4 px-5 text-sm font-extrabold text-emerald-300 bg-emerald-500/15 border-x border-emerald-400/25">
                  NutriPlan Pro
                </th>
                <th className="py-4 px-5 text-sm font-bold text-slate-300">Dietbox</th>
                <th className="py-4 px-5 text-sm font-bold text-slate-300">WebDiet</th>
                <th className="py-4 px-5 text-sm font-bold text-slate-300">Nutrium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-5 font-medium text-slate-200">{row.feature}</td>

                  {/* NutriPlan Pro Column */}
                  <td className="py-4 px-5 bg-emerald-500/10 border-x border-emerald-400/20 font-bold text-white">
                    {typeof row.nutriplan === 'boolean' ? (
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-[#071311]">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    ) : (
                      <span className="font-mono text-emerald-300">{row.nutriplan}</span>
                    )}
                  </td>

                  {/* Competitor Columns */}
                  {[row.dietbox, row.webdiet, row.nutrium].map((val, idx) => (
                    <td key={idx} className="py-4 px-5 text-slate-400">
                      {val === true ? (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-slate-300">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      ) : val === false ? (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-rose-500/15 text-rose-400">
                          <X className="w-3.5 h-3.5" />
                        </span>
                      ) : (
                        <span className="font-mono text-xs">{val}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-[11px] text-slate-400 mt-4">
          * Valores de referência pública consultados nos planos padrão de renovação mensal/anual praticados no Brasil. Preços de terceiros podem variar conforme promoções vigentes nos sites oficiais de cada marca.
        </p>
      </div>
    </section>
  );
};
