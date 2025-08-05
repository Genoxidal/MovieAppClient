import React, { useEffect, useState } from 'react';
import { getMovies } from '../services/api';
import MovieCard from '../components/MovieCard';

export default function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const res = await getMovies();
      setMovies(res.data.movies);
    };
    fetch();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Movie Catalog</h2>
      <div className="row">
        {movies.map(movie => (
          <div className="col-md-4 mb-4" key={movie._id}>
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
}
