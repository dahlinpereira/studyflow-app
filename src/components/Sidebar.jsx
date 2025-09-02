import {
  LayoutDashboard,
  ListTodo,
  BookCopy,
  BarChart3,
  Settings,
} from 'lucide-react';

// Sub-componente para os itens de navegação, para manter o código limpo
const NavItem = ({ icon, label, active = false }) => (
  <a
    href="#"
    className={`flex items-center gap-4 px-4 py-3 rounded-lg font-medium transition-colors duration-200 ${
      active
        ? 'bg-secondary text-gray-900' // Estilo do item ativo
        : 'text-gray-400 hover:bg-gray-700 hover:text-white' // Estilo padrão
    }`}
  >
    {icon}
    <span>{label}</span>
  </a>
);

export function Sidebar() {
  const Logo = () => (
    <div className="flex items-center gap-3 mb-10">
      {/* Substituir este SVG pelo logo oficial */}
      <svg className="text-secondary" fill="none" height="32" viewBox="0 0 24 24" width="32" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
        <path d="M2 12l10 5 10-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
      </svg>
      <h1 className="text-2xl font-bold text-white">StudyFlow</h1>
    </div>
  );

  return (
    <aside className="w-72 h-screen bg-gray-900 p-6 flex flex-col fixed shadow-2xl">
      <Logo />
      <nav className="flex flex-col space-y-3">
        <NavItem icon={<LayoutDashboard size={22} />} label="Dashboard" active />
        <NavItem icon={<ListTodo size={22} />} label="Meus Roadmaps" />
        <NavItem icon={<BookCopy size={22} />} label="Biblioteca (Histórico)" />
        <NavItem icon={<BarChart3 size={22} />} label="Progresso" />
        <NavItem icon={<Settings size={22} />} label="Configurações" />
      </nav>
    </aside>
  );
}