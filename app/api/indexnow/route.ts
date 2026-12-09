import { NextRequest, NextResponse } from 'next/server';
import { getMedia } from '@/lib/tmdb';

export const dynamic = 'force-dynamic';

const INDEXNOW_KEY = 'aec245a20d734bfbb9e06aa46878639f';

function slugify(text?: string): string {
  return (text || 'item')
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

async function buildDefaultUrlList(baseUrl: string): Promise<string[]> {
  const urls = new Set<string>([
    `${baseUrl}/`,
    `${baseUrl}/explore`,
    `${baseUrl}/dmca`,
    `${baseUrl}/tv/253950-pay-later`,
  ]);

  try {
    const [movies, tvShows] = await Promise.all([
      getMedia({ type: 'movie', category: 'now_playing' }),
      getMedia({ type: 'tv', category: 'popular' }),
    ]);

    (movies || []).slice(0, 20).forEach((m) => {
      urls.add(`${baseUrl}/movie/${m.id}-${slugify(m.title || m.name)}`);
    });

    (tvShows || []).slice(0, 20).forEach((t) => {
      urls.add(`${baseUrl}/tv/${t.id}-${slugify(t.name || t.title)}`);
    });
  } catch (err) {
    console.error('IndexNow TMDB fetch error:', err);
  }

  return Array.from(urls);
}

async function submitToIndexNow(rawUrls?: string[]) {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://moviekuy.sociosquad.net').replace(/\/+$/, '');
  const host = new URL(baseUrl).host;
  const keyLocation = `${baseUrl}/${INDEXNOW_KEY}.txt`;

  const urlList =
    Array.isArray(rawUrls) && rawUrls.length > 0
      ? rawUrls.map((u) => (u.startsWith('http') ? u : `${baseUrl}${u.startsWith('/') ? '' : '/'}${u}`))
      : await buildDefaultUrlList(baseUrl);

  const payload = {
    host,
    key: INDEXNOW_KEY,
    keyLocation,
    urlList,
  };

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify(payload),
  });

  const responseText = await response.text();

  return {
    ok: response.ok || response.status === 202,
    status: response.status,
    host,
    key: INDEXNOW_KEY,
    keyLocation,
    submittedCount: urlList.length,
    responseBody: responseText,
  };
}

export async function GET() {
  try {
    const result = await submitToIndexNow();
    return NextResponse.json(result, { status: result.ok ? 200 : result.status });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const urls = Array.isArray(body?.urlList) ? body.urlList : undefined;
    const result = await submitToIndexNow(urls);
    return NextResponse.json(result, { status: result.ok ? 200 : result.status });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
