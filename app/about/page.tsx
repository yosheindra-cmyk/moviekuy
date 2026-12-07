import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About MovieKuy',
  description: 'Tentang platform katalog film dan serial TV MovieKuy Network.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#070b14] text-white p-4 sm:p-6 md:p-8 max-w-4xl mx-auto pb-24">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-5 mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-300 hover:text-sky-400 bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-800 transition"
        >
          ← Kembali ke Beranda
        </Link>
        <span className="text-sm font-black tracking-widest font-mono text-white">
          ABOUT MOVIE<span className="text-sky-400">KUY</span>
        </span>
      </div>

      <article className="bg-slate-900/30 border border-slate-800/80 p-6 sm:p-8 rounded-2xl space-y-4 text-sm text-slate-300 leading-relaxed">
        <h1 className="text-2xl sm:text-3xl font-black text-white">
          Tentang MovieKuy Network
        </h1>
        <p>
          MovieKuy adalah indeks katalog hiburan digital di bawah jaringan SocioSquad yang menyajikan informasi lengkap mengenai film layar lebar dan serial televisi internasional dengan dukungan antarmuka dua bahasa (English dan Bahasa Indonesia).
        </p>
        <p>
          Seluruh data sinopsis, tahun rilis, daftar musim, dan peringkat diambil secara terstruktur melalui API publik resmi seperti The Movie Database (TMDB), memudahkan pengunjung menemukan referensi tontonan secara cepat dan ringan di berbagai perangkat.
        </p>
        <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono">
          <Link href="/contact" className="text-sky-400 hover:underline">Hubungi Kami</Link>
          <Link href="/terms" className="text-sky-400 hover:underline">Ketentuan Layanan</Link>
          <Link href="/dmca" className="text-sky-400 hover:underline">DMCA & Privasi</Link>
        </div>
      </article>
    </div>
  );
}
