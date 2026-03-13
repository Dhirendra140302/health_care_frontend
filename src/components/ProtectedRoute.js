import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, requiredRole }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // TODO: Decode JWT to verify role if requiredRole is specified
  // For now, just check if token exists

  return children;
}

export default ProtectedRoute;
