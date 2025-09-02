import { PublicHeader } from './PublicHeader';

export function PublicLayout({ children }) {
  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white">
      <PublicHeader />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}