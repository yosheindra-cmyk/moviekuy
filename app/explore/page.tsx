import { getMedia, MediaItem } from '@/lib/tmdb';
import Link from 'next/link';
import AdBanner from '@/components/AdBanner';

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{
    type?: string;
    genre?: string;
    year?: string;
    country?: string;
    q?: string;
    page?: string;
  }>;
}) {
  const sp = await searchParams;
  const type: 'movie' | 'tv' = sp.type === 'tv' ? 'tv' : 'movie';
  const genre = sp.genre || '';
  const year = sp.year || '';
  const country = sp.country || '';
  const q = sp.q || '';
  const page = parseInt(sp.page || '1', 10);

  const results = await getMedia({
    type,
    genre,
    year,
    country,
    query: q,
    page,
  });

  const genres = [
    { id: '', name: 'Semua Genre' },
    { id: '28', name: 'Action' },
    { id: '12', name: 'Adventure' },
    { id: '16', name: 'Animation' },
    { id: '35', name: 'Comedy' },
    { id: '80', name: 'Crime' },
    { id: '18', name: 'Drama' },
    { id: '14', name: 'Fantasy' },
    { id: '27', name: 'Horror' },
    { id: '10749', name: 'Romance' },
    { id: '878', name: 'Sci-Fi' },
    { id: '53', name: 'Thriller' },
  ];

  const years = ['', '2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019'];

  return (
    <div className="min-h-screen bg-[#070b14] text-white p-4 sm:p-6 md:p-8 max-w-7xl mx-auto pb-24">
      {/* HEADER 3-KOLOM DENGAN LOGO TENGAH & TOMBOL KEMBALI */}
      <div className="border-b border-slate-800/80 pb-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 relative">
        <div className="text-center md:text-left w-full md:w-1/3">
          <h1 className="text-2xl sm:text-3xl font-black tracking-wide font-mono">
            🔍 ADVANCED EXPLORE
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Filter ribuan database film dan serial TV.
          </p>
        </div>

        <div className="flex justify-center w-full md:w-1/3 shrink-0 order-first md:order-none">
          <Link href="/" className="group flex items-center gap-2 bg-slate-950/80 border border-slate-800/80 hover:border-sky-500/50 px-4 py-2 rounded-2xl shadow-[0_0_20px_rgba(56,189,248,0.1)] transition-all duration-300">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse shadow-[0_0_8px_#38bdf8]"></span>
            <span className="text-base font-black tracking-widest text-white font-mono select-none">
              MOVIE<span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-500 to-amber-400">KUY</span>
            </span>
            <span className="text-[9px] font-mono font-bold text-sky-400/80 bg-sky-950/60 border border-sky-800/60 px-1.5 py-0.5 rounded uppercase ml-1">
              EXPLORE
            </span>
          </Link>
        </div>

        <div className="flex justify-center md:justify-end w-full md:w-1/3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900/80 hover:bg-slate-800 text-xs font-mono font-bold text-slate-300 hover:text-white rounded-xl border border-slate-800 hover:border-slate-700 transition shadow-sm shrink-0 group"
          >
            <span className="group-hover:-translate-x-1 transition-transform duration-200">←</span> Kembali ke Beranda
          </Link>
        </div>
      </div>

      {/* FORM FILTER LENGKAP */}
      <form method="GET" action="/explore" className="bg-slate-900/40 border border-slate-800/80 p-4 sm:p-6 rounded-2xl mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <select name="type" defaultValue={type} className="bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-200 outline-none focus:border-sky-500">
          <option value="movie">🎬 Movies</option>
          <option value="tv">📺 TV Series</option>
        </select>

        <select name="genre" defaultValue={genre} className="bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-200 outline-none focus:border-sky-500">
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>

        <select name="year" defaultValue={year} className="bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-200 outline-none focus:border-sky-500">
          {years.map((y) => (
            <option key={y || 'all'} value={y}>
              {y === '' ? '📅 Semua Tahun' : y}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="Kata kunci judul..."
          className="bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-200 placeholder-slate-600 outline-none focus:border-sky-500"
        />

        <button type="submit" className="bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-mono font-bold text-xs py-2.5 px-4 rounded-xl shadow-md transition cursor-pointer">
          TERAPKAN FILTER
        </button>
      </form>

      <AdBanner />

      {/* HASIL EXPLORE */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2.5 sm:gap-4 mt-6">
        {results.map((item: MediaItem) => {
          const title = item.title || item.name || 'Untitled';
          const poster = item.poster_path
            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
            : 'https://via.placeholder.com/500x750?text=No+Poster';
          const slugTitle = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
          const releaseYear = (item.release_date || item.first_air_date || 'N/A').split('-')[0];

          return (
            <Link
              key={item.id}
              href={`/${type}/${item.id}-${slugTitle}`}
              className="group bg-slate-900/20 border border-slate-800/80 rounded-xl overflow-hidden hover:border-sky-500/50 transition-all duration-300 flex flex-col relative"
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-950">
                <img src={poster} alt={title} loading="lazy" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-1.5 right-1.5 bg-black/80 backdrop-blur-md px-1.5 py-0.5 rounded text-[9px] font-mono font-bold text-amber-400 border border-slate-800">
                  ★ {item.vote_average?.toFixed(1)}
                </div>
              </div>
              <div className="p-2 sm:p-2.5 flex-1 flex flex-col justify-between gap-0.5">
                <h3 className="text-[11px] sm:text-xs font-bold text-slate-200 group-hover:text-sky-400 truncate transition">
                  {title}
                </h3>
                <span className="text-[9px] font-mono font-semibold text-slate-500 block">
                  {releaseYear}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
