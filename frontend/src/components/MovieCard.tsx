import type { MovieSummary } from '../types/movie';

type Props = {
  movie: MovieSummary;
  isFavorite: boolean;
  onSelect: (movie: MovieSummary) => void;
  onToggleFavorite: (movie: MovieSummary) => void;
};

export const MovieCard = ({
  movie,
  isFavorite,
  onSelect,
  onToggleFavorite,
}: Props) => {
  const poster =
    movie.poster && movie.poster !== 'N/A'
      ? movie.poster
      : 'https://via.placeholder.com/300x445?text=No+Poster';

  return (
    <article className="movie-card">
      <button className="movie-card__favorite" onClick={() => onToggleFavorite(movie)} type="button">
        {isFavorite ? '★' : '☆'}
      </button>
      <img
        src={poster}
        alt={movie.title}
        loading="lazy"
        onClick={() => onSelect(movie)}
      />
      <div className="movie-card__meta" onClick={() => onSelect(movie)}>
        <p className="movie-card__title">{movie.title}</p>
        <p className="movie-card__year">
          {movie.year} • {movie.type}
        </p>
      </div>
    </article>
  );
};

