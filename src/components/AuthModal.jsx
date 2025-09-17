import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext'; // 1. Importa o hook de autenticação

export function AuthModal({ isOpen, onClose }) {
  const [view, setView] = useState('login');
  
  // 2. Adiciona estado para os campos do formulário
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();

  if (!isOpen) return null;

  // 3. Cria a função para lidar com a submissão do formulário
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      onClose(); // Fecha o modal após o login
    } catch (error) {
      console.error("Falha no login:", error);
      // Futuramente, podemos adicionar um toast de erro aqui
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 rounded-2xl shadow-lg p-8 w-full max-w-md m-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-1">
          <h2 className="text-2xl font-bold text-white">
            {view === 'login' ? 'Bem-vindo de volta!' : 'Crie sua conta'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>
        <p className="text-gray-400 mb-6 text-sm">
          {view === 'login' ? 'Faça login para continuar sua jornada.' : 'Comece a organizar seus estudos hoje.'}
        </p>

        {/* Formulário de Login */}
        {view === 'login' && (
          // 4. Conecta a função handleSubmit ao formulário
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">Email</label>
              <input 
                type="email" 
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-secondary focus:border-secondary" 
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">Senha</label>
              <input 
                type="password" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-secondary focus:border-secondary" 
              />
            </div>

            <div className="text-right">
                <a href="#" className="text-sm text-secondary hover:underline">Esqueceu sua senha?</a>
            </div>

            <div className="pt-2">
              <button type="submit" className="w-full py-3 text-sm font-bold text-gray-900 bg-secondary hover:brightness-110 rounded-lg">
                Entrar
              </button>
            </div>
            <p className="text-center text-sm text-gray-400 pt-2">
              Não tem conta?{' '}
              <button 
                type="button" 
                onClick={() => setView('register')} 
                className="font-bold text-secondary hover:underline"
              >
                Cadastre-se
              </button>
            </p>
          </form>
        )}

        {/* Formulário de Cadastro (permanece não funcional por enquanto) */}
        {view === 'register' && (
          <form className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">Nome Completo</label>
              <input 
                type="text" 
                placeholder="Seu nome"
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-secondary focus:border-secondary" 
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">Email</label>
              <input 
                type="email" 
                placeholder="seu@email.com"
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-secondary focus:border-secondary" 
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">Senha</label>
              <input 
                type="password" 
                placeholder="Crie uma senha forte"
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-secondary focus:border-secondary" 
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">Confirmar Senha</label>
              <input 
                type="password" 
                placeholder="Repita sua senha"
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-secondary focus:border-secondary" 
              />
            </div>
            <div className="pt-4">
              <button type="submit" className="w-full py-3 text-sm font-bold text-gray-900 bg-secondary hover:brightness-110 rounded-lg">
                Criar Conta
              </button>
            </div>
             <p className="text-center text-sm text-gray-400 pt-2">
              Já tem conta?{' '}
              <button 
                type="button" 
                onClick={() => setView('login')} 
                className="font-bold text-secondary hover:underline"
              >
                Entre
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}