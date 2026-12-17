import React from 'react';

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  src,
  alt,
  className = '',
  priority = false,
}) => {
  return (
    <div
      className={`relative rounded-[2.6rem] bg-[#0B1714] p-[10px] shadow-device-dark ring-1 ring-white/15 select-none ${className}`}
    >
      {/* Side hardware buttons */}
      <div className="hidden sm:block absolute -left-[3px] top-24 h-8 w-[3px] rounded-l bg-slate-700" />
      <div className="hidden sm:block absolute -left-[3px] top-36 h-11 w-[3px] rounded-l bg-slate-700" />
      <div className="hidden sm:block absolute -right-[3px] top-28 h-14 w-[3px] rounded-r bg-slate-700" />

      {/* Inner screen */}
      <div className="relative overflow-hidden rounded-[2.05rem] bg-white flex flex-col">
        {/* Realistic iOS/Android Status Bar holding the Dynamic Island cleanly above the app header */}
        <div className="relative z-10 flex items-center justify-between bg-white px-5 pt-2 pb-1.5 text-[9px] font-mono font-bold text-slate-800">
          <span>9:41</span>
          <div className="h-[16px] w-[66px] rounded-full bg-[#0B1714] flex items-center justify-end pr-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-950 ring-1 ring-emerald-500/40" />
          </div>
          <div className="flex items-center gap-1">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="inline-block h-2 w-4 rounded-[3px] border border-slate-700 p-[1px]">
              <span className="block h-full w-full rounded-[1px] bg-slate-800" />
            </span>
          </div>
        </div>

        <div className="relative aspect-[390/810] overflow-hidden bg-white">
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        </div>

        {/* Subtle glass glare */}
        <div className="pointer-events-none absolute inset-0 rounded-[2.05rem] ring-1 ring-inset ring-black/10 bg-gradient-to-tr from-transparent via-transparent to-white/10" />
      </div>
    </div>
  );
};

interface BrowserFrameProps {
  src: string;
  alt: string;
  url?: string;
  className?: string;
  priority?: boolean;
}

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  src,
  alt,
  url = 'pacientenutri.com.br',
  className = '',
  priority = false,
}) => {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-device ${className}`}
    >
      {/* Clean top browser chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 bg-[#F3F7F5] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/90" />
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1 text-[11px] font-mono text-slate-600 shadow-2xs">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span>{url}</span>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-[10px] font-mono font-semibold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-md">
          SYNC LIVE
        </div>
      </div>

      {/* Viewport image */}
      <div className="relative bg-slate-50 aspect-[16/10] overflow-hidden">
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      </div>
    </div>
  );
};
