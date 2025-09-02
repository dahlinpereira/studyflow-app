import React from 'react';
import { ArrowRight, Check, Lock } from 'lucide-react';

const ResourceItem = ({ resource }) => {
  if (resource.isSample) {
    return (
      <a href={resource.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between py-3 group">
        <span className="text-sm text-gray-400 group-hover:text-white transition-colors">{resource.label}</span>
        <ArrowRight size={16} className="text-gray-500 group-hover:text-white transition-colors" />
      </a>
    );
  }
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-sm text-gray-600 line-through italic">{resource.label}</span>
      <Lock size={16} className="text-gray-600" />
    </div>
  );
};

export function TopicInspector({ topic }) {
  return (
    <div className="bg-gray-800/50 h-full flex flex-col">
      {!topic && (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500">Selecione um tópico no roadmap.</p>
        </div>
      )}
      {topic && (
        <>
          <div className="flex-1 p-8 overflow-y-auto">
            <h3 className="text-3xl font-bold mb-6 text-white">{topic.title}</h3>
            <div className="space-y-8">
              <div>
                <h4 className="text-lg font-bold mb-2 text-secondary">Por que aprender?</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{topic.why}</p>
              </div>
              <div>
                <h4 className="text-lg font-bold mb-3 text-secondary">Conceitos-Chave</h4>
                <ul className="space-y-3">
                  {topic.keyConcepts.map((concept, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="flex-shrink-0 flex items-center justify-center size-5 rounded-full bg-secondary/20">
                        <Check size={12} className="text-secondary" />
                      </div>
                      <span className="text-sm text-gray-200">{concept}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-bold mb-3 text-secondary">Recursos Recomendados</h4>
                <div className="divide-y divide-gray-700">
                  {topic.resources.map((resource, index) => (
                    <ResourceItem key={index} resource={resource} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Este é o rodapé que ficará sempre visível no final da coluna */}
          <div className="p-6 border-t border-gray-700 bg-gray-800/80 backdrop-blur-sm flex-shrink-0">
            <button className="w-full flex items-center justify-center rounded-full h-12 px-6 bg-secondary text-gray-900 text-base font-bold hover:brightness-110 transition-all transform hover:scale-105">
              <span>Escolher este Roadmap</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}