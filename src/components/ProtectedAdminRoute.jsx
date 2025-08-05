import React from 'react';
import { Navigate } from 'react-router-dom';
import { getToken } from '../utils/auth';
import { jwtDecode } from "jwt-decode";

export default function ProtectedAdminRoute({ children }) {
  const token = getToken();

  if (!token) return <Navigate to="/login" />;

  try {
    const decoded = jwtDecode(token);
    if (!decoded.isAdmin) return <Navigate to="/" />;
    return children;
  } catch (err) {
    return <Navigate to="/login" />;
  }
}
