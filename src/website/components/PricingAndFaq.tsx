import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Crown,
  Mail,
} from 'lucide-react';
import {
  APP_URL,
  CHECKOUT_ANNUAL_URL,
  CHECKOUT_MONTHLY_URL,
  FAQ_ITEMS,
  SUPPORT_EMAIL,
} from '../data';

const PRO_INCLUDED = [
  'Pacientes e prontuários 100% ilimitados',
  'Montador de dietas com tabela TACO + Open Food Facts',
  'Avaliação antropométrica (Pollock 3/7, Faulkner e Bioimpedância) com gráficos',
  'Calculadora energética (Mifflin, Harris-Benedict, Cunningham e Schofield)',
  'Fotos de evolução Antes & Depois ilimitadas',
  'Prescrição de suplementação e manipulados',
  'Exportação em PDF com sua logo/assinatura + envio no WhatsApp',
  'Acesso sincronizado no Computador (Web), Android e iOS',
];

export const PricingAndFaq: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* PRICING SECTION */}
      <section id="planos" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 border border-emerald-200 px-3.5 py-1 text-xs font-mono font-bold text-emerald-800 uppercase tracking-wider mb-4">
              Preço justo e fixo
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#0B1714] leading-[1.08] mb-3">
              Comece grátis por 14 dias. Assine só quando amar.
            </h2>
            <p className="text-slate-600 text-base">
              Todos os recursos clínicos liberados no Plano Pro, sem módulos cobrados à parte e sem surpresa na renovação.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Monthly Plan */}
            <div className="rounded-[2rem] bg-white border border-slate-200 p-7 sm:p-8 flex flex-col justify-between shadow-card-lifted">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-extrabold text-slate-800">Plano Pro Mensal</span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-mono font-semibold text-slate-600">
                    FLEXÍVEL
                  </span>
                </div>

                <div className="flex items-baseline gap-1.5 mb-2">
                  <span className="text-4xl sm:text-5xl font-display font-extrabold text-[#0B1714]">
                    R$ 29,90
                  </span>
                  <span className="text-sm font-semibold text-slate-500">/mês</span>
                </div>
                <p className="text-xs text-slate-500 mb-6">
                  Cobrado mensalmente no Pix ou cartão • Cancele quando quiser
                </p>

                <ul className="space-y-3 mb-8">
                  {PRO_INCLUDED.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 stroke-[2.75]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <a
                  href={APP_URL}
                  data-cta="pricing-monthly-trial"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1714] hover:bg-slate-800 text-white font-bold text-sm px-5 py-3.5 transition-colors"
                >
                  <span>Testar 14 dias grátis</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={CHECKOUT_MONTHLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="pricing-monthly-direct"
                  className="w-full inline-flex items-center justify-center rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40 text-slate-700 font-semibold text-xs px-4 py-2.5 transition-colors"
                >
                  Ou assinar direto o Mensal
                </a>
              </div>
            </div>

            {/* Annual Plan — Highlighted */}
            <div className="relative rounded-[2rem] bg-[#071311] text-white border-2 border-emerald-500 p-7 sm:p-8 flex flex-col justify-between shadow-device-dark">
              <div className="absolute -top-3.5 right-6 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 px-3.5 py-1 text-[11px] font-mono font-extrabold text-[#071311] shadow-md">
                <Crown className="w-3.5 h-3.5" />
                MAIS ESCOLHIDO • 33% OFF
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-extrabold text-emerald-300">Plano Pro Anual</span>
                  <span className="rounded-lg bg-amber-400/15 border border-amber-300/30 px-2.5 py-1 text-[11px] font-mono font-bold text-amber-300">
                    ECONOMIZE R$ 120/ANO
                  </span>
                </div>

                <div className="flex items-baseline gap-1.5 mb-2">
                  <span className="text-4xl sm:text-5xl font-display font-extrabold text-white">
                    R$ 19,90
                  </span>
                  <span className="text-sm font-semibold text-emerald-200/80">/mês</span>
                </div>
                <p className="text-xs text-slate-300 mb-6">
                  R$ 238,80/ano em até 12x no cartão ou Pix • Preço garantido o ano todo
                </p>

                <ul className="space-y-3 mb-8">
                  {PRO_INCLUDED.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[#071311]">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <a
                  href={APP_URL}
                  data-cta="pricing-annual-trial"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#071311] font-extrabold text-sm px-5 py-3.5 transition-all shadow-lg shadow-emerald-500/25"
                >
                  <span>Começar 14 dias grátis agora</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={CHECKOUT_ANNUAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="pricing-annual-direct"
                  className="w-full inline-flex items-center justify-center rounded-xl border border-white/15 hover:border-emerald-400/50 hover:bg-white/5 text-emerald-200 font-semibold text-xs px-4 py-2.5 transition-colors"
                >
                  Ou assinar direto o Anual (12x R$ 19,90)
                </a>
              </div>
            </div>
          </div>

          {/* Guarantee / Risk Reversal Bar */}
          <div className="mt-8 rounded-2xl bg-white border border-slate-200/90 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#0B1714]">
                  Teste 14 dias grátis sem cartão de crédito
                </p>
                <p className="text-xs text-slate-600">
                  Crie sua conta em 1 minuto, cadastre até 5 pacientes no teste e decida com calma.
                </p>
              </div>
            </div>
            <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg shrink-0">
              ZERO FIDELIDADE
            </span>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="duvidas" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-200/80">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700">
              Dúvidas frequentes
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1714] mt-2">
              Respostas diretas antes de começar
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-colors ${
                    isOpen ? 'border-emerald-300 bg-[#F5F9F7]' : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#0B1714]">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-emerald-700 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-[#071311] via-[#0A2921] to-[#059669] p-8 sm:p-14 text-center text-white shadow-device-dark">
          <div className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-teal-300/20 blur-3xl" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-mono font-semibold text-emerald-200 mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              Pronto em menos de 1 minuto
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.08] mb-4">
              Organize seu consultório hoje mesmo no celular e no computador
            </h2>
            <p className="text-emerald-50/85 text-base sm:text-lg mb-8">
              Teste o NutriPlan Pro por 14 dias grátis sem cadastrar cartão e sinta a diferença na sua próxima consulta.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={APP_URL}
                data-cta="final-cta-trial"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-white hover:bg-emerald-50 text-[#071311] font-extrabold text-base px-8 py-4 transition-all shadow-xl"
              >
                <span>Criar conta grátis (14 dias)</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
            <p className="text-xs text-emerald-100/75 mt-4 font-mono">
              Web • Android • iOS • R$ 19,90/mês no plano anual
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200/90 bg-white pt-12 pb-28 md:pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src="/pwa-192x192.png"
              alt="Logo NutriPlan Pro"
              className="h-9 w-9 rounded-xl shadow-xs"
            />
            <div>
              <p className="font-display font-extrabold text-sm text-[#0B1714]">NutriPlan Pro</p>
              <p className="text-xs text-slate-500">Gestão clínica para nutricionistas</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold text-slate-600">
            <a href="#telas" className="hover:text-emerald-700 transition-colors">Telas do sistema</a>
            <a href="#recursos" className="hover:text-emerald-700 transition-colors">Recursos</a>
            <a href="#comparativo" className="hover:text-emerald-700 transition-colors">Comparativo</a>
            <a href="#planos" className="hover:text-emerald-700 transition-colors">Planos</a>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="inline-flex items-center gap-1.5 text-emerald-700 hover:underline"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{SUPPORT_EMAIL}</span>
            </a>
          </div>

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} NutriPlan Pro • pacientenutri.com.br
          </p>
        </div>
      </footer>
    </>
  );
};
