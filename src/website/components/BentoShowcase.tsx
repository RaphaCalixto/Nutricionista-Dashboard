import React from 'react';
import {
  Flame,
  FileText,
  Smartphone,
  Database,
  Pill,
  Camera,
  Calculator,
  Share2,
  Cloud,
} from 'lucide-react';
import { PhoneFrame } from './DeviceMockups';

export const BentoShowcase: React.FC = () => {
  return (
    <section id="recursos" className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="max-w-2xl mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3.5 py-1 text-xs font-mono font-semibold text-emerald-700 uppercase tracking-wider mb-4 shadow-2xs">
            Feito para a rotina clínica
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#0B1714] leading-[1.08]">
            Menos cliques na consulta, mais valor percebido pelo paciente
          </h2>
        </div>

        {/* Asymmetric Multi-Format Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* CARD 1: Wide Dark Obsidian Showcase Card (col-span-7) */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-[2rem] bg-[#071311] text-white p-6 sm:p-8 flex flex-col justify-between border border-emerald-900/60 shadow-device-dark">
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />

            <div className="relative z-10 flex flex-wrap items-start justify-between gap-4 mb-6">
              <div className="max-w-md">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/25 px-2.5 py-1 text-[11px] font-mono font-semibold text-emerald-300 mb-3">
                  <Flame className="w-3.5 h-3.5" />
                  TACO + Open Food Facts
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                  Cálculo nutricional em tempo real enquanto você monta
                </h3>
              </div>

              {/* Live macro pill strip */}
              <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px]">
                <div className="rounded-lg bg-white/8 border border-white/10 px-2.5 py-1.5">
                  <span className="text-slate-400 block text-[10px]">VET</span>
                  <span className="font-bold text-emerald-300">1.764 kcal</span>
                </div>
                <div className="rounded-lg bg-white/8 border border-white/10 px-2.5 py-1.5">
                  <span className="text-slate-400 block text-[10px]">PROT</span>
                  <span className="font-bold text-sky-300">143,6g</span>
                </div>
                <div className="rounded-lg bg-white/8 border border-white/10 px-2.5 py-1.5">
                  <span className="text-slate-400 block text-[10px]">CARBO</span>
                  <span className="font-bold text-emerald-200">170,4g</span>
                </div>
                <div className="rounded-lg bg-white/8 border border-white/10 px-2.5 py-1.5">
                  <span className="text-slate-400 block text-[10px]">GORD</span>
                  <span className="font-bold text-amber-300">58,1g</span>
                </div>
              </div>
            </div>

            {/* Embedded crisp screenshot crop */}
            <div className="relative z-10 overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-lg">
              <img
                src="/screenshots/desktop-diet.webp"
                alt="Montador de dietas com tabela TACO e barras de macros"
                loading="lazy"
                decoding="async"
                className="w-full h-[220px] sm:h-[260px] object-cover object-top"
              />
            </div>
          </div>

          {/* CARD 2: Tall Vertical Phone Card (col-span-5, row-span-2) */}
          <div className="lg:col-span-5 lg:row-span-2 relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-emerald-600 via-emerald-700 to-[#064E3B] text-white p-6 sm:p-8 flex flex-col justify-between shadow-device">
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/20 px-3 py-1 text-[11px] font-mono font-semibold text-emerald-50 mb-4">
                <Smartphone className="w-3.5 h-3.5" />
                Android • iOS • Web
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight mb-3">
                Seu consultório inteiro no bolso
              </h3>
              <p className="text-sm text-emerald-50/90 leading-relaxed mb-6">
                Consulte a agenda do dia, confirme retornos pelo WhatsApp e ajuste uma dieta entre atendimentos. Tudo sincroniza na hora com o computador.
              </p>
            </div>

            {/* Vertical Phone Frame popping from bottom */}
            <div className="relative z-10 flex justify-center -mb-14 sm:-mb-16 pt-2">
              <PhoneFrame
                src="/screenshots/mobile-schedule.webp"
                alt="Agenda de consultas no celular NutriPlan Pro"
                className="w-[225px] sm:w-[250px] transition-transform duration-500 hover:-translate-y-2"
              />
            </div>
          </div>

          {/* CARD 3: Editorial Mint Evolution Card (col-span-4) */}
          <div className="lg:col-span-4 rounded-[2rem] bg-[#E8F6EF] border border-emerald-200/80 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-800">
                  Antropometria visual
                </span>
                <span className="rounded-lg bg-emerald-600 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                  -9,2 kg
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-[#0B1714] leading-snug mb-2">
                Mostre a evolução corporal em gráficos claros
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
                Pollock 3, Pollock 7, Faulkner e Bioimpedância com curvas de peso, massa magra e % de gordura.
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-emerald-200 bg-white shadow-xs">
              <img
                src="/screenshots/desktop-anthropometry.webp"
                alt="Gráfico de evolução de peso e medidas antropométricas"
                loading="lazy"
                decoding="async"
                className="w-full h-40 object-cover object-bottom"
              />
            </div>
          </div>

          {/* CARD 4: Compact High-Contrast Action Card (col-span-3) */}
          <div className="lg:col-span-3 rounded-[2rem] bg-white border border-slate-200/90 p-6 flex flex-col justify-between shadow-card-lifted">
            <div>
              <div className="h-11 w-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mb-4 shadow-md shadow-emerald-600/25">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-extrabold text-[#0B1714] leading-snug mb-2">
                PDF com sua marca + WhatsApp
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Exporte dietas, anamnese, antropometria e prescrição de suplementos com sua assinatura e envie no WhatsApp do paciente.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
              <span>Pronto para enviar</span>
              <Share2 className="w-4 h-4" />
            </div>
          </div>

          {/* CARD 5: Full-Width Horizontal Capabilities Strip (col-span-12) */}
          <div className="lg:col-span-12 rounded-[1.75rem] bg-white border border-slate-200/90 p-5 sm:p-6 shadow-xs">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {[
                {
                  icon: <Calculator className="w-4 h-4 text-emerald-600" />,
                  title: 'Calculadora GET/TMB',
                  sub: 'Mifflin, Harris, Cunningham e Schofield',
                },
                {
                  icon: <Camera className="w-4 h-4 text-emerald-600" />,
                  title: 'Fotos Antes & Depois',
                  sub: 'Compressão WebP automática',
                },
                {
                  icon: <Pill className="w-4 h-4 text-emerald-600" />,
                  title: 'Suplementação',
                  sub: 'Dosagem, horário e PDF pronto',
                },
                {
                  icon: <Database className="w-4 h-4 text-emerald-600" />,
                  title: 'Alimentos Próprios',
                  sub: 'Cadastre receitas e manipulados',
                },
                {
                  icon: <Cloud className="w-4 h-4 text-emerald-600" />,
                  title: 'Nuvem em Tempo Real',
                  sub: 'Mesmo banco Web, Android e iOS',
                },
              ].map((cap) => (
                <div
                  key={cap.title}
                  className="flex items-start gap-3 rounded-xl bg-[#F5F9F7] border border-slate-200/60 p-3.5"
                >
                  <div className="mt-0.5 shrink-0 h-8 w-8 rounded-lg bg-white border border-emerald-100 flex items-center justify-center shadow-2xs">
                    {cap.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#0B1714] leading-tight">{cap.title}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{cap.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
