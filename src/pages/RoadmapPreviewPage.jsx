import React, { useState } from 'react';
import { TopicInspector } from '../components/TopicInspector';
import { AccordionItem } from '../components/AccordionItem';
import { CompactRoadmapCard } from '../components/CompactRoadmapCard';

// Dados usados como exemplos
const frontendRoadmapData = [
  {
    id: 1,
    title: 'Fundamentos de HTML',
    why: 'HTML é o esqueleto de toda página web. Dominá-lo é o primeiro e mais crucial passo para qualquer desenvolvedor front-end.',
    keyConcepts: ['Estrutura de Documento', 'Tags Semânticas', 'Formulários e Inputs', 'Acessibilidade Básica'],
    resources: [
      { label: 'HTML Crash Course for Absolute Beginners', url: '#', isSample: true },
      { label: 'MDN Web Docs: HTML Basics', url: '#', isSample: false },
      { label: 'FreeCodeCamp: HTML Full Course', url: '#', isSample: false },
    ]
  },
  {
    id: 2,
    title: 'Estilização com CSS',
    why: 'CSS dá vida e estilo ao esqueleto HTML. É a ferramenta para criar layouts, cores, fontes e animações, definindo a experiência visual do usuário.',
    keyConcepts: ['Seletores e Especificidade', 'Box Model', 'Flexbox', 'Grid Layout', 'Responsividade'],
    resources: [
      { label: 'CSS Crash Course for Absolute Beginners', url: '#', isSample: true },
      { label: 'A Complete Guide to Flexbox', url: '#', isSample: false },
      { label: 'MDN Web Docs: CSS First Steps', url: '#', isSample: false },
    ]
  },
  {
    id: 3,
    title: 'JavaScript ES6+',
    why: 'JavaScript adiciona interatividade e lógica às páginas. ES6+ introduz sintaxe moderna que torna o código mais limpo, eficiente e poderoso.',
    keyConcepts: ['Variáveis (let/const)', 'Arrow Functions', 'Promises e Async/Await', 'Módulos', 'Destructuring'],
    resources: [
        { label: 'JavaScript ES6 Crash Course', url: '#', isSample: true },
        { label: 'MDN: JavaScript Guide', url: '#', isSample: false },
        { label: 'Eloquent JavaScript, 3rd Edition', url: '#', isSample: false },
    ]
  },
];

export function RoadmapPreviewPage() {
  const [selectedTopic, setSelectedTopic] = useState(frontendRoadmapData[0]);

  return (
    <div className="w-full max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-8 px-8">
      
      <div className="flex-1 py-8">
        <h2 className="text-4xl font-bold mb-8 text-white">Roadmap: Desenvolvimento Front-End</h2>
        
        <div className="rounded-2xl bg-gray-800/50 border border-gray-700 p-8 flex items-center justify-center mb-12" style={{ minHeight: '70vh' }}>
          <div className="space-y-4 text-center">
            {frontendRoadmapData.map((topic) => (
              <div key={topic.id} className="flex flex-col items-center">
                <button
                  onClick={() => setSelectedTopic(topic)}
                  className={`px-6 py-3 rounded-lg border-2 transition-all duration-300 w-64
                    ${selectedTopic?.id === topic.id
                      ? 'bg-secondary text-gray-900 border-secondary shadow-lg shadow-secondary/20'
                      : 'bg-gray-800 border-gray-700 text-white hover:border-secondary'
                    }`}
                >
                  <span className="font-bold">{topic.title}</span>
                </button>
                {topic.id < frontendRoadmapData.length && <div className="w-0.5 h-12 bg-gray-700" />}
              </div>
            ))}
          </div>
        </div>

        {/* Seções de Conteúdo Adicional */}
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
          <TopicInspector topic={selectedTopic} />
        </div>
      </div>
    </div>
  );
}