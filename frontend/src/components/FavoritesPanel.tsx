import type { MovieSummary } from '../types/movie';

type Props = {
  favorites: MovieSummary[];
  onSelect: (movie: MovieSummary) => void;
  onRemove: (imdbID: string) => void;
};

export const FavoritesPanel = ({ favorites, onSelect, onRemove }: Props) => {
  return (
    <aside className="favorites-panel">
      <h3>Favorites</h3>
      {!favorites.length && <p className="empty-state">No favorites yet.</p>}
      <ul>
        {favorites.map((movie) => (
          <li key={movie.imdbID}>
            <button onClick={() => onSelect(movie)} type="button">
              {movie.title} ({movie.year})
            </button>
            <button
              aria-label="Remove favorite"
              className="favorites-panel__remove"
              onClick={() => onRemove(movie.imdbID)}
              type="button"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
};

