import React from "react";
import { Routes, Route, Navigate, Link, NavLink } from "react-router-dom";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { useAuth } from "./hooks/useAuth";
import ErrorBoundary from "./components/ErrorBoundary";

const PrivateRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

export default function App() {
  const active = (isActive: boolean) =>
    isActive ? "text-blue-600 font-semibold" : "text-gray-600";

  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen">
      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/products" className="font-bold text-xl">E-Commerce Lite</Link>
          <div className="space-x-4">
            <NavLink to="/products" className={({isActive})=> active(isActive)}>Products</NavLink>
            <NavLink to="/dashboard" className={({isActive})=> active(isActive)}>Dashboard</NavLink>
            {user ? (
              <>
                <span className="ml-2">Hi, {user.username}</span>
                <button onClick={() => logout()} className="ml-3 px-3 py-1 border rounded">
  Logout
</button>

              </>
            ) : (
              <NavLink to="/login" className={({isActive})=> active(isActive)}>Login</NavLink>
            )}
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-6">
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Navigate to="/products" replace />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } />
            <Route path="*" element={<div>Page not found</div>} />
          </Routes>
        </ErrorBoundary>
      </main>
    </div>
  );
}
