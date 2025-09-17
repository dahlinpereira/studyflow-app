import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  // Se ainda estiver verificando a autenticação, não renderiza nada para evitar "pulos" na tela.
  if (loading) {
    return null; // Ou um componente de "Carregando..." global
  }

  // Se não estiver autenticado, redireciona para a página inicial.
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // Se estiver autenticado, renderiza a rota filha (Dashboard, etc.) através do Outlet.
  return <Outlet />;
}