import type { MovieSummary } from '../types/movie';
import { MovieCard } from './MovieCard';

type Props = {
  movies: MovieSummary[];
  favorites: MovieSummary[];
  onSelect: (movie: MovieSummary) => void;
  onToggleFavorite: (movie: MovieSummary) => void;
};

export const MovieGrid = ({
  movies,
  favorites,
  onSelect,
  onToggleFavorite,
}: Props) => {
  const favoriteIds = new Set(favorites.map((fav) => fav.imdbID));

  if (!movies.length) {
    return <p className="empty-state">Try searching for a title to see results.</p>;
  }

  return (
    <section className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          isFavorite={favoriteIds.has(movie.imdbID)}
          onSelect={onSelect}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  );
};

