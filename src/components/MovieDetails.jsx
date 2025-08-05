import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMovie } from '../services/api';
import CommentSection from './CommentSection';

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await getMovie(id);
        setMovie(res.data);
      } catch (err) {
        console.error(err);
        alert("Error fetching movie.");
      }
    };
    fetchMovie();
  }, [id]);

  if (!movie) return <div className="container mt-5">Loading...</div>;

  return (
    <div className="container mt-5">
      <h2>{movie.title}</h2>
      <p><strong>Director:</strong> {movie.director}</p>
      <p><strong>Year:</strong> {movie.year}</p>
      <p><strong>Genre:</strong> {movie.genre}</p>
      <p><strong>Description:</strong> {movie.description}</p>

      <hr />

      <CommentSection movieId={movie._id} />
    </div>
  );
}
