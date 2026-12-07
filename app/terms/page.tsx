import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Syarat dan ketentuan penggunaan platform MovieKuy Network.',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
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
          TERMS OF SERVICE
        </span>
      </div>

      <article className="bg-slate-900/30 border border-slate-800/80 p-6 sm:p-8 rounded-2xl space-y-4 text-sm text-slate-300 leading-relaxed">
        <h1 className="text-2xl sm:text-3xl font-black text-white">
          Ketentuan Layanan (Terms of Service)
        </h1>
        <p>
          Dengan mengakses situs MovieKuy (moviekuy.sociosquad.net), Anda menyetujui untuk menggunakan layanan katalog dan pemutar media ini hanya untuk keperluan informasi dan hiburan pribadi yang sah sesuai hukum yang berlaku di wilayah Anda.
        </p>
        <p>
          MovieKuy tidak menghosting berkas video di server internal dan tidak bertanggung jawab atas ketersediaan, kebijakan privasi, atau konten yang disajikan oleh penyedia embed pihak ketiga.
        </p>
      </article>
    </div>
  );
}
