'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

interface AdBannerProps {
  bannerId?: string;
}

export default function AdBanner({ bannerId = '412898' }: AdBannerProps) {
  const pathname = usePathname();
  const [mountKey, setMountKey] = useState(0);

  useEffect(() => {
    setMountKey((prev) => prev + 1);
  }, [pathname]);

  return (
    <div className="my-5 flex flex-col items-center justify-center">
      <span className="text-[9px] font-mono uppercase tracking-widest text-slate-600 mb-1.5 select-none">
        Advertisement
      </span>
      <div
        key={`${bannerId}-${mountKey}`}
        data-banner-id={bannerId}
        className="w-full min-h-[60px] max-w-[728px] rounded-xl bg-slate-950/60 border border-slate-800/70 flex items-center justify-center overflow-hidden"
      />
    </div>
  );
}
