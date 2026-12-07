'use client';

interface AdBannerProps {
  slotId?: string;
}

export default function AdBanner({ slotId = 'moviekuy-ad-zone' }: AdBannerProps) {
  return (
    <div id={slotId} className="my-5 flex flex-col items-center justify-center">
      <span className="text-[9px] font-mono uppercase tracking-widest text-slate-600 mb-1.5 select-none">
        Sponsored
      </span>
      <div className="w-full min-h-[16px] max-w-[728px] rounded-xl bg-slate-950/50 border border-slate-800/60 flex items-center justify-center overflow-hidden" />
    </div>
  );
}
