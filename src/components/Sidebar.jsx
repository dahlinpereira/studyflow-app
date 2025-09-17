import { Link, NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ListTodo,
  BookCopy,
  BarChart3,
  Settings,
  Compass, // Novo ícone importado
} from 'lucide-react';

// NavItem agora usa NavLink para estilização de rota ativa (sem alterações)
const NavItem = ({ to, icon, label, end = false }) => (
  <NavLink
    to={to}
    end={end} // Prop 'end' para correspondência exata de URL
    className={({ isActive }) =>
      `flex items-center gap-4 px-4 py-3 rounded-lg font-medium transition-colors duration-200 ${
        isActive
          ? 'bg-secondary text-gray-900' // Estilo do item ativo
          : 'text-gray-400 hover:bg-gray-700 hover:text-white' // Estilo padrão
      }`
    }
  >
    {icon}
    <span>{label}</span>
  </NavLink>
);

export function Sidebar() {
  const Logo = () => (
    // O logo agora aponta para o dashboard, a "casa" do usuário
    <Link to="/dashboard" className="flex items-center gap-3 mb-10">
      <svg className="text-secondary" fill="none" height="32" viewBox="0 0 24 24" width="32" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
        <path d="M2 12l10 5 10-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
      </svg>
      <h1 className="text-2xl font-bold text-white">NexusEstudo</h1>
    </Link>
  );

  return (
    <aside className="w-72 h-screen bg-gray-900 p-6 flex flex-col fixed shadow-2xl">
      <Logo />
      <nav className="flex flex-col space-y-3 flex-grow">
        {/* Nova estrutura de navegação */}
        <NavItem to="/dashboard" icon={<LayoutDashboard size={22} />} label="Dashboard" end />
        <NavItem to="/" icon={<Compass size={22} />} label="Explorar Trilhas" />
        <NavItem to="/study-plan" icon={<ListTodo size={22} />} label="Plano de Estudos" />
        <NavItem to="/progress" icon={<BarChart3 size={22} />} label="Progresso" />
        <NavItem to="/library" icon={<BookCopy size={22} />} label="Histórico" />
      </nav>

      {/* Seção de configurações no final */}
      <div className="mt-auto">
        <NavItem to="/settings" icon={<Settings size={22} />} label="Configurações" />
      </div>
    </aside>
  );
}