import { createContext, useContext, useMemo, useState } from "react";
import { api } from "../api/client.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("job_tracker_token"));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("job_tracker_user");
    return saved ? JSON.parse(saved) : null;
  });

  const persistSession = (session) => {
    localStorage.setItem("job_tracker_token", session.token);
    localStorage.setItem("job_tracker_user", JSON.stringify(session.user));
    setToken(session.token);
    setUser(session.user);
  };

  const login = async (payload) => {
    const { data } = await api.post("/auth/login", payload);
    persistSession(data);
  };

  const signup = async (payload) => {
    const { data } = await api.post("/auth/signup", payload);
    persistSession(data);
  };

  const logout = () => {
    localStorage.removeItem("job_tracker_token");
    localStorage.removeItem("job_tracker_user");
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({ token, user, isAuthenticated: Boolean(token), login, signup, logout }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
