import { getMedia, MediaItem } from '@/lib/tmdb';
import Link from 'next/link';
import AdBanner from '@/components/AdBanner';

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{
    type?: string;
    page?: string;
    q?: string;
    country?: string;
    sort?: string;
    year?: string;
    genre?: string;
    lang?: string;
  }>;
}) {
  const sp = await searchParams;

  const type: 'movie' | 'tv' = sp.type === 'tv' ? 'tv' : 'movie';
  const currentPage = parseInt(sp.page || '1', 10);
  const searchQuery = sp.q || '';
  const selectedCountry = sp.country || '';
  const selectedSort = sp.sort || 'popular';
  const selectedYear = sp.year || '';
  const selectedGenre = sp.genre || '';
  const selectedLang = sp.lang || 'en-US';

  const mediaItems = await getMedia({
    type,
    page: currentPage,
    query: searchQuery,
    country: selectedCountry,
    sort: selectedSort,
    year: selectedYear,
    genre: selectedGenre,
    language: selectedLang,
  });

  const countries = [
    { code: '', label: 'Semua' },
    { code: 'US', label: 'Barat / US' },
    { code: 'KR', label: 'Korea' },
    { code: 'JP', label: 'Jepang' },
    { code: 'CN', label: 'China' },
    { code: 'ID', label: 'Indo' },
    { code: 'TH', label: 'Thailand' },
  ];

  const genres =
    type === 'tv'
      ? [
          { id: '', label: 'All Genres' },
          { id: '10759', label: 'Action & Adventure' },
          { id: '16', label: 'Animation' },
          { id: '35', label: 'Comedy' },
          { id: '80', label: 'Crime' },
          { id: '18', label: 'Drama' },
          { id: '9648', label: 'Mystery' },
          { id: '10765', label: 'Sci-Fi & Fantasy' },
        ]
      : [
          { id: '', label: 'All Genres' },
          { id: '28', label: 'Action' },
          { id: '12', label: 'Adventure' },
          { id: '16', label: 'Animation' },
          { id: '35', label: 'Comedy' },
          { id: '80', label: 'Crime' },
          { id: '18', label: 'Drama' },
          { id: '27', label: 'Horror' },
          { id: '10749', label: 'Romance' },
          { id: '878', label: 'Sci-Fi' },
          { id: '53', label: 'Thriller' },
        ];

  const years = ['', '2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018'];

  const languages = [
    { code: 'en-US', label: 'EN' },
    { code: 'id-ID', label: 'ID' },
  ];

  const buildUrl = (overrides: Record<string, string | undefined>) => {
    const params = new URLSearchParams();
    const t = overrides.type !== undefined ? overrides.type : type;
    if (t && t !== 'movie') params.set('type', t);

    const c = overrides.country !== undefined ? overrides.country : selectedCountry;
    if (c) params.set('country', c);

    const s = overrides.sort !== undefined ? overrides.sort : selectedSort;
    if (s && s !== 'popular') params.set('sort', s);

    const y = overrides.year !== undefined ? overrides.year : selectedYear;
    if (y) params.set('year', y);

    const g = overrides.genre !== undefined ? overrides.genre : selectedGenre;
    if (g) params.set('genre', g);

    const l = overrides.lang !== undefined ? overrides.lang : selectedLang;
    if (l && l !== 'en-US') params.set('lang', l);

    const q = overrides.q !== undefined ? overrides.q : searchQuery;
    if (q) params.set('q', q);

    const p = overrides.page !== undefined ? overrides.page : currentPage.toString();
    if (p && p !== '1') params.set('page', p);

    const queryString = params.toString();
    return `/${queryString ? `?${queryString}` : ''}`;
  };

  const getSectionTitle = () => {
    if (searchQuery) return `Search Results: "${searchQuery}"`;
    const sortText = selectedSort === 'new' ? 'New Releases' : 'Popular';
    const yearText = selectedYear ? ` (${selectedYear})` : '';
    const genreObj = genres.find((g) => g.id === selectedGenre);
    const genreText = selectedGenre && genreObj ? ` · ${genreObj.label}` : '';

    if (selectedCountry) {
      const cName = countries.find((c) => c.code === selectedCountry)?.label || selectedCountry;
      return `${sortText}${yearText}${genreText} — ${cName}`;
    }
    if (type === 'tv') return `${sortText}${yearText}${genreText} — TV Series`;
    return `${sortText}${yearText}${genreText} — Movies`;
  };

  const hasActiveFilters = Boolean(selectedCountry || selectedYear || selectedGenre || searchQuery);

  return (
    <div className="min-h-screen bg-[#070b14] text-white p-4 sm:p-6 md:p-8 max-w-7xl mx-auto pb-24">
      <h1 className="sr-only">
        MovieKuy — Streaming Film HD dan Serial TV Subtitle Indonesia Gratis
      </h1>

      {/* HEADER BERANDA: LOGO DI TENGAH */}
      <header className="grid grid-cols-1 md:grid-cols-3 items-center gap-5 border-b border-slate-900 pb-6 mb-6">
        <div className="hidden md:flex items-center">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800/80 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 select-none">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            HD Stream Hub
          </span>
        </div>

        <div className="flex justify-center">
          <Link
            href="/"
            className="flex items-center gap-3.5 px-5 py-2.5 rounded-2xl bg-slate-950/90 border border-slate-800/90 shadow-[0_0_32px_rgba(56,189,248,0.16)] hover:border-sky-500/50 transition-all duration-300 group select-none"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#070b14] border border-slate-800 flex items-center justify-center shadow-inner group-hover:scale-105 transition duration-300 shrink-0">
              <svg className="w-8 h-8 sm:w-9 sm:h-9 transform transition duration-500 group-hover:rotate-3" viewBox="0 0 512 512" fill="none">
                <defs>
                  <linearGradient id="nav_m" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#0284c7" />
                  </linearGradient>
                  <linearGradient id="nav_k" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fbbf24" />
                    <stop offset="100%" stopColor="#f59e0b" />
                  </linearGradient>
                </defs>
                <path d="M 118 364 L 118 148 L 204 252 L 290 148 L 290 364" stroke="url(#nav_m)" strokeWidth="56" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 396 148 L 290 256 L 396 364" stroke="url(#nav_k)" strokeWidth="56" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black tracking-wider text-white font-mono leading-none">
                MOVIE<span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-500 to-amber-400">KUY</span>
              </span>
              <span className="text-[10px] tracking-[0.22em] text-sky-400/90 font-bold mt-1 uppercase font-mono">
                Ultimate Stream
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-center md:justify-end">
          <div className="flex items-center bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 shrink-0 select-none shadow-sm">
            {languages.map((l) => (
              <Link
                key={l.code}
                href={buildUrl({ lang: l.code, page: '1' })}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition flex items-center gap-1 ${
                  selectedLang === l.code
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-900/40'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <form action="/" method="GET" className="w-full sm:w-64 md:w-64 relative">
            <input type="hidden" name="type" value={type} />
            {selectedCountry && <input type="hidden" name="country" value={selectedCountry} />}
            {selectedSort && <input type="hidden" name="sort" value={selectedSort} />}
            {selectedYear && <input type="hidden" name="year" value={selectedYear} />}
            {selectedGenre && <input type="hidden" name="genre" value={selectedGenre} />}
            {selectedLang !== 'en-US' && <input type="hidden" name="lang" value={selectedLang} />}
            <input
              type="text"
              name="q"
              defaultValue={searchQuery}
              placeholder={`Search ${type === 'tv' ? 'series' : 'movies'}...`}
              className="w-full bg-slate-950 border border-slate-800 focus:border-sky-500/60 rounded-xl px-4 py-2.5 text-xs font-semibold placeholder-slate-600 outline-none transition text-slate-200"
            />
          </form>
        </div>
      </header>

      {/* BARIS 1: TIPE MEDIA, SORT & ADVANCED SEARCH */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 w-fit">
            <Link
              href={buildUrl({ type: 'movie', genre: '', page: '1' })}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                type === 'movie'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Movies
            </Link>
            <Link
              href={buildUrl({ type: 'tv', genre: '', page: '1' })}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                type === 'tv'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              TV Series
            </Link>
          </div>

          {!searchQuery && (
            <div className="flex items-center gap-1.5 bg-slate-950/60 p-1 rounded-xl border border-slate-800/70">
              <Link
                href={buildUrl({ sort: 'popular', page: '1' })}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                  selectedSort === 'popular'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Popular
              </Link>
              <Link
                href={buildUrl({ sort: 'new', page: '1' })}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                  selectedSort === 'new'
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                New Release
              </Link>
            </div>
          )}

          {hasActiveFilters && (
            <Link
              href={type === 'tv' ? '/?type=tv' : '/'}
              className="px-2.5 py-1.5 rounded-xl text-[11px] font-mono font-bold text-rose-400 hover:text-rose-300 bg-rose-950/30 border border-rose-800/40 transition"
            >
              Reset Filter ✕
            </Link>
          )}
        </div>

        <Link
          href="/explore"
          className="inline-flex items-center justify-center px-3.5 py-2 bg-slate-900/70 hover:bg-slate-900 text-[11px] font-bold text-sky-400 hover:text-sky-300 rounded-xl border border-slate-800/80 hover:border-sky-500/30 transition"
        >
          Advanced Search Engine
        </Link>
      </div>

      {/* BARIS 2: FILTER TAHUN, NEGARA & GENRE RINGKAS */}
      {!searchQuery && (
        <div className="mb-4 bg-slate-900/30 px-3 py-2.5 rounded-xl border border-slate-800/80 flex flex-col gap-2 select-none">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider shrink-0 mr-1">
                YEAR:
              </span>
              {years.map((y) => {
                const isActive = selectedYear === y;
                return (
                  <Link
                    key={y || 'all'}
                    href={buildUrl({ year: y, page: '1' })}
                    className={`px-2 py-1 rounded-md text-[11px] font-bold shrink-0 transition border ${
                      isActive
                        ? 'bg-sky-600/30 border-sky-400 text-white'
                        : 'bg-slate-950/80 border-slate-800/80 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {y === '' ? 'All' : y}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider shrink-0 mr-1">
                COUNTRY:
              </span>
              {countries.map((c) => {
                const isActive = selectedCountry === c.code;
                return (
                  <Link
                    key={c.code}
                    href={buildUrl({ country: c.code, page: '1' })}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold shrink-0 transition border ${
                      isActive
                        ? 'bg-gradient-to-r from-sky-600 to-blue-600 border-sky-400/40 text-white'
                        : 'bg-slate-950/80 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    {c.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar border-t border-slate-800/60 pt-2">
            <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider shrink-0 mr-1">
              GENRE:
            </span>
            {genres.map((g) => {
              const isActive = selectedGenre === g.id;
              return (
                <Link
                  key={g.id || 'all-genres'}
                  href={buildUrl({ genre: g.id, page: '1' })}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold shrink-0 transition border ${
                    isActive
                      ? 'bg-sky-500/20 border-sky-400/60 text-sky-300'
                      : 'bg-slate-950/80 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                  }`}
                >
                  {g.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <AdBanner />

      <div className="mb-5 mt-4 flex items-center gap-2 select-none">
        <span className="w-1.5 h-3.5 bg-sky-500 rounded-sm"></span>
        <h2 className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-slate-300">
          {getSectionTitle()}
        </h2>
      </div>

      {mediaItems.length === 0 ? (
        <div className="w-full flex flex-col items-center justify-center py-20 bg-slate-900/20 border border-slate-800/80 rounded-2xl border-dashed my-6">
          <h3 className="text-base sm:text-lg font-bold text-slate-300 font-mono">No Media Found.</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 text-center max-w-sm px-4">
            Try resetting some filters or selecting &quot;All&quot;.
          </p>
          <Link
            href={type === 'tv' ? '/?type=tv' : '/'}
            className="mt-4 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-xs font-bold text-white transition"
          >
            Reset All Filters
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2.5 sm:gap-4">
          {mediaItems.map((item: MediaItem) => {
            const title = item.title || item.name;
            const poster = item.poster_path
              ? item.poster_path.startsWith('http')
                ? item.poster_path
                : `https://image.tmdb.org/t/p/w500${item.poster_path}`
              : 'https://via.placeholder.com/500x750?text=No+Poster';

            const releaseYear = (item.release_date || item.first_air_date || 'N/A').split('-')[0];
            const slugTitle = (title || 'video')
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/(^-|-$)+/g, '');

            const itemRoute =
              type === 'tv' ? `/tv/${item.id}-${slugTitle}` : `/movie/${item.id}-${slugTitle}`;

            return (
              <Link
                key={item.id}
                href={itemRoute}
                className="group bg-slate-900/20 border border-slate-800/80 rounded-xl overflow-hidden hover:border-sky-500/50 transition-all duration-300 flex flex-col relative"
              >
                <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-950">
                  <img src={poster} alt={title || 'Poster'} loading="lazy" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-1.5 right-1.5 bg-black/80 backdrop-blur-md px-1.5 py-0.5 rounded text-[9px] font-mono font-bold text-amber-400 border border-slate-800">
                    ★ {item.vote_average?.toFixed(1)}
                  </div>
                  {type === 'movie' && currentPage === 1 && !selectedCountry && !selectedGenre && !searchQuery && selectedSort === 'new' && (
                    <div className="absolute top-1.5 left-1.5 bg-sky-600 text-white font-mono font-black text-[8px] px-1.5 py-0.5 rounded tracking-wider uppercase">
                      NEW
                    </div>
                  )}
                </div>
                <div className="p-2 sm:p-2.5 flex-1 flex flex-col justify-between gap-0.5">
                  <h3 className="text-[11px] sm:text-xs font-bold text-slate-200 group-hover:text-sky-400 truncate transition duration-200">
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
      )}

      {mediaItems.length > 0 && (
        <div className="mt-10 pt-6 border-t border-slate-900 flex items-center justify-center gap-2 font-mono text-xs">
          {currentPage > 1 && (
            <Link href={buildUrl({ page: (currentPage - 1).toString() })} className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-300 hover:text-white transition font-bold">
              ← Prev
            </Link>
          )}
          <div className="px-4 py-2 bg-slate-950 rounded-xl border border-slate-900 font-bold text-slate-400 text-center select-none shadow-inner">
            PAGE <span className="text-sky-400 text-sm font-black">{currentPage}</span>
          </div>
          {mediaItems.length >= 18 && (
            <Link href={buildUrl({ page: (currentPage + 1).toString() })} className="px-4 py-2 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white rounded-xl shadow-md transition font-bold">
              Next →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
