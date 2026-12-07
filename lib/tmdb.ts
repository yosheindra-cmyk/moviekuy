const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

export interface MediaItem {
  id: number;
  title?: string;
  name?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  overview?: string;
  vote_average?: number;
  release_date?: string;
  first_air_date?: string;
  media_type?: 'movie' | 'tv';
}

export interface GenreItem {
  id?: number;
  name: string;
}

export interface FetchParams {
  type?: 'movie' | 'tv';
  category?: 'popular' | 'now_playing' | 'top_rated' | 'upcoming';
  page?: number;
  query?: string;
  country?: string;
  sort?: string;
  year?: string;
  language?: string;
  genre?: string;
}

export async function getMedia(params: FetchParams = {}): Promise<MediaItem[]> {
  const {
    type = 'movie',
    category = 'popular',
    page = 1,
    query = '',
    country = '',
    sort = 'popular',
    year = '',
    language = 'en-US',
    genre = '',
  } = params;

  try {
    // 1. JALUR PENCARIAN TMDB (MOVIE / TV)
    if (query) {
      const url = `${TMDB_BASE_URL}/search/${type}?api_key=${TMDB_API_KEY}&language=${language}&query=${encodeURIComponent(query)}&page=${page}&include_adult=false`;
      const res = await fetch(url, {
        next: { revalidate: 1800 },
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) return [];
      const json = (await res.json()) as { results?: MediaItem[] };
      return json.results || [];
    }

    // 2. JALUR DISCOVER / FILTER KOMPREHENSIF TMDB
    const isFiltering = Boolean(country || year || genre || sort === 'new');
    if (isFiltering) {
      const sortBy =
        sort === 'new'
          ? type === 'movie'
            ? 'primary_release_date.desc'
            : 'first_air_date.desc'
          : 'popularity.desc';

      const urlParams = new URLSearchParams({
        api_key: TMDB_API_KEY || '',
        language,
        page: page.toString(),
        sort_by: sortBy,
        include_adult: 'false',
        'vote_count.gte': sort === 'new' ? '5' : '20',
      });

      if (country) urlParams.set('with_origin_country', country);
      if (genre) urlParams.set('with_genres', genre);
      if (year) {
        if (type === 'movie') urlParams.set('primary_release_year', year);
        else urlParams.set('first_air_date_year', year);
      }

      const res = await fetch(`${TMDB_BASE_URL}/discover/${type}?${urlParams.toString()}`, {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) return [];
      const json = (await res.json()) as { results?: MediaItem[] };
      return json.results || [];
    }

    // 3. JALUR KATEGORI STANDAR TMDB
    const endpoint = type === 'tv' && category === 'now_playing' ? 'on_the_air' : category;
    const url = `${TMDB_BASE_URL}/${type}/${endpoint}?api_key=${TMDB_API_KEY}&language=${language}&page=${page}`;
    const res = await fetch(url, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const json = (await res.json()) as { results?: MediaItem[] };
    return json.results || [];
  } catch (error) {
    console.error('Error fetching media:', error);
    return [];
  }
}

export async function getMovieDetail(id: string) {
  try {
    const res = await fetch(
      `${TMDB_BASE_URL}/movie/${id}?api_key=${TMDB_API_KEY}&language=en-US`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function getTVDetail(id: string) {
  try {
    const res = await fetch(
      `${TMDB_BASE_URL}/tv/${id}?api_key=${TMDB_API_KEY}&language=en-US`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function getRecommendations(
  type: "movie" | "tv",
  id: string,
  language = "en-US"
): Promise<MediaItem[]> {
  try {
    const res = await fetch(
      `${TMDB_BASE_URL}/${type}/${id}/recommendations?api_key=${TMDB_API_KEY}&language=${language}&page=1`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) }
    );
    if (res.ok) {
      const json = (await res.json()) as { results?: MediaItem[] };
      if (json.results && json.results.length > 0) {
        return json.results.slice(0, 12);
      }
    }
    const fallback = await getMedia({ type, category: "popular", page: 1, language });
    return fallback.slice(0, 12);
  } catch {
    return [];
  }
}
