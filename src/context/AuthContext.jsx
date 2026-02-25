import React, { createContext, useContext, useState, useEffect } from 'react';
import { USERS } from '../data/mockData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for existing session
    const savedUser = localStorage.getItem('prohire_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock login logic
    let foundUser = USERS.find(u => u.email === email);
    
    if (!foundUser) {
      // If not found, create a temporary user for the session
      foundUser = {
        id: `u-${Date.now()}`,
        name: email.split('@')[0],
        email: email,
        role: 'user',
        avatar: `https://picsum.photos/seed/${email}/100/100`
      };
    }

    setUser(foundUser);
    localStorage.setItem('prohire_user', JSON.stringify(foundUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('prohire_user');
  };

  const register = (userData) => {
    const newUser = { ...userData, id: `u${Date.now()}`, role: 'user' };
    setUser(newUser);
    localStorage.setItem('prohire_user', JSON.stringify(newUser));
    return { success: true };
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
