"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

export type Role = "guest" | "student" | "admin";

export interface User {
  id: string;       // stable unique ID derived from email
  name: string;
  email: string;
  role: Role;
  exchangeCount: number; // tracks completed exchanges for certificate engine
}

interface AuthContextType {
  user: User | null;
  role: Role;
  login: (name: string, email: string, isCoordinator: boolean) => { success: boolean; error?: string };
  logout: () => void;
  incrementExchangeCount: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_KEY = "recycle-auth-v2";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    try {
      const saved = localStorage.getItem(AUTH_KEY);
      if (saved) setUser(JSON.parse(saved));
    } catch {}
  }, []);

  const login = useCallback((name: string, email: string, isCoordinator: boolean): { success: boolean; error?: string } => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@aec\.ac\.in$/;
    if (!emailRegex.test(email)) {
      return { success: false, error: "Only @aec.ac.in institutional emails are allowed." };
    }

    // Derive a stable ID from email (simple hash-like approach)
    const id = email.toLowerCase().replace(/[^a-z0-9]/g, "-");

    const newUser: User = {
      id,
      name,
      email,
      role: isCoordinator ? "admin" : "student",
      exchangeCount: 0,
    };
    setUser(newUser);
    localStorage.setItem(AUTH_KEY, JSON.stringify(newUser));
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(AUTH_KEY);
    router.push("/");
  }, [router]);

  const incrementExchangeCount = useCallback(() => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, exchangeCount: prev.exchangeCount + 1 };
      localStorage.setItem(AUTH_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, role: user?.role ?? "guest", login, logout, incrementExchangeCount }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
