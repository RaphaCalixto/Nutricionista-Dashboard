import React, { useState } from 'react';
import {
  UtensilsCrossed,
  LayoutDashboard,
  ClipboardList,
  Activity,
  Camera,
  Pill,
  Users,
  Calendar,
  Smartphone,
  Monitor,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { TOUR_SCREENS, APP_URL } from '../data';
import { BrowserFrame, PhoneFrame } from './DeviceMockups';

const TAB_ICONS: Record<string, React.ReactNode> = {
  diet: <UtensilsCrossed className="w-4 h-4" />,
  dashboard: <LayoutDashboard className="w-4 h-4" />,
  anamnesis: <ClipboardList className="w-4 h-4" />,
  anthropometry: <Activity className="w-4 h-4" />,
  before_after: <Camera className="w-4 h-4" />,
  supplements: <Pill className="w-4 h-4" />,
  patients: <Users className="w-4 h-4" />,
  schedule: <Calendar className="w-4 h-4" />,
};

export const InteractiveTour: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(TOUR_SCREENS[0].id);
  const [deviceView, setDeviceView] = useState<'both' | 'desktop' | 'mobile'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile' : 'both'
  );

  const active = TOUR_SCREENS.find((s) => s.id === activeId) || TOUR_SCREENS[0];

  return (
    <section id="telas" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Top bar: Title + Device switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100/90 border border-emerald-200 px-3.5 py-1 text-xs font-mono font-semibold text-emerald-800 uppercase tracking-wider mb-4">
              Tour interativo real
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#0B1714] leading-[1.08]">
              Veja o sistema por dentro antes de criar sua conta
            </h2>
          </div>

          {/* Interactive device toggle */}
          <div className="inline-flex items-center self-start lg:self-auto rounded-2xl bg-white p-1.5 border border-slate-200 shadow-xs">
            <button
              type="button"
              onClick={() => setDeviceView('both')}
              className={`hidden md:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                deviceView === 'both'
                  ? 'bg-[#0B1714] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop + Celular</span>
            </button>
            <button
              type="button"
              onClick={() => setDeviceView('mobile')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                deviceView === 'mobile'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>No Celular</span>
            </button>
            <button
              type="button"
              onClick={() => setDeviceView('desktop')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                deviceView === 'desktop'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>No Computador</span>
            </button>
          </div>
        </div>

        {/* Module selector pills */}
        <div className="flex items-center gap-2 overflow-x-auto md:flex-wrap pb-3 mb-7 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {TOUR_SCREENS.map((screen) => {
            const isActive = screen.id === active.id;
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => setActiveId(screen.id)}
                className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40'
                }`}
              >
                {TAB_ICONS[screen.id]}
                <span>{screen.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive showcase stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[2rem] bg-white border border-slate-200/90 p-5 sm:p-8 lg:p-10 shadow-card-lifted">
          {/* Copy column */}
          <div className="lg:col-span-4 space-y-5 animate-fade-up" key={`copy-${active.id}`}>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 text-[11px] font-mono font-bold text-emerald-800">
              {active.badge}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B1714] tracking-tight leading-tight">
              {active.title}
            </h3>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              {active.summary}
            </p>

            <ul className="space-y-2.5 pt-1">
              {active.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-800 font-medium">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <a
                href={APP_URL}
                data-cta={`tour-${active.id}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B1714] px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
              >
                <span>Testar essa tela grátis</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Visual Mockup stage */}
          <div
            className="lg:col-span-8 relative flex items-center justify-center min-h-[340px] sm:min-h-[450px]"
            key={`visual-${active.id}-${deviceView}`}
          >
            {/* Subtle radial emerald backdrop */}
            <div className="pointer-events-none absolute inset-4 rounded-3xl bg-gradient-to-br from-emerald-50 via-teal-50/40 to-slate-100/80 border border-emerald-100/70" />

            {deviceView === 'mobile' && (
              <div className="relative z-10 py-6 animate-fade-up">
                <PhoneFrame
                  src={active.mobileImg}
                  alt={active.altMobile}
                  className="w-[245px] sm:w-[270px]"
                />
              </div>
            )}

            {deviceView === 'desktop' && (
              <div className="relative z-10 w-full p-3 sm:p-6 animate-fade-up">
                <BrowserFrame src={active.desktopImg} alt={active.altDesktop} />
              </div>
            )}

            {deviceView === 'both' && (
              <div className="relative z-10 w-full p-2 sm:p-5 flex items-center justify-center animate-fade-up">
                {/* Desktop screen */}
                <div className="w-full md:w-[86%] md:-ml-12">
                  <BrowserFrame src={active.desktopImg} alt={active.altDesktop} />
                </div>

                {/* Overlapping Phone mockup */}
                <div className="hidden md:block absolute right-2 lg:right-4 -bottom-3 w-[195px] xl:w-[218px] transition-transform duration-500 hover:-translate-y-1.5">
                  <PhoneFrame src={active.mobileImg} alt={active.altMobile} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
