'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const ADSTERRA_KEY = '4697ca18c4c3f96d3c9ec662aed8af80';
const ADSTERRA_SRC = `https://bancadeltempoidea.org/22/${ADSTERRA_KEY}`;

declare global {
  interface Window {
    atOptions?: {
      key: string;
      format: string;
      height: number;
      width: number;
      params: Record<string, unknown>;
    };
  }
}

export default function AdBanner() {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = '';

    window.atOptions = {
      key: ADSTERRA_KEY,
      format: 'iframe',
      height: 60,
      width: 468,
      params: {},
    };

    const script = document.createElement('script');
    script.src = ADSTERRA_SRC;
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    container.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [pathname]);

  return (
    <div className="my-5 flex flex-col items-center justify-center">
      <span className="text-[9px] font-mono uppercase tracking-widest text-slate-600 mb-1.5 select-none">
        Advertisement
      </span>
      <div className="w-full max-w-[468px] min-h-[60px] rounded-xl bg-slate-950/60 border border-slate-800/70 flex items-center justify-center overflow-hidden">
        <div ref={containerRef} className="w-[468px] max-w-full h-[60px] flex items-center justify-center" />
      </div>
    </div>
  );
}
