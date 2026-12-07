'use client';

export default function AdBanner() {
  return (
    <div className="w-full my-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-3xl bg-slate-900/40 border border-slate-800/80 rounded-xl p-2.5 flex flex-col items-center justify-center min-h-[90px] relative overflow-hidden">
        <span className="text-[9px] font-mono uppercase tracking-widest text-slate-600 mb-1 select-none">
          Advertisement
        </span>
        {/* Slot Banner Adsterra (Tempel kode invoke/atOptions native/banner kamu di sini) */}
        <div id="adsterra-banner-slot" className="w-full flex items-center justify-center text-xs font-mono text-slate-700">
          MOVIEKUY PARTNER SPACE
        </div>
      </div>
    </div>
  );
}
