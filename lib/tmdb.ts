const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const JIKAN_BASE_URL = 'https://api.jikan.moe/v4';

export interface MediaItem {
  id: number;
  title?: string;
  name?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  overview?: string;
  vote_average?: number;
  score?: number;
  release_date?: string;
  first_air_date?: string;
  media_type?: 'movie' | 'tv' | 'anime';
}

export interface GenreItem {
  id?: number;
  mal_id?: number;
  name: string;
}

interface JikanAnimeRaw {
  mal_id: number;
  title: string;
  title_english?: string;
  images?: {
    webp?: { large_image_url?: string };
    jpg?: { large_image_url?: string };
  };
  trailer?: {
    images?: { maximum_image_url?: string };
  };
  synopsis?: string;
  score?: number;
  aired?: { from?: string };
}

export interface FetchParams {
  type?: 'movie' | 'tv' | 'anime';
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
    // 1. JALUR ANIME (JIKAN / MYANIMELIST API)
    if (type === 'anime') {
      const url = query
        ? `${JIKAN_BASE_URL}/anime?q=${encodeURIComponent(query)}&page=${page}&limit=24&sfw=true`
        : `${JIKAN_BASE_URL}/top/anime?page=${page}&limit=24&filter=bypopularity`;

      const res = await fetch(url, { next: { revalidate: 3600 } });
      if (!res.ok) return [];
      const json = (await res.json()) as { data?: JikanAnimeRaw[] };

      return (json.data || []).map((item) => ({
        id: item.mal_id,
        title: item.title_english || item.title,
        name: item.title,
        poster_path: item.images?.webp?.large_image_url || item.images?.jpg?.large_image_url || null,
        backdrop_path: item.trailer?.images?.maximum_image_url || null,
        overview: item.synopsis || '',
        vote_average: item.score || 0,
        release_date: item.aired?.from ? item.aired.from.split('T')[0] : '',
        first_air_date: item.aired?.from ? item.aired.from.split('T')[0] : '',
        media_type: 'anime',
      }));
    }

    // 2. JALUR PENCARIAN TMDB (MOVIE / TV)
    if (query) {
      const url = `${TMDB_BASE_URL}/search/${type}?api_key=${TMDB_API_KEY}&language=${language}&query=${encodeURIComponent(query)}&page=${page}&include_adult=false`;
      const res = await fetch(url, { next: { revalidate: 1800 } });
      if (!res.ok) return [];
      const json = (await res.json()) as { results?: MediaItem[] };
      return json.results || [];
    }

    // 3. JALUR DISCOVER / FILTER KOMPREHENSIF TMDB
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
      });
      if (!res.ok) return [];
      const json = (await res.json()) as { results?: MediaItem[] };
      return json.results || [];
    }

    // 4. JALUR KATEGORI STANDAR TMDB
    const endpoint = type === 'tv' && category === 'now_playing' ? 'on_the_air' : category;
    const url = `${TMDB_BASE_URL}/${type}/${endpoint}?api_key=${TMDB_API_KEY}&language=${language}&page=${page}`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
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
      { next: { revalidate: 3600 } }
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
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function getAnimeDetail(id: string) {
  try {
    const res = await fetch(`${JIKAN_BASE_URL}/anime/${id}/full`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch {
    return null;
  }
}
