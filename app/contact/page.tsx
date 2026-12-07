import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Hubungi tim pengelola MovieKuy Network untuk pertanyaan, masukan, atau laporan.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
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
          CONTACT MOVIE<span className="text-sky-400">KUY</span>
        </span>
      </div>

      <article className="bg-slate-900/30 border border-slate-800/80 p-6 sm:p-8 rounded-2xl space-y-5 text-sm text-slate-300 leading-relaxed">
        <h1 className="text-2xl sm:text-3xl font-black text-white">
          Hubungi Pengelola MovieKuy
        </h1>
        <p>
          Untuk pertanyaan umum, laporan tautan bermasalah, kerja sama media, maupun permohonan penghapusan konten hak cipta (DMCA), silakan hubungi tim kami melalui saluran resmi berikut:
        </p>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3 font-mono text-xs">
          <div>
            <span className="text-slate-500 block">EMAIL RESMI:</span>
            <a href="mailto:admin@sociosquad.net" className="text-sky-400 font-bold text-sm hover:underline">
              admin@sociosquad.net
            </a>
          </div>
          <div>
            <span className="text-slate-500 block">JARINGAN UTAMA:</span>
            <a href="https://sociosquad.net" target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:text-sky-400">
              https://sociosquad.net
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
