import { useEffect, useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { MovieGrid } from './components/MovieGrid';
import { MovieDetail } from './components/MovieDetail';
import { FavoritesPanel } from './components/FavoritesPanel';
import {
  deleteFavorite,
  getFavorites,
  getMovieDetails,
  saveFavorite,
  searchMovies,
} from './lib/api';
import type { MovieDetail as Detail, MovieSummary } from './types/movie';
import './App.css';

function App() {
  const [movies, setMovies] = useState<MovieSummary[]>([]);
  const [favorites, setFavorites] = useState<MovieSummary[]>([]);
  const [selected, setSelected] = useState<Detail | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDetailLoading, setIsDetailLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getFavorites()
      .then(setFavorites)
      .catch(() => setFavorites([]));
  }, []);

  const handleSearch = async (query: string, type: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const results = await searchMovies(query, type);
      setMovies(results);
      setSelected(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
      setMovies([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectMovie = async (movie: MovieSummary) => {
    setIsDetailLoading(true);
    try {
      const detail = await getMovieDetails(movie.imdbID);
      setSelected(detail);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load details');
    } finally {
      setIsDetailLoading(false);
    }
  };

  const refreshFavorites = async () => {
    try {
      const updated = await getFavorites();
      setFavorites(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to sync favorites');
    }
  };

  const handleToggleFavorite = async (movie: MovieSummary) => {
    const exists = favorites.some((fav) => fav.imdbID === movie.imdbID);
    try {
      if (exists) {
        await deleteFavorite(movie.imdbID);
      } else {
        await saveFavorite(movie);
      }
      await refreshFavorites();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update favorite');
    }
  };

  const handleFavoriteSelect = (movie: MovieSummary) => {
    handleSelectMovie(movie);
  };

  const handleRemoveFavorite = async (imdbID: string) => {
    try {
      await deleteFavorite(imdbID);
      await refreshFavorites();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove favorite');
    }
  };

  return (
    <div className="app">
      <header>
        <h1>OMDB Movie Explorer</h1>
        <p>Discover and track your favorite titles.</p>
      </header>
      <SearchBar onSearch={handleSearch} />
      {error && <p className="error-banner">{error}</p>}
      {isLoading ? (
        <p className="loading-state">Searching...</p>
      ) : (
        <MovieGrid
          movies={movies}
          favorites={favorites}
          onSelect={handleSelectMovie}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
      <div className="layout">
        <FavoritesPanel
          favorites={favorites}
          onSelect={handleFavoriteSelect}
          onRemove={handleRemoveFavorite}
        />
        {isDetailLoading ? (
          <p className="loading-state">Loading details...</p>
        ) : (
          <MovieDetail movie={selected} onClose={() => setSelected(null)} />
        )}
      </div>
    </div>
  );
}

export default App;

