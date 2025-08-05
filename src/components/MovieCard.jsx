import React from 'react';
import { Link } from 'react-router-dom';

export default function MovieCard({ movie }) {
  return (
    <div className="card h-100">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{movie.title}</h5>
        <p className="card-text"><strong>Director:</strong> {movie.director}</p>
        <p className="card-text"><strong>Year:</strong> {movie.year}</p>
        <p className="card-text"><strong>Genre:</strong> {movie.genre}</p>
        <div className="mt-auto">
          <Link to={`/movie/${movie._id}`} className="btn btn-outline-primary w-100">View Movie</Link>
        </div>
      </div>
    </div>
  );
}
