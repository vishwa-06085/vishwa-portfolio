import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { authApi } from "@/lib/api";

interface AuthContextType {
  isAuthenticated: boolean;
  username: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("cms_token");
    if (!token) { setLoading(false); return; }
    authApi.me()
      .then((data) => { setIsAuthenticated(true); setUsername(data.username); })
      .catch(() => localStorage.removeItem("cms_token"))
      .finally(() => setLoading(false));
  }, []);

  async function login(username: string, password: string) {
    const data = await authApi.login(username, password);
    localStorage.setItem("cms_token", data.token);
    setIsAuthenticated(true);
    setUsername(data.username);
  }

  function logout() {
    localStorage.removeItem("cms_token");
    setIsAuthenticated(false);
    setUsername(null);
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, username, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
