import { NextRequest } from 'next/server';
import { getMedia } from '@/lib/tmdb';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://moviekuy.sociosquad.net';
  const targetPath = req.nextUrl.searchParams.get('path') || '/';

  const [movies, tvShows] = await Promise.all([
    getMedia({ type: 'movie', category: 'popular', page: 1 }),
    getMedia({ type: 'tv', category: 'popular', page: 1 }),
  ]);

  const slugify = (text: string) =>
    (text || 'item')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

  const movieLines = (movies || [])
    .slice(0, 10)
    .map((m) => {
      const title = m.title || 'Untitled';
      const year = (m.release_date || 'N/A').split('-')[0];
      return `- [${title} (${year})](${siteUrl}/movie/${m.id}-${slugify(title)}) — Rating: ${m.vote_average?.toFixed(1) || 'N/A'}/10`;
    })
    .join('\n');

  const tvLines = (tvShows || [])
    .slice(0, 10)
    .map((t) => {
      const title = t.name || 'Untitled';
      const year = (t.first_air_date || 'N/A').split('-')[0];
      return `- [${title} (${year})](${siteUrl}/tv/${t.id}-${slugify(title)}) — Rating: ${t.vote_average?.toFixed(1) || 'N/A'}/10`;
    })
    .join('\n');

  const markdown = `---
title: MovieKuy — Streaming Film & Serial TV Sub Indo HD
canonical: ${siteUrl}${targetPath}
contact: admin@sociosquad.net
---

# MovieKuy Network

Platform katalog dan streaming film HD serta serial TV dengan dukungan bahasa Inggris dan Bahasa Indonesia.

## Navigasi & Halaman Resmi
- [Beranda](${siteUrl}/)
- [Advanced Search / Explore](${siteUrl}/explore)
- [Tentang Kami (About)](${siteUrl}/about)
- [Kontak (Contact)](${siteUrl}/contact) — Email: [admin@sociosquad.net](mailto:admin@sociosquad.net)
- [Ketentuan Layanan (Terms)](${siteUrl}/terms)
- [DMCA & Kebijakan Privasi](${siteUrl}/dmca)

## Film Populer Saat Ini
${movieLines || '- Data film sedang dimuat.'}

## Serial TV Populer Saat Ini
${tvLines || '- Data serial TV sedang dimuat.'}
`;

  return new Response(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
      'Cache-Control': 's-maxage=1800, stale-while-revalidate',
    },
  });
}
