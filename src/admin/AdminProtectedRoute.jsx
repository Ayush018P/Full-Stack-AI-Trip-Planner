import React from 'react';
import { Navigate } from 'react-router-dom';

// Yeh component 'children' (yaani AdminPage) ko lega
function AdminProtectedRoute({ children }) {
  
  // 1. localStorage se user ko get karega
  const user = JSON.parse(localStorage.getItem('user'));
  
  // 2. .env file se admin email ko get karega
  const adminEmail = import.meta.env.VITE_ADMIN_EMAIL;

  // 3. Check karega ki user logged in hai aur kya email match hota hai
  if (user && user.email === adminEmail) {
    // Agar haan, toh page (children) ko load karega
    return children;
  }

  // 4. Agar nahi, toh homepage par redirect kar dega
  return <Navigate to="/" replace />;
}

export default AdminProtectedRoute;