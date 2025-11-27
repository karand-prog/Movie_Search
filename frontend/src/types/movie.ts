export type MovieSummary = {
  imdbID: string;
  title: string;
  year: string;
  poster: string;
  type: string;
};

export type MovieDetail = MovieSummary & {
  plot: string;
  director: string;
  writer: string;
  actors: string;
  genre: string;
  runtime: string;
  ratings: Array<{ source: string; value: string }>;
  released: string;
  awards: string;
  imdbRating: string;
};

