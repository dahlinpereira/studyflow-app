import { Search, Bell, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext'; // Importa o hook de autenticação

export function Header({ title, subtitle }) {
  // Acessa os dados do usuário e a função de logout do contexto
  const { user, logout } = useAuth();

  // Dados de gamificação (permanecem como exemplo por enquanto)
  const userLevel = 5;
  const currentUserXP = 150;
  const nextLevelXP = 200;
  const xpToNextLevel = nextLevelXP - currentUserXP;

  // Usa o nome do usuário do contexto, ou um fallback caso não exista
  const userName = user ? user.name : "Usuário";

  return (
    <header className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
      <div>
        <h2 className="text-3xl font-bold text-white">{title}</h2>
        <p className="text-lg text-gray-400">{subtitle}</p>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <button className="text-gray-400 hover:text-white transition-colors">
          <Search size={22} />
        </button>
        <button className="relative text-gray-400 hover:text-white transition-colors">
          <Bell size={22} />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
          </span>
        </button>
        <div className="flex items-center gap-3">
          <img
            src={`https://ui-avatars.com/api/?name=${userName.replace(/\s/g, '+')}&background=2A4D8E&color=fff&bold=true`}
            alt="Avatar do usuário"
            className="w-12 h-12 rounded-full border-2 border-gray-700"
          />
          <div>
            <div className='flex items-center gap-2'>
                <p className="font-semibold text-white">{userName}</p>
                <span className="text-sm font-medium text-secondary bg-secondary/10 px-2 py-0.5 rounded-full">
                    Level {userLevel}
                </span>
            </div>
            <p className="text-xs text-gray-400 mt-1">{xpToNextLevel} XP para o próximo nível</p>
          </div>
        </div>
        {/* Botão de Logout */}
        <button 
            onClick={logout}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-colors"
            title="Sair"
        >
            <LogOut size={22} />
        </button>
      </div>
    </header>
  );
}