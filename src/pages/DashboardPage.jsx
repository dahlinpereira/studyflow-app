import React from 'react';
import { Header } from '../components/Header';
import { ActiveRoadmapCard } from '../components/ActiveRoadmapCard';
import { StatCard } from '../components/StatCard';
import { CheckSquare, Clock, Award, BarChartHorizontal } from 'lucide-react';

const activeRoadmapData = {
  title: "Trilha Full Stack",
  progress: 75,
  nextTask: "Módulo 3 - Dominando React",
  thumbnailUrl: "https://via.placeholder.com/300x200.png?text=Miniatura+Roadmap"
};

export function DashboardPage() {
  return (
    <div className="p-8">
        <Header title="Dashboard" subtitle="Bem-vindo de volta!" />

        {/* O espaçamento principal foi ligeiramente reduzido */}
        <div className="space-y-8 mt-6"> 
            <ActiveRoadmapCard roadmap={activeRoadmapData} />
            
            <div>
                {/* A margem inferior do título foi ajustada */}
                <h3 className="text-2xl font-bold text-white mb-5">Resumo do seu Progresso</h3>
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
                {/* A margem superior do botão foi ajustada */}
                <div className="flex justify-center mt-6">
                    <button className="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-full transition-colors">
                        <BarChartHorizontal size={20} />
                        <span>Ver Relatório Completo</span>
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
}
