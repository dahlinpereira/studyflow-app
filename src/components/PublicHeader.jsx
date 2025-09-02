import { Search, Bell } from 'lucide-react';

export function PublicHeader() {
  const userName = "Usuário"; // Dado viria da autenticação
  const userLevel = 5;

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-800 bg-gray-900/80 px-10 py-4 backdrop-blur-sm">
      <div className="flex items-center gap-10">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <svg className="text-secondary" fill="none" height="28" viewBox="0 0 24 24" width="28" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            <path d="M2 12l10 5 10-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          </svg>
          <h1 className="text-xl font-bold text-white">StudyFlow</h1>
        </a>

        {/* Navegação Principal */}
        <nav className="hidden md:flex items-center gap-8">
          <a className="text-sm font-medium text-secondary border-b-2 border-secondary pb-1" href="#">Explorar</a>
          <a className="text-sm font-medium text-gray-400 hover:text-white transition-colors" href="#">Comunidade</a>
          <a className="text-sm font-medium text-gray-400 hover:text-white transition-colors" href="#">Recursos</a>
        </nav>
      </div>

      {/* Ações do Usuário */}
      <div className="flex items-center gap-4">
        <button className="text-gray-400 hover:text-white transition-colors">
          <Search size={22} />
        </button>
        <button className="relative text-gray-400 hover:text-white transition-colors">
          <Bell size={22} />
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-gray-700">
           <img
            src={`https://ui-avatars.com/api/?name=${userName.charAt(0)}S&background=2A4D8E&color=fff&bold=true`}
            alt="Avatar do usuário"
            className="w-10 h-10 rounded-full"
          />
        </div>
      </div>
    </header>
  );
}