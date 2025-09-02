import React from 'react';
import { ActiveRoadmapCard } from '../components/ActiveRoadmapCard';
import { StatCard } from '../components/StatCard';
import { CheckSquare, Clock, Award, BarChartHorizontal } from 'lucide-react';

// Dados de exemplo que virão do backend
const activeRoadmapData = {
  title: "Trilha Full Stack",
  progress: 75,
  nextTask: "Módulo 3 - Dominando React",
  thumbnailUrl: "https://via.placeholder.com/300x200.png?text=Miniatura+Roadmap" // URL da miniatura
};

export function DashboardPage() {
  return (
    <div className="space-y-10">
      <ActiveRoadmapCard roadmap={activeRoadmapData} />
      
      <div>
        <h3 className="text-2xl font-bold text-white mb-6">Resumo do seu Progresso</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard 
            icon={<CheckSquare className="text-secondary" size={32} />} 
            value="12" 
            label="Tarefas Concluídas" 
          />
          <StatCard 
            icon={<Clock className="text-secondary" size={32} />} 
            value="25" 
            label="Horas de Estudo"
            unit="h"
          />
          <StatCard 
            icon={<Award className="text-secondary" size={32} />} 
            value="8" 
            label="Conquistas" 
          />
        </div>
        <div className="flex justify-center mt-8">
            <button className="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-full transition-colors">
                <BarChartHorizontal size={20} />
                <span>Ver Relatório Completo</span>
            </button>
        </div>
      </div>
    </div>
  );
}