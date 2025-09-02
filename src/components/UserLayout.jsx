import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function UserLayout({ children, title, subtitle }) {
  return (
    <div className="flex h-screen bg-gray-800 text-white">
      <Sidebar />
      <main className="flex-1 ml-72 overflow-y-auto"> 
        <div className="p-8">
          <Header title={title} subtitle={subtitle} />
          {children}
        </div>
      </main>
    </div>
  );
}