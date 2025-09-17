import React from 'react';
import { Link } from 'react-router-dom';
import { Search, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext'; // Importa o hook

export function PublicHeader({ onLoginClick }) {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-800 bg-gray-900/80 px-10 py-4 backdrop-blur-sm">
      <div className="flex items-center gap-10">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <svg className="text-secondary" fill="none" height="28" viewBox="0 0 24 24" width="28" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            <path d="M2 12l10 5 10-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          </svg>
          <h1 className="text-xl font-bold text-white">NexusEstudo</h1>
        </Link>

        {/* Navegação Principal */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-secondary border-b-2 border-secondary pb-1">Explorar</Link>
          <a className="text-sm font-medium text-gray-400 hover:text-white transition-colors" href="#">Comunidade</a>
          <a className="text-sm font-medium text-gray-400 hover:text-white transition-colors" href="#">Recursos</a>
        </nav>
      </div>

      {/* Ações do Usuário (agora dinâmicas) */}
      <div className="flex items-center gap-4">
        <button className="text-gray-400 hover:text-white transition-colors">
          <Search size={22} />
        </button>
        <div className="pl-4 border-l border-gray-700">
           {isAuthenticated ? (
             // Se estiver autenticado, mostra avatar e botão de sair
             <div className="flex items-center gap-3">
                <Link to="/dashboard">
                    <img
                        src={`https://ui-avatars.com/api/?name=${user.name.replace(/\s/g, '+')}&background=2A4D8E&color=fff&bold=true`}
                        alt="Avatar do usuário"
                        className="w-10 h-10 rounded-full"
                    />
                </Link>
                <button 
                    onClick={logout}
                    className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-colors"
                    title="Sair"
                >
                    <LogOut size={20} />
                </button>
             </div>
           ) : (
             // Se não, mostra o botão para acessar
             <button 
                onClick={onLoginClick}
                className="text-sm font-bold bg-secondary text-gray-900 px-6 py-2 rounded-full hover:brightness-110 transition-transform transform hover:scale-105"
             >
                Acessar
             </button>
           )}
        </div>
      </div>
    </header>
  );
}