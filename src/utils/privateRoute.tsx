import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

interface PrivateRouteProps {
  children: React.ReactElement;
}

/**
 * Komponen pembungkus route untuk halaman yang hanya bisa diakses oleh user login.
 * Jika user belum login, akan diarahkan ke halaman /login.
 */
const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    // Jika belum login → redirect ke login dengan menyimpan lokasi asal
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Jika sudah login → tampilkan halaman anak
  return children;
};

export default PrivateRoute;
