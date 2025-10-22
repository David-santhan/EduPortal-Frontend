// src/Components/ProtectedRoute.js
import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

function ProtectedRoute({ allowedRoles, children }) {
  const { auth } = useContext(AuthContext);

  // Redirect if no token or role is not allowed
  if (!auth?.token || !allowedRoles.includes(auth.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
