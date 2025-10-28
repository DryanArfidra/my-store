import React, { createContext, useState, useContext, useEffect } from "react";

type User = { username: string } | null;

type AuthContextType = {
  user: User;
  login: (username: string, cb?: () => void) => void;
  logout: (cb?: () => void) => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(() => {
    const raw = localStorage.getItem("app_user");
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem("app_user", JSON.stringify(user));
    else localStorage.removeItem("app_user");
  }, [user]);

  const login = (username: string, cb?: () => void) => {
    // simple simulated login
    const u = { username };
    setUser(u);
    cb?.();
  };

  const logout = (cb?: () => void) => {
    setUser(null);
    cb?.();
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuthContext must be used inside AuthProvider");
  return ctx;
};
