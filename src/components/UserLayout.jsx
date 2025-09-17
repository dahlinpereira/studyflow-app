import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

// O Header agora é renderizado dentro de cada página específica,
// então o layout só precisa fornecer a Sidebar e o espaço para o conteúdo.
export function UserLayout() {
  return (
    <div className="flex h-screen bg-gray-800 text-white">
      <Sidebar />
      <main className="flex-1 ml-72 overflow-y-auto">
        {/* Outlet renderizará as rotas filhas (DashboardPage, StudyPlanPage, etc.) */}
        <Outlet />
      </main>
    </div>
  );
}
