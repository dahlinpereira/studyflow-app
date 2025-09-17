import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // Hook para navegação

  useEffect(() => {
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    console.log("Tentativa de login com:", { email, password });
    
    const mockUser = {
      name: 'Usuário Nexus',
      email: email,
    };
    setUser(mockUser);

    // Após o login, navega para o dashboard
    navigate('/dashboard');
  };

  const logout = () => {
    setUser(null);
    // Após o logout, navega para a página inicial
    navigate('/');
  };

  const value = {
    isAuthenticated: !!user,
    user,
    login,
    logout,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  return useContext(AuthContext);
};