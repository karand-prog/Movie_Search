import type { MovieDetail, MovieSummary } from '../types/movie';

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api';

type SearchResponse = {
  Search: Array<{
    imdbID: string;
    Title: string;
    Year: string;
    Poster: string;
    Type: string;
  }>;
  totalResults: string;
};

const normalizeSummary = (item: {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type: string;
}): MovieSummary => ({
  imdbID: item.imdbID,
  title: item.Title,
  year: item.Year,
  poster: item.Poster,
  type: item.Type,
});

export const searchMovies = async (query: string, type?: string) => {
  const params = new URLSearchParams({ query });
  if (type && type !== 'all') {
    params.append('type', type);
  }
  const response = await fetch(`${BASE_URL}/search?${params.toString()}`);
  if (!response.ok) {
    throw new Error('Unable to fetch results');
  }
  const payload = (await response.json()) as SearchResponse;
  const results = payload.Search?.map(normalizeSummary) ?? [];
  return results;
};

export const getMovieDetails = async (imdbID: string): Promise<MovieDetail> => {
  const response = await fetch(`${BASE_URL}/movies/${imdbID}`);
  if (!response.ok) {
    throw new Error('Unable to fetch movie details');
  }
  const payload = await response.json();
  return {
    imdbID: payload.imdbID,
    title: payload.Title,
    year: payload.Year,
    poster: payload.Poster,
    type: payload.Type,
    plot: payload.Plot,
    director: payload.Director,
    writer: payload.Writer,
    actors: payload.Actors,
    genre: payload.Genre,
    runtime: payload.Runtime,
    ratings:
      payload.Ratings?.map((rating: { Source: string; Value: string }) => ({
        source: rating.Source,
        value: rating.Value,
      })) ?? [],
    released: payload.Released,
    awards: payload.Awards,
    imdbRating: payload.imdbRating,
  };
};

export const getFavorites = async (): Promise<MovieSummary[]> => {
  const response = await fetch(`${BASE_URL}/favorites`);
  if (!response.ok) {
    throw new Error('Unable to fetch favorites');
  }
  const payload = await response.json();
  return payload.data ?? [];
};

export const saveFavorite = async (movie: MovieSummary) => {
  const response = await fetch(`${BASE_URL}/favorites`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      imdbID: movie.imdbID,
      title: movie.title,
      poster: movie.poster,
      year: movie.year,
    }),
  });
  if (!response.ok) {
    throw new Error('Unable to save favorite');
  }
};

export const deleteFavorite = async (imdbID: string) => {
  const response = await fetch(`${BASE_URL}/favorites/${imdbID}`, {
    method: 'DELETE',
  });
  if (!response.ok && response.status !== 404) {
    throw new Error('Unable to remove favorite');
  }
};

