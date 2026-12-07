import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DMCA & Privacy',
  description: 'Informasi DMCA, hak cipta, dan kebijakan privasi platform MovieKuy.',
};

export default function DmcaPage() {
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
          MOVIE<span className="text-sky-400">KUY</span> DMCA
        </span>
      </div>

      <article className="bg-slate-900/30 border border-slate-800/80 p-6 sm:p-8 rounded-2xl space-y-4 text-sm text-slate-300 leading-relaxed">
        <h1 className="text-2xl sm:text-3xl font-black text-white">
          DMCA Copyright & Privacy Policy
        </h1>
        <p>
          MovieKuy tidak menyimpan atau mengunggah file video apa pun di servernya sendiri. Seluruh metadata film, serial TV, dan anime diambil dari API publik (seperti TMDB dan Jikan), sedangkan pemutar embed disediakan oleh penyedia pihak ketiga.
        </p>
        <p>
          Jika Anda merupakan pemegang hak cipta yang sah dan merasa ada tautan yang melanggar hak kekayaan intelektual Anda, silakan hubungi pihak penyedia embed terkait atau saluran kontak resmi pengelola domain untuk peninjauan lebih lanjut.
        </p>
      </article>
    </div>
  );
}
