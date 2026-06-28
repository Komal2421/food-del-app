import { useState } from "react";
import { AuthContext } from "./AuthContext";
import { API_URL } from "../config";

const AuthProvider = (props) => {
  const [token, setToken] = useState(() => localStorage.getItem("adminToken") || "");
  const [admin, setAdmin] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("admin")) || null;
    } catch {
      return null;
    }
  });

  const login = (newToken, newAdmin) => {
    setToken(newToken);
    setAdmin(newAdmin);
    localStorage.setItem("adminToken", newToken);
    localStorage.setItem("admin", JSON.stringify(newAdmin));
  };

  const logout = () => {
    setToken("");
    setAdmin(null);
    localStorage.removeItem("adminToken");
    localStorage.removeItem("admin");
  };

  const value = { url: API_URL, token, admin, login, logout };

  return <AuthContext.Provider value={value}>{props.children}</AuthContext.Provider>;
};

export default AuthProvider;
