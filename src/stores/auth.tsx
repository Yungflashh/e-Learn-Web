import React, { createContext, useContext, useEffect, useState } from "react";
import { currentUser, login as apiLogin, logout as apiLogout, signup as apiSignup } from "../services/mockApi";
import type { User } from "../types/types";

type AuthContextType = {
  user: User | null;
  loading: boolean;
  signup: (email: string, password: string, name?: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const u = currentUser();
    setUser(u);
    setLoading(false);
  }, []);

  async function signup(email: string, password: string, name?: string) {
    setLoading(true);
    try {
      const res = await apiSignup(email, password, name);
      setUser(res.user);
    } finally {
      setLoading(false);
    }
  }

  async function login(email: string, password: string) {
    setLoading(true);
    try {
      const res = await apiLogin(email, password);
      setUser(res.user);
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    apiLogout();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
