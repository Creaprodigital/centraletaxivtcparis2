import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    const savedAuth = localStorage.getItem('adminAuth');
    return savedAuth ? JSON.parse(savedAuth) : { isAuthenticated: false, username: null };
  });

  const login = async (username, password) => {
    // Simulate network delay for realism
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (username === 'creaprodigital' && password === 'Azerty95*') {
      const newAuth = { isAuthenticated: true, username };
      setAuth(newAuth);
      localStorage.setItem('adminAuth', JSON.stringify(newAuth));
      return true;
    }
    return false;
  };

  const logout = () => {
    setAuth({ isAuthenticated: false, username: null });
    localStorage.removeItem('adminAuth');
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};