import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { PublicHeader } from './PublicHeader';
import { AuthModal } from './AuthModal';

export function PublicLayout() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white">
      <PublicHeader onLoginClick={() => setIsAuthModalOpen(true)} />
      
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </div>
  );
}