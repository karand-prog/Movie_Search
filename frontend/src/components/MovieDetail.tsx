import type { MovieDetail as MovieDetailType } from '../types/movie';

type Props = {
  movie: MovieDetailType | null;
  onClose: () => void;
};

export const MovieDetail = ({ movie, onClose }: Props) => {
  if (!movie) {
    return (
      <section className="movie-detail empty">
        <p>Select a movie to view more details.</p>
      </section>
    );
  }

  const poster =
    movie.poster && movie.poster !== 'N/A'
      ? movie.poster
      : 'https://via.placeholder.com/300x445?text=No+Poster';

  return (
    <section className="movie-detail">
      <button className="movie-detail__close" onClick={onClose} type="button">
        Close
      </button>
      <div className="movie-detail__header">
        <img src={poster} alt={movie.title} />
        <div>
          <h2>{movie.title}</h2>
          <p>
            {movie.year} • {movie.runtime} • {movie.genre}
          </p>
          <p>Directed by {movie.director}</p>
          <p>Starring {movie.actors}</p>
          <p>IMDB Rating: {movie.imdbRating}</p>
        </div>
      </div>
      <p className="movie-detail__plot">{movie.plot}</p>
      <div className="movie-detail__metadata">
        <p>
          <strong>Writer:</strong> {movie.writer}
        </p>
        <p>
          <strong>Released:</strong> {movie.released}
        </p>
        <p>
          <strong>Awards:</strong> {movie.awards}
        </p>
      </div>
      {!!movie.ratings.length && (
        <ul className="movie-detail__ratings">
          {movie.ratings.map((rating) => (
            <li key={rating.source}>
              {rating.source}: {rating.value}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

