import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ allowedRoles = [] }) {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // if allowedRoles empty -> allow any logged in
  if (allowedRoles.length === 0) return <Outlet />;

  // map backend role "candidate" to our "candidate"
  if (allowedRoles.includes(user.role)) return <Outlet />;

  // else not allowed
  return <div className="text-center py-20">Access denied</div>;
}
