import React from 'react';
import { Upload, PlusSquare } from 'lucide-react';

export function CreateCustomRoadmap() {
  return (
    <div className="text-center bg-gray-800/40 border border-dashed border-gray-600 rounded-2xl p-8 mt-12">
      <h2 className="text-3xl font-bold text-white mb-2">Sua Jornada, Suas Regras</h2>
      <p className="text-gray-400 mb-6">Não encontrou o que procurava? Crie seu próprio caminho para o sucesso.</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button className="flex w-full sm:w-auto items-center justify-center gap-2 bg-secondary text-gray-900 font-bold py-3 px-6 rounded-full text-base transition-all transform hover:scale-105">
          <Upload size={20} />
          <span>Criar com Arquivo de Ementa</span>
        </button>
        <button className="flex w-full sm:w-auto items-center justify-center gap-2 bg-gray-700 text-gray-400 font-bold py-3 px-6 rounded-full text-base transition-colors hover:bg-gray-600 hover:text-white cursor-not-allowed opacity-60" disabled>
          <PlusSquare size={20} />
          <span>Criar do Zero (Em Breve)</span>
        </button>
      </div>
    </div>
  );
}