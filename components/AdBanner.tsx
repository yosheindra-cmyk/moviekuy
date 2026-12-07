'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

interface AdBannerProps {
  bannerId?: string;
}

export default function AdBanner({ bannerId = '412898' }: AdBannerProps) {
  const pathname = usePathname();
  const [slotKey, setSlotKey] = useState(0);

  useEffect(() => {
    setSlotKey((k) => k + 1);
    const timer = setTimeout(() => {
      const win = window as unknown as {
        a3klsam?: { init?: (id: number) => void };
      };
      if (win.a3klsam && typeof win.a3klsam.init === 'function') {
        try {
          win.a3klsam.init(110789);
        } catch {
          // Abaikan jika sudah aktif
        }
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="my-5 flex flex-col items-center justify-center">
      <span className="text-[9px] font-mono uppercase tracking-widest text-slate-600 mb-1.5 select-none">
        Advertisement
      </span>
      <div
        key={`${bannerId}-${pathname}-${slotKey}`}
        data-banner-id={bannerId}
        className="w-full min-h-[90px] max-w-[728px] rounded-xl bg-slate-950/60 border border-slate-800/70 flex items-center justify-center overflow-hidden"
      />
    </div>
  );
}
