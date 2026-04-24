"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("ub-clothing_user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const signup = async (name: string, email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem("ub-clothing_users") || "[]");
    const exists = users.find((u: { email: string }) => u.email === email);
    if (exists) return { success: false, message: "Email already registered." };

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("ub-clothing_users", JSON.stringify(users));
    localStorage.setItem("ub-clothing_user", JSON.stringify({ name, email }));
    setUser({ name, email });
    return { success: true, message: "Account created successfully." };
  };

  const login = async (email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem("ub-clothing_users") || "[]");
    const found = users.find(
      (u: { email: string; password: string }) =>
        u.email === email && u.password === password
    );
    if (!found) return { success: false, message: "Invalid email or password." };
    localStorage.setItem("ub-clothing_user", JSON.stringify({ name: found.name, email: found.email }));
    setUser({ name: found.name, email: found.email });
    return { success: true, message: "Welcome back!" };
  };

  const logout = () => {
    localStorage.removeItem("ub-clothing_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}