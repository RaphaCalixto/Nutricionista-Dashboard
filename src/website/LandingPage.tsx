import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Monitor,
  Smartphone,
  ShieldCheck,
  RefreshCw,
  UtensilsCrossed,
  PlayCircle,
  CheckCircle2,
  Menu,
  X,
} from 'lucide-react';
import { APP_URL } from './data';
import { BrowserFrame, PhoneFrame } from './components/DeviceMockups';
import { InteractiveTour } from './components/InteractiveTour';
import { BentoShowcase } from './components/BentoShowcase';
import { SavingsComparison } from './components/SavingsComparison';
import { PricingAndFaq } from './components/PricingAndFaq';

export const LandingPage: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showMobileStickyCta, setShowMobileStickyCta] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setShowMobileStickyCta(y > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#F5F9F7] text-[#0B1714] overflow-x-clip">
      {/* Subtle tactile film grain overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.025] bg-noise" />

      {/* STICKY HEADER */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-lg border-b border-slate-200/80 shadow-xs py-2.5'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 group">
            <img
              src="/pwa-192x192.png"
              alt="NutriPlan Pro"
              className="h-9 w-9 rounded-xl shadow-xs transition-transform group-hover:scale-105"
            />
            <div className="leading-none">
              <span className="font-display font-extrabold text-base tracking-tight text-[#0B1714] block">
                NutriPlan Pro
              </span>
              <span className="text-[10px] font-mono font-semibold text-emerald-700">
                WEB • ANDROID • iOS
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a href="#telas" className="hover:text-emerald-700 transition-colors">Telas</a>
            <a href="#recursos" className="hover:text-emerald-700 transition-colors">Recursos</a>
            <a href="#comparativo" className="hover:text-emerald-700 transition-colors">Comparativo</a>
            <a href="#planos" className="hover:text-emerald-700 transition-colors">Planos</a>
            <a href="#duvidas" className="hover:text-emerald-700 transition-colors">Dúvidas</a>
          </nav>

          {/* Header Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={APP_URL}
              data-cta="header-login"
              className="px-4 py-2 text-sm font-bold text-slate-700 hover:text-emerald-700 transition-colors"
            >
              Entrar
            </a>
            <a
              href={APP_URL}
              data-cta="header-trial"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-4 py-2.5 shadow-md shadow-emerald-600/25 transition-all active:scale-[0.98]"
            >
              <span>Testar 14 dias grátis</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label="Abrir menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="sm:hidden p-2 rounded-xl bg-white border border-slate-200 text-slate-700"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden mx-4 mt-2 rounded-2xl bg-white border border-slate-200 p-4 shadow-xl space-y-3">
            <div className="flex flex-col space-y-2 text-sm font-bold text-slate-700">
              <a href="#telas" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Telas do sistema</a>
              <a href="#recursos" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Recursos</a>
              <a href="#comparativo" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Comparativo</a>
              <a href="#planos" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Planos</a>
              <a href="#duvidas" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Dúvidas</a>
            </div>
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <a
                href={APP_URL}
                className="w-full text-center rounded-xl bg-emerald-600 text-white font-bold text-sm py-3"
              >
                Testar 14 dias grátis
              </a>
              <a
                href={APP_URL}
                className="w-full text-center rounded-xl border border-slate-200 text-slate-700 font-bold text-sm py-2.5"
              >
                Já tenho conta (Entrar)
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION — ABOVE THE FOLD */}
      <main>
        <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Clinical subtle dot pattern + radial tint */}
          <div className="pointer-events-none absolute inset-0 bg-clinical-grid opacity-55 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_80%)]" />
          <div className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-emerald-400/18 blur-[100px]" />

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* LEFT: High-Conversion Copy */}
              <div className="lg:col-span-6 space-y-6 animate-fade-up">
                {/* Multi-platform badge */}
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white border border-emerald-200/90 px-3.5 py-1.5 shadow-2xs">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-emerald-800">
                    Web, Android e iOS no mesmo banco
                  </span>
                  <span className="hidden sm:inline text-slate-300">|</span>
                  <span className="font-mono text-[11px] font-bold text-slate-600">
                    a partir de R$ 19,90/mês
                  </span>
                </div>

                {/* H1 */}
                <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-[-0.03em] text-[#0B1714] leading-[1.04]">
                  Monte dietas em minutos e gerencie seu consultório por{' '}
                  <span className="text-emerald-600">R$ 19,90/mês</span>.
                </h1>

                {/* Concise, visual-first subhead */}
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Tabela TACO + busca online, prontuário completo, gráficos de antropometria, agenda e PDF no WhatsApp, sincronizados no <strong>celular</strong> e no <strong>computador</strong>.
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <a
                    href={APP_URL}
                    data-cta="hero-primary-trial"
                    className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base px-7 py-4 shadow-xl shadow-emerald-600/25 transition-all hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <span>Começar 14 dias grátis</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>

                  <a
                    href="#telas"
                    data-cta="hero-secondary-tour"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white hover:bg-emerald-50/70 border border-slate-200 hover:border-emerald-300 text-[#0B1714] font-bold text-sm px-6 py-4 shadow-2xs transition-all"
                  >
                    <PlayCircle className="w-4 h-4 text-emerald-600" />
                    <span>Ver telas por dentro</span>
                  </a>
                </div>

                {/* Friction-removal microcopy */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Sem cartão de crédito
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Preço fixo sem salto no 4º mês
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Pacientes ilimitados no Pro
                  </span>
                </div>
              </div>

              {/* RIGHT: Layered Dual-Device Showcase (Desktop + Floating Phone Mockup) */}
              <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
                {/* Desktop Browser in background */}
                <div className="w-full max-w-[620px] lg:mr-8">
                  <BrowserFrame
                    src="/screenshots/desktop-dashboard.webp"
                    alt="Painel clínico NutriPlan Pro no computador com 18 pacientes e 5 consultas no dia"
                    priority
                  />
                </div>

                {/* Floating Real Smartphone Mockup overlapping right */}
                <div className="hidden sm:block absolute -right-2 xl:-right-6 -bottom-10 w-[195px] lg:w-[210px] xl:w-[228px] animate-float-slow z-20">
                  <PhoneFrame
                    src="/screenshots/mobile-dashboard.webp"
                    alt="Aplicativo mobile NutriPlan Pro no celular mostrando atendimentos e resumo"
                    priority
                  />
                </div>

                {/* Floating real-time sync badge */}
                <div className="hidden sm:flex absolute -left-3 -bottom-5 z-20 items-center gap-2.5 rounded-2xl bg-[#071311] text-white px-4 py-2.5 shadow-device-dark border border-emerald-400/30">
                  <div className="h-8 w-8 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                    <RefreshCw className="w-4 h-4" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-[11px] font-mono font-bold text-emerald-300">MESMO BANCO</p>
                    <p className="text-xs font-bold text-white">Celular ↔ Computador</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile-only Hero Phone Preview Card (so mobile visitors also see the phone mockup immediately!) */}
            <div className="sm:hidden mt-10 flex flex-col items-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#071311] text-emerald-300 px-3.5 py-1 text-[11px] font-mono font-bold mb-4">
                <Smartphone className="w-3.5 h-3.5" />
                <span>APP NATIVO NO CELULAR + WEB NO PC</span>
              </div>
              <PhoneFrame
                src="/screenshots/mobile-dashboard.webp"
                alt="Tela do celular do NutriPlan Pro"
                className="w-[250px]"
                priority
              />
            </div>

            {/* QUICK SCANNABLE PROOF BAR */}
            <div className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {[
                {
                  metric: 'R$ 19,90',
                  label: 'por mês no plano anual',
                  sub: 'Até 78% menor que concorrentes',
                },
                {
                  metric: '14 dias',
                  label: 'de teste gratuito real',
                  sub: 'Sem pedir cartão de crédito',
                },
                {
                  metric: '3 telas',
                  label: 'Web, Android e iOS',
                  sub: 'Sincronizados no mesmo banco',
                },
                {
                  metric: 'TACO + API',
                  label: 'cálculo nutricional ao vivo',
                  sub: 'Macros, fibras e substitutos',
                },
              ].map((stat) => (
                <div
                  key={stat.metric}
                  className="rounded-2xl bg-white border border-slate-200/90 px-4 sm:px-5 py-4 shadow-2xs"
                >
                  <p className="font-display font-extrabold text-2xl sm:text-3xl text-emerald-700 leading-none">
                    {stat.metric}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#0B1714] mt-1.5">
                    {stat.label}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE PRODUCT TOUR (Desktop + Mobile Switcher) */}
        <InteractiveTour />

        {/* ASYMMETRIC MULTI-FORMAT BENTO SHOWCASE */}
        <BentoShowcase />

        {/* SAVINGS CALCULATOR + HONEST COMPETITOR COMPARISON */}
        <SavingsComparison />

        {/* MULTI-PLATFORM WORKFLOW STRIP (Phone + Desktop Harmony) */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#EAF4EF] border-y border-emerald-200/70">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-800">
                  1 conta, todos os dispositivos
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0B1714] mt-1.5">
                  Comece no celular, termine no computador
                </h2>
              </div>
              <p className="text-sm text-slate-700 max-w-md">
                Atendimento presencial, online ou em trânsito: sua agenda, prontuários e dietas ficam sempre atualizados em qualquer tela.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  step: '01',
                  icon: <Smartphone className="w-5 h-5 text-emerald-700" />,
                  title: 'Cadastre pelo celular',
                  desc: 'Confirme horários pelo WhatsApp e registre fotos de evolução direto da câmera do smartphone.',
                },
                {
                  step: '02',
                  icon: <Monitor className="w-5 h-5 text-emerald-700" />,
                  title: 'Prescreva no computador',
                  desc: 'Use a tela grande do notebook para montar cardápios detalhados com TACO e gráficos de antropometria.',
                },
                {
                  step: '03',
                  icon: <UtensilsCrossed className="w-5 h-5 text-emerald-700" />,
                  title: 'Entregue em PDF no WhatsApp',
                  desc: 'Gere o documento pronto com sua logo e assinatura digital e envie para o paciente na hora.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-[1.75rem] bg-white border border-emerald-200/80 p-6 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-11 w-11 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center">
                        {item.icon}
                      </div>
                      <span className="font-mono text-xs font-bold text-emerald-700/70">
                        PASSO {item.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0B1714] mb-1.5">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING + FAQ + FINAL CTA + FOOTER */}
        <PricingAndFaq />
      </main>

      {/* STICKY MOBILE CONVERSION BAR (Paid traffic mobile booster) */}
      <div
        className={`md:hidden fixed bottom-0 inset-x-0 z-40 transition-all duration-300 ${
          showMobileStickyCta
            ? 'translate-y-0 opacity-100'
            : 'translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-[#071311]/95 backdrop-blur-md border-t border-emerald-500/30 px-4 pt-3 safe-bottom-bar flex items-center justify-between gap-3 shadow-2xl">
          <div className="leading-tight">
            <p className="text-[11px] font-mono font-bold text-emerald-300">14 DIAS GRÁTIS</p>
            <p className="text-xs font-bold text-white">Depois R$ 19,90/mês no anual</p>
          </div>
          <a
            href={APP_URL}
            data-cta="sticky-mobile-trial"
            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 active:bg-emerald-400 text-[#071311] font-extrabold text-xs px-4 py-3 shadow-md"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Testar agora</span>
          </a>
        </div>
      </div>
    </div>
  );
};
