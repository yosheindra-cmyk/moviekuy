'use client';

import { useState } from 'react';

interface Season {
  id: number;
  name: string;
  season_number: number;
  episode_count: number;
}

interface VideoPlayerProps {
  tmdbId: string;
  title?: string;
  mediaType?: 'movie' | 'tv';
  seasons?: Season[];
}

export default function VideoPlayer({
  tmdbId,
  title = 'Stream',
  mediaType = 'movie',
  seasons = [],
}: VideoPlayerProps) {
  const validSeasons = seasons.filter((s) => s.season_number > 0 && s.episode_count > 0);
  const [server, setServer] = useState<'vidlink' | 'vidsrc' | 'embedsu'>('vidlink');
  const [season, setSeason] = useState<number>(validSeasons[0]?.season_number || 1);
  const [episode, setEpisode] = useState<number>(1);
  const [theaterMode, setTheaterMode] = useState<boolean>(false);

  const currentSeasonObj = validSeasons.find((s) => s.season_number === season);
  const totalEpisodes = currentSeasonObj?.episode_count || 12;

  const getEmbedUrl = () => {
    if (mediaType === 'tv') {
      if (server === 'vidlink') return `https://vidlink.pro/tv/${tmdbId}/${season}/${episode}`;
      if (server === 'vidsrc') return `https://vidsrc.xyz/embed/tv/${tmdbId}/${season}-${episode}`;
      return `https://embed.su/embed/tv/${tmdbId}/${season}/${episode}`;
    }

    if (server === 'vidlink') return `https://vidlink.pro/movie/${tmdbId}`;
    if (server === 'vidsrc') return `https://vidsrc.xyz/embed/movie/${tmdbId}`;
    return `https://embed.su/embed/movie/${tmdbId}`;
  };

  return (
    <div className={`space-y-3 ${theaterMode ? 'relative z-30' : ''}`}>
      {/* Bar Kontrol Server & Theater Mode */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900/60 border border-slate-800/80 p-2.5 rounded-xl">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-400 mr-1">
            SERVER:
          </span>
          {(
            [
              { id: 'vidlink', label: 'Server 1 (HD)' },
              { id: 'vidsrc', label: 'Server 2 (Fast)' },
              { id: 'embedsu', label: 'Server 3 (Backup)' },
            ] as const
          ).map((srv) => (
            <button
              key={srv.id}
              type="button"
              onClick={() => setServer(srv.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                server === srv.id
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {srv.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setTheaterMode((prev) => !prev)}
          className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold bg-slate-950 hover:bg-slate-800 text-amber-400 border border-slate-800 transition cursor-pointer"
        >
          {theaterMode ? 'Exit Theater' : 'Theater Mode'}
        </button>
      </div>

      {/* Area Player + Watermark Logo */}
      <div
        className={`relative w-full bg-black rounded-2xl overflow-hidden border border-slate-800/80 shadow-2xl ${
          theaterMode ? 'aspect-video max-h-[78vh]' : 'aspect-video'
        }`}
      >
        <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-slate-950/75 backdrop-blur-md px-3 py-1 rounded-full border border-slate-700/60 select-none">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
          <span className="text-[10px] font-mono font-black tracking-widest text-white">
            MOVIE<span className="text-sky-400">KUY</span>
          </span>
        </div>

        <iframe
          key={`${server}-${tmdbId}-${season}-${episode}`}
          src={getEmbedUrl()}
          title={title}
          className="w-full h-full border-0"
          allowFullScreen
          referrerPolicy="origin"
        />
      </div>

      {/* Pemilih Season & Episode untuk TV Series */}
      {mediaType === 'tv' && (
        <div className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-2xl space-y-3">
          {validSeasons.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-mono font-bold uppercase text-slate-400 mr-1">
                SEASON:
              </span>
              {validSeasons.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setSeason(s.season_number);
                    setEpisode(1);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                    season === s.season_number
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  S{s.season_number}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center gap-1.5 flex-wrap max-h-32 overflow-y-auto pr-1">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400 mr-1">
              EPISODE:
            </span>
            {Array.from({ length: totalEpisodes }, (_, idx) => idx + 1).map((ep) => (
              <button
                key={ep}
                type="button"
                onClick={() => setEpisode(ep)}
                className={`w-9 h-8 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                  episode === ep
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {ep}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
