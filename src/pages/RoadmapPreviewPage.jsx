// src/pages/RoadmapPreviewPage.jsx
import React, { useState, useEffect, Component } from 'react';
import { useParams, Link } from 'react-router-dom';
import { frontendRoadmap } from '../data/frontendRoadmapData';
import { TopicInspector } from '../components/TopicInspector';
import { AccordionItem } from '../components/AccordionItem';
import { CompactRoadmapCard } from '../components/CompactRoadmapCard';
import { InteractiveRoadmap } from '../components/InteractiveRoadmap';

class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col h-screen items-center justify-center bg-gray-900 text-white">
          <h1 className="text-3xl font-bold">Ocorreu um erro</h1>
          <p className="text-gray-400 mt-2">Não foi possível carregar o roadmap. Tente novamente mais tarde.</p>
          <Link to="/" className="mt-6 px-6 py-2 bg-secondary text-gray-900 font-bold rounded-full">
            Voltar para a Exploração
          </Link>
        </div>
      );
    }
    return this.props.children;
  }
}

export function RoadmapPreviewPage() {
  const { roadmapId } = useParams();
  const roadmapData = roadmapId === frontendRoadmap.id ? frontendRoadmap : null;

  const [selectedModule, setSelectedModule] = useState(null);

  useEffect(() => {
    if (roadmapData && roadmapData.modules.length > 0) {
      setSelectedModule(roadmapData.modules[0]);
    }
  }, [roadmapData]);

  // Função para lidar com a seleção de um módulo ou tópico no mapa
  const handleModuleSelect = (moduleOrTopic) => {
    setSelectedModule(moduleOrTopic);
  };

  if (!roadmapData) {
    return (
      <div className="flex flex-col h-screen items-center justify-center bg-gray-900 text-white">
        <h1 className="text-3xl font-bold">Roadmap não encontrado</h1>
        <p className="text-gray-400 mt-2">O roadmap que você está procurando não existe.</p>
        <Link to="/" className="mt-6 px-6 py-2 bg-secondary text-gray-900 font-bold rounded-full">
          Voltar para a Exploração
        </Link>
      </div>
    );
  }
  
  const inspectorData = selectedModule ? {
      title: selectedModule.title,
      why: selectedModule.description,
      keyConcepts: selectedModule.topics.map(t => t.title),
      resources: [
        { label: 'Recurso de Exemplo 1', url: '#', isSample: true },
        { label: 'Apenas para Assinantes', url: '#', isSample: false }
      ]
  } : null;

  return (
    <div className="w-full max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-8 px-8">
      <div className="flex-1 py-8">
        <h2 className="text-4xl font-bold mb-8 text-white">Roadmap: {roadmapData.title}</h2>
        
        <div className="mb-12" style={{ height: '70vh' }}>
          <ErrorBoundary>
            <InteractiveRoadmap 
              roadmapData={roadmapData}
              onModuleSelect={handleModuleSelect}
              selectedModuleId={selectedModule?.id}
            />
          </ErrorBoundary>
        </div>

        {/* Seções de Conteúdo Adicional (preservadas) */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-secondary mb-4">Profissões Relacionadas</h3>
          <div className="border-t border-gray-700">
            <AccordionItem title="Desenvolvedor(a) Front-end"><p>Cria a parte visual e interativa de sites e aplicações web.</p></AccordionItem>
            <AccordionItem title="Engenheiro(a) de UI/UX"><p>Foca na experiência do usuário, combinando design e técnica.</p></AccordionItem>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-xl font-bold text-secondary mb-4">Perguntas Frequentes</h3>
          <div className="border-t border-gray-700">
            <AccordionItem title="Preciso saber matemática para ser dev front-end?"><p>Para a maioria das vagas, a matemática necessária é a do nível básico.</p></AccordionItem>
            <AccordionItem title="Quanto tempo leva para conseguir o primeiro emprego?"><p>Varia, mas um estudante dedicado pode estar pronto em 6 a 12 meses.</p></AccordionItem>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-secondary mb-6">Roadmaps Relacionados</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CompactRoadmapCard title="Design UX/UI" description="Aprenda os fundamentos do design e interface." iconName="palette" />
            <CompactRoadmapCard title="Back-end" description="Construa a lógica do servidor, APIs e bancos de dados." iconName="server" />
          </div>
        </div>
      </div>

      <div className="hidden lg:block w-[400px] flex-shrink-0">
        <div className="sticky top-0">
          <TopicInspector topic={inspectorData} />
        </div>
      </div>
    </div>
  );
}