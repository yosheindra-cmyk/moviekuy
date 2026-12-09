import { getMovieDetail, getMedia, getRecommendations, MediaItem, GenreItem } from '@/lib/tmdb';
import { notFound } from 'next/navigation';
import VideoPlayer from '@/components/VideoPlayer';
import AdBanner from '@/components/AdBanner';
import Link from 'next/link';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const numericId = id.split('-')[0];
  const movie = await getMovieDetail(numericId);

  if (!movie) return { title: 'Film Tidak Ditemukan' };

  const releaseYear = movie.release_date ? ` (${movie.release_date.split('-')[0]})` : '';
  const pageTitle = `${movie.title}${releaseYear}`;

  return {
    title: pageTitle,
    description:
      movie.overview ||
      `Nonton streaming film ${movie.title} subtitle Indonesia kualitas HD gratis di MovieKuy.`,
    openGraph: {
      title: pageTitle,
      description: movie.overview || `Streaming HD ${movie.title}.`,
      images: [
        movie.backdrop_path
          ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`
          : `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      ],
    },
  };
}

export default async function MovieDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numericId = id.split('-')[0];

  const [movie, popularMovies, recommendedMovies] = await Promise.all([
    getMovieDetail(numericId),
    getMedia({ type: 'movie', category: 'popular' }),
    numericId ? getRecommendations('movie', numericId) : Promise.resolve([]),
  ]);

  if (!movie) notFound();

  const sidebarMovies = (popularMovies || [])
    .filter((item: MediaItem) => item.id.toString() !== numericId)
    .slice(0, 5);

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`
    : movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : undefined;

  return (
    <div className="min-h-screen bg-[#070b14] text-white p-4 sm:p-6 pt-6 max-w-7xl mx-auto selection:bg-sky-500 selection:text-white pb-20">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 sm:mb-8 border-b border-slate-800/80 pb-5">
        <div className="w-full sm:w-1/3 flex justify-start">
          <Link
            href="/?type=movie"
            className="group inline-flex items-center justify-center gap-2 text-slate-300 hover:text-sky-400 bg-slate-900/80 px-4 py-2.5 rounded-xl border border-slate-700/60 hover:border-sky-500/50 shadow-lg transition-all duration-300 font-semibold text-xs sm:text-sm w-full sm:w-fit backdrop-blur-sm"
          >
            <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Kembali ke Beranda
          </Link>
        </div>

        <div className="w-full sm:w-1/3 flex justify-center order-first sm:order-none">
          <Link href="/" className="group flex items-center gap-2 bg-slate-950/90 border border-slate-800 hover:border-sky-500/50 px-4 py-2 rounded-2xl shadow-[0_0_20px_rgba(56,189,248,0.12)] transition-all duration-300">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse shadow-[0_0_8px_#38bdf8]"></span>
            <span className="text-base sm:text-lg font-black tracking-widest text-white font-mono select-none">
              MOVIE<span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-500 to-amber-400">KUY</span>
            </span>
            <span className="text-[9px] font-mono font-bold text-sky-400/80 bg-sky-950/60 border border-sky-800/60 px-1.5 py-0.5 rounded uppercase ml-0.5">
              CINEMA
            </span>
          </Link>
        </div>

        <div className="w-full sm:w-1/3 hidden sm:flex justify-end">
          <Link href="/explore" className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-slate-400 hover:text-sky-400 transition bg-slate-950/40 px-3.5 py-2 rounded-xl border border-slate-900 hover:border-slate-800">
            🔍 Cari Judul Lain
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-5">
          <VideoPlayer
            tmdbId={numericId}
            title={movie.title}
            mediaType="movie"
            backdropUrl={backdropUrl}
          />

          <div className="w-full min-h-[60px] flex items-center justify-center overflow-hidden">
            <AdBanner />
          </div>

          <div className="bg-slate-900/30 border border-slate-800/80 p-6 sm:p-8 rounded-2xl">
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white mb-4">
              {movie.title}
            </h1>

            <div className="flex flex-wrap gap-2 mb-6">
              {movie.genres?.map((g: GenreItem) => (
                <span key={g.id || g.name} className="bg-slate-800 border border-slate-700/80 px-3 py-1 rounded-full text-[11px] font-semibold text-slate-200 shadow-sm">
                  {g.name}
                </span>
              ))}
            </div>

            <h2 className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest font-mono">
              Sinopsis Film
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {movie.overview || 'Sinopsis untuk film ini belum tersedia.'}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80 shadow-xl font-mono text-xs space-y-3.5">
            <h2 className="font-bold text-sm font-sans text-white border-b border-slate-800 pb-2.5 mb-3 tracking-wide">
              📊 DETAIL INFO
            </h2>
            <div className="flex justify-between">
              <span className="text-slate-400">RILIS</span>
              <span className="text-white font-bold">{movie.release_date || 'N/A'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">DURASI</span>
              <span className="text-white font-bold">{movie.runtime || 0} Menit</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">RATING</span>
              <span className="text-amber-400 font-bold">★ {movie.vote_average?.toFixed(1) || 'N/A'} / 10</span>
            </div>
          </div>

          <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/80 shadow-xl">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-800">
              <span className="text-base" aria-hidden="true">🔥</span>
              <h2 className="font-bold text-xs font-mono uppercase tracking-wider text-slate-200">
                Film Populer Lainnya
              </h2>
            </div>

            <div className="space-y-3">
              {sidebarMovies.map((item: MediaItem) => {
                const thumb = item.poster_path
                  ? `https://image.tmdb.org/t/p/w200${item.poster_path}`
                  : 'https://via.placeholder.com/100x150';
                const slugTitle = (item.title || 'movie')
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/(^-|-$)+/g, '');

                return (
                  <Link
                    key={item.id}
                    href={`/movie/${item.id}-${slugTitle}`}
                    className="group flex items-center gap-3.5 p-2 rounded-xl bg-slate-950/40 hover:bg-slate-800/80 transition duration-300 border border-slate-800/50 hover:border-sky-500/40"
                  >
                    <img
                      src={thumb}
                      alt={item.title || 'Movie'}
                      width={48}
                      height={64}
                      loading="lazy"
                      className="w-12 h-16 rounded-lg object-cover bg-slate-800 shrink-0 group-hover:scale-105 transition duration-300 shadow-md"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs font-bold text-slate-200 group-hover:text-sky-400 truncate transition">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1.5 font-mono text-[10px] text-slate-400">
                        <span className="text-amber-400 font-bold">★ {item.vote_average?.toFixed(1)}</span>
                        <span>•</span>
                        <span>{item.release_date?.split('-')[0] || 'N/A'}</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* REKOMENDASI FILM TERKAIT */}
      {Array.isArray(recommendedMovies) && recommendedMovies.length > 0 && (
        <section className="mt-12 pt-8 border-t border-slate-900">
          <div className="mb-5 flex items-center gap-2 select-none">
            <span className="w-1.5 h-3.5 bg-sky-500 rounded-sm"></span>
            <h2 className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-slate-300">
              Recommended Movies For You
            </h2>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2.5 sm:gap-4">
            {recommendedMovies.map((item: MediaItem) => {
              const recTitle = item.title || item.name || 'Movie';
              const recPoster = item.poster_path
                ? item.poster_path.startsWith('http')
                  ? item.poster_path
                  : `https://image.tmdb.org/t/p/w500${item.poster_path}`
                : 'https://via.placeholder.com/500x750?text=No+Poster';
              const recYear = (item.release_date || item.first_air_date || 'N/A').split('-')[0];
              const recSlug = recTitle
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)+/g, '');

              return (
                <Link
                  key={item.id}
                  href={`/movie/${item.id}-${recSlug}`}
                  className="group bg-slate-900/20 border border-slate-800/80 rounded-xl overflow-hidden hover:border-sky-500/50 transition-all duration-300 flex flex-col relative"
                >
                  <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-950">
                    <img
                      src={recPoster}
                      alt={recTitle}
                      width={300}
                      height={450}
                      loading="lazy"
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-1.5 right-1.5 bg-black/80 backdrop-blur-md px-1.5 py-0.5 rounded text-[9px] font-mono font-bold text-amber-400 border border-slate-800">
                      ★ {item.vote_average?.toFixed(1) || 'N/A'}
                    </div>
                  </div>
                  <div className="p-2 sm:p-2.5 flex-1 flex flex-col justify-between gap-0.5">
                    <h3 className="text-[11px] sm:text-xs font-bold text-slate-200 group-hover:text-sky-400 truncate transition duration-200">
                      {recTitle}
                    </h3>
                    <span className="text-[9px] font-mono font-semibold text-slate-400 block">
                      {recYear}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
