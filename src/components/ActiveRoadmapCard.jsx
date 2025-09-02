import React from 'react';
import { ArrowRight } from 'lucide-react';

// Sub-componente para a barra de progresso
const ProgressBar = ({ percentage }) => (
  <div className="mb-4">
    <div className="flex justify-between items-center mb-1">
      <span className="text-sm font-medium text-gray-400">Progresso Geral</span>
      <span className="text-sm font-bold text-secondary">{percentage}%</span>
    </div>
    <div className="w-full bg-gray-700 rounded-full h-2.5">
      <div 
        className="bg-secondary h-2.5 rounded-full transition-all duration-500" 
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  </div>
);

export function ActiveRoadmapCard({ roadmap }) {
  return (
    <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/50 rounded-2xl p-8 shadow-lg">
      <div className="flex flex-col md:flex-row gap-8 items-center">
        {/* Seção de Texto */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-400 mb-2">Meu Roadmap Ativo</h3>
          <h2 className="text-4xl font-bold text-white mb-4">{roadmap.title}</h2>
          <ProgressBar percentage={roadmap.progress} />
          <p className="text-lg text-gray-400 mb-6">
            Próxima tarefa: <span className="text-white font-semibold">{roadmap.nextTask}</span>
          </p>
          <button className="bg-secondary flex items-center justify-center gap-2 hover:bg-green-400 text-gray-900 font-bold py-3 px-8 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg shadow-green-500/20">
            <span>INICIAR SESSÃO DE ESTUDO</span>
            <ArrowRight size={20} />
          </button>
        </div>
        
        {/* Seção da Imagem (Miniatura do Roadmap) */}
        <div className="flex-shrink-0 w-full md:w-80 h-48 bg-gray-700 rounded-lg p-2 border border-gray-600">
           {/* A imagem real do roadmap virá aqui. Usando um placeholder por enquanto. */}
          <img 
            alt={`Miniatura do roadmap ${roadmap.title}`} 
            className="w-full h-full object-contain rounded-md" 
            src={roadmap.thumbnailUrl} // Propriedade para a URL da imagem
          />
        </div>
      </div>
    </div>
  );
}