import React, { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminName, setAdminName] = useState("");

  const login = (name) => {
    setIsAdmin(true);
    setAdminName(name);
  };

  const logout = () => {
    setIsAdmin(false);
    setAdminName("");
  };

  return (
    <AuthContext.Provider value={{ isAdmin, adminName, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
