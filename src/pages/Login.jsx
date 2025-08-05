import React, { useEffect, useState } from 'react';
import { login } from '../services/api';
import { setToken, getToken } from '../utils/auth';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const token = getToken();
    if (token) {
      const decoded = jwtDecode(token);
      navigate(decoded.isAdmin ? '/admin' : '/');
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(formData);
      setToken(res.data.access);
      const decoded = jwtDecode(res.data.access);
      alert("Login successful");
      navigate(decoded.isAdmin ? '/admin' : '/');
    } catch (error) {
      alert('Login failed');
    }
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="w-50">
        <div className="mb-3">
          <label>Email</label>
          <input type="email" name="email" className="form-control" required onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input type="password" name="password" className="form-control" required onChange={handleChange} />
        </div>
        <button type="submit" className="btn btn-success">Login</button>
      </form>
    </div>
  );
}
