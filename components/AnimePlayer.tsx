'use client';

import { useState } from 'react';

interface AnimePlayerProps {
  malId: string;
  title?: string;
  totalEpisodes?: number;
}

export default function AnimePlayer({
  malId,
  title = 'Anime Stream',
  totalEpisodes = 24,
}: AnimePlayerProps) {
  const [episode, setEpisode] = useState<number>(1);
  const [audioType, setAudioType] = useState<'sub' | 'dub'>('sub');
  const epCount = Math.min(Math.max(totalEpisodes || 12, 1), 120);

  const embedUrl = `https://vidsrc.xyz/embed/anime/mal/${malId}/${episode}/${audioType}`;

  return (
    <div className="space-y-3">
      {/* Bar Kontrol Sub/Dub & Episode Aktif */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900/60 border border-slate-800/80 p-2.5 rounded-xl">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-400 mr-1">
            AUDIO:
          </span>
          {(['sub', 'dub'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setAudioType(mode)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition cursor-pointer ${
                audioType === mode
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        <span className="text-xs font-mono font-bold text-orange-400">
          EPISODE {episode} / {epCount}
        </span>
      </div>

      {/* Area Player + Watermark */}
      <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden border border-slate-800/80 shadow-2xl">
        <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-slate-950/75 backdrop-blur-md px-3 py-1 rounded-full border border-slate-700/60 select-none">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
          <span className="text-[10px] font-mono font-black tracking-widest text-white">
            MOVIE<span className="text-orange-400">KUY</span>
          </span>
        </div>

        <iframe
          key={`${malId}-${episode}-${audioType}`}
          src={embedUrl}
          title={`${title} Episode ${episode}`}
          className="w-full h-full border-0"
          allowFullScreen
          referrerPolicy="origin"
        />
      </div>

      {/* Daftar Episode */}
      <div className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-2xl">
        <div className="flex items-center gap-1.5 flex-wrap max-h-32 overflow-y-auto pr-1">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-400 mr-1">
            EPISODES:
          </span>
          {Array.from({ length: epCount }, (_, idx) => idx + 1).map((ep) => (
            <button
              key={ep}
              type="button"
              onClick={() => setEpisode(ep)}
              className={`w-9 h-8 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                episode === ep
                  ? 'bg-orange-500 text-white'
                  : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {ep}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
