import { useState } from 'react';
import type { FormEvent } from 'react';

type Props = {
  onSearch: (query: string, type: string) => void;
  initialQuery?: string;
};

export const SearchBar = ({ onSearch, initialQuery = '' }: Props) => {
  const [query, setQuery] = useState(initialQuery);
  const [type, setType] = useState('all');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!query.trim()) return;
    onSearch(query.trim(), type);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search movies or series"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <select value={type} onChange={(event) => setType(event.target.value)}>
        <option value="all">All</option>
        <option value="movie">Movies</option>
        <option value="series">Series</option>
        <option value="episode">Episodes</option>
      </select>
      <button type="submit">Search</button>
    </form>
  );
};

