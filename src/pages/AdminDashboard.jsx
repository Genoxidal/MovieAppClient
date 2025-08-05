import React, { useEffect, useState } from 'react';
import { getMovies, deleteMovie, addMovie, updateMovie } from '../services/api';
import { getToken } from '../utils/auth';
import { jwtDecode } from "jwt-decode";

export default function AdminDashboard() {
  const [movies, setMovies] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    director: '',
    year: '',
    description: '',
    genre: ''
  });
  const [editingId, setEditingId] = useState(null);

  const fetchMovies = async () => {
    const res = await getMovies();
    setMovies(res.data.movies);
  };

  useEffect(() => {
    const token = getToken();
    if (token) {
      const decoded = jwtDecode(token);
      if (!decoded.isAdmin) {
        alert("Access denied: Admins only");
        window.location.href = '/';
      }
    } else {
      alert("Please login first.");
      window.location.href = '/login';
    }

    fetchMovies();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddOrUpdate = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateMovie(editingId, formData);
        alert("Movie updated.");
      } else {
        await addMovie(formData);
        alert("Movie added.");
      }
      setFormData({ title: '', director: '', year: '', description: '', genre: '' });
      setEditingId(null);
      fetchMovies();
    } catch (err) {
      console.error(err);
      alert("Action failed.");
    }
  };

  const handleEdit = (movie) => {
    setEditingId(movie._id);
    setFormData({
      title: movie.title,
      director: movie.director,
      year: movie.year,
      description: movie.description,
      genre: movie.genre
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await deleteMovie(id);
      fetchMovies();
    }
  };

  return (
    <div className="container mt-5">
      <h2>Admin Dashboard</h2>

      <form onSubmit={handleAddOrUpdate} className="mb-4">
        <div className="row">
          {['title', 'director', 'year', 'description', 'genre'].map((field, idx) => (
            <div className="col-md-4 mb-2" key={idx}>
              <input
                type={field === 'year' ? 'number' : 'text'}
                name={field}
                className="form-control"
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={formData[field]}
                onChange={handleChange}
              />
            </div>
          ))}
        </div>
        <button id="addMovie" type="submit" className="btn btn-dark">
          {editingId ? "Update Movie" : "Add Movie"}
        </button>
      </form>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Title</th>
            <th>Director</th>
            <th>Year</th>
            <th>Genre</th>
            <th colSpan="2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {movies.map(movie => (
            <tr key={movie._id}>
              <td>{movie.title}</td>
              <td>{movie.director}</td>
              <td>{movie.year}</td>
              <td>{movie.genre}</td>
              <td>
                <button className="btn btn-sm btn-primary" onClick={() => handleEdit(movie)}>Edit</button>
              </td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(movie._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
