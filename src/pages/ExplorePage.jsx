import React, { useState } from 'react';
import { RoadmapCard } from '../components/RoadmapCard';
import { CreateCustomRoadmap } from '../components/CreateCustomRoadmap';
import { Search, ChevronDown } from 'lucide-react';

const roadmapsData = {
  funcoes: [
    // ATUALIZAÇÃO: Adicionado o ID para o roadmap de Front-end
    { id: "dev-frontend", title: "Front-end", description: "Crie interfaces de usuário interativas e responsivas para a web.", iconName: "code", tags: [{text: 'Front-end', type: 'category'}, {text: 'Iniciante', type: 'level'}] },
    { title: "Back-end", description: "Construa a lógica do servidor, APIs e gerencie bancos de dados.", iconName: "server", tags: [{text: 'Back-end', type: 'category'}, {text: 'Intermediário', type: 'level'}] },
    { title: "DevOps", description: "Automatize a infraestrutura e os processos de desenvolvimento e entrega.", iconName: "bot", tags: [{text: 'Infra', type: 'category'}, {text: 'Avançado', type: 'level'}] },
    { title: "Full-Stack", description: "Domine o desenvolvimento do cliente e do servidor para criar aplicações completas.", iconName: "layers-3", tags: [{text: 'Full-Stack', type: 'category'}, {text: 'Avançado', type: 'level'}] },
    { title: "Análise de Dados", description: "Extraia insights valiosos e crie visualizações a partir de dados complexos.", iconName: "bar-chart", tags: [{text: 'Dados', type: 'category'}, {text: 'Intermediário', type: 'level'}] },
    { title: "Mobile", description: "Desenvolva aplicativos para dispositivos móveis iOS e Android.", iconName: "smartphone", tags: [{text: 'Mobile', type: 'category'}, {text: 'Intermediário', type: 'level'}] },
    { title: "Controle de Qualidade", description: "Garanta a qualidade e a confiabilidade do software através de testes automatizados.", iconName: "test-tube", tags: [{text: 'QA', type: 'category'}, {text: 'Iniciante', type: 'level'}] },
    { title: "Segurança Cibernética", description: "Proteja sistemas, redes e programas de ataques digitais.", iconName: "shield-check", tags: [{text: 'Segurança', type: 'category'}, {text: 'Avançado', type: 'level'}] },
    { title: "Design UX/UI", description: "Projete experiências de usuário intuitivas e interfaces visualmente atraentes.", iconName: "palette", tags: [{text: 'Design', type: 'category'}, {text: 'Iniciante', type: 'level'}] },
    { title: "Gerenciamento de Produto", description: "Lidere a visão, estratégia e desenvolvimento de produtos digitais.", iconName: "gantt-chart", tags: [{text: 'Produto', type: 'category'}, {text: 'Liderança', type: 'level'}] },
  ],
  habilidades: [
    { title: "SQL", description: "Domine a linguagem para gerenciar e consultar bancos de dados relacionais.", iconName: "database", tags: [{text: 'Dados', type: 'category'}, {text: 'Essencial', type: 'level'}] },
    { title: "React", description: "Crie interfaces de usuário modernas e reativas com a biblioteca mais popular.", iconName: "atom", tags: [{text: 'Front-end', type: 'category'}, {text: 'Avançado', type: 'level'}] },
    { title: "JavaScript", description: "A linguagem fundamental da web para interatividade no lado do cliente.", iconName: "file-json-2", tags: [{text: 'Core', type: 'category'}, {text: 'Essencial', type: 'level'}] },
    { title: "Node.js", description: "Execute JavaScript no lado do servidor para construir APIs rápidas e escaláveis.", iconName: "server", tags: [{text: 'Back-end', type: 'category'}, {text: 'Intermediário', type: 'level'}] },
    { title: "Python", description: "Uma linguagem versátil para desenvolvimento web, ciência de dados e automação.", iconName: "braces", tags: [{text: 'Back-end', type: 'category'}, {text: 'Intermediário', type: 'level'}] },
    { title: "System Design", description: "Aprenda os princípios para projetar arquiteturas de software robustas e escaláveis.", iconName: "network", tags: [{text: 'Arquitetura', type: 'category'}, {text: 'Avançado', type: 'level'}] },
    { title: "Java", description: "Uma linguagem robusta e consolidada para aplicações corporativas.", iconName: "coffee", tags: [{text: 'Back-end', type: 'category'}, {text: 'Avançado', type: 'level'}] },
    { title: "Git e GitHub", description: "Ferramentas essenciais para versionamento de código e trabalho colaborativo.", iconName: "git-merge", tags: [{text: 'Ferramentas', type: 'category'}, {text: 'Essencial', type: 'level'}] },
  ]
};

export function ExplorePage() {
  const [activeTab, setActiveTab] = useState('funcoes');

  return (
    <div className="w-full max-w-7xl mx-auto p-8">
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold tracking-tight text-white">Explore as Trilhas de Estudo</h1>
        <p className="mt-4 text-lg text-gray-400">Escolha um caminho testado pela comunidade ou crie sua própria jornada.</p>
      </div>
      
      <div className="flex flex-col sm:flex-row justify-between items-center border-b border-gray-700 mb-8">
        <nav className="flex gap-8 px-4">
          <button onClick={() => setActiveTab('funcoes')} className={`whitespace-nowrap border-b-2 -mb-px py-4 text-sm font-bold transition-colors ${activeTab === 'funcoes' ? 'border-secondary text-secondary' : 'border-transparent text-gray-400 hover:text-white'}`}>
            Baseado em Funções
          </button>
          <button onClick={() => setActiveTab('habilidades')} className={`whitespace-nowrap border-b-2 -mb-px py-4 text-sm font-bold transition-colors ${activeTab === 'habilidades' ? 'border-secondary text-secondary' : 'border-transparent text-gray-400 hover:text-white'}`}>
            Baseado em Habilidades
          </button>
        </nav>
        <div className="flex gap-4 py-2 sm:py-0">
          <button className="flex items-center gap-2 rounded-full border-2 border-gray-700 px-4 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 transition-colors">
            <span>Nível</span> <ChevronDown size={16} />
          </button>
          <button className="flex items-center gap-2 rounded-full border-2 border-gray-700 px-4 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 transition-colors">
            <span>Categoria</span> <ChevronDown size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {roadmapsData[activeTab].map((roadmap, index) => (
          <RoadmapCard key={index} {...roadmap} />
        ))}
      </div>

      <CreateCustomRoadmap />
    </div>
  );
}