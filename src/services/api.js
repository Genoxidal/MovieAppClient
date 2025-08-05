import axios from 'axios';
import { getToken } from '../utils/auth';

const API = axios.create({
  baseURL: 'https://movieapp-api-lms1.onrender.com/',
});

// https://movieapp-api-lms1.onrender.com/
// http://localhost:4000

API.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const register = (data) => API.post('/users/register', data);
export const login = (data) => API.post('/users/login', data);

// Movies
export const getMovies = () => API.get('/movies/getMovies');
export const getMovie = (id) => API.get(`/movies/getMovie/${id}`);
export const addMovie = (data) => API.post('/movies/addMovie', data);
export const updateMovie = (id, data) => API.patch(`/movies/updateMovie/${id}`, data);
export const deleteMovie = (id) => API.delete(`/movies/deleteMovie/${id}`);

// Comments
export const addComment = (id, data) => API.patch(`/movies/addComment/${id}`, data);
export const getComments = (id) => API.get(`/movies/getComments/${id}`);
