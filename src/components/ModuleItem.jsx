// src/components/ModuleItem.jsx

import React, { useState } from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { ChevronDown, Plus } from 'lucide-react';
import { TopicItem } from './TopicItem';
import ReactMarkdown from 'react-markdown';

// ATUALIZAÇÃO: Recebendo a prop roadmapId
export function ModuleItem({ roadmapId, moduleData, moduleNumber, onToggleTopic, onDeleteTopic, isAddingTopic, onSetAddingTopicModule, onAddTopic, editingTopicId, onShowEditTopic, onEditTopic }) {
  const [newTopicTitle, setNewTopicTitle] = useState('');

  const completedTopics = moduleData.topics.filter(t => t.completed).length;
  const totalTopics = moduleData.topics.length;
  const progress = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
  
  const topicIds = moduleData.topics.map(topic => topic.id);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onAddTopic(moduleData.id, newTopicTitle);
    setNewTopicTitle('');
  };

  return (
    <div className="relative pl-12 pb-12 timeline-item">
      <div className="absolute left-0 top-0 flex size-10 items-center justify-center rounded-full bg-gray-800 ring-8 ring-gray-900/30 font-bold text-secondary">
        {moduleNumber}
      </div>
      
      <div className="rounded-xl bg-gray-900/30 shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-black/20 hover:-translate-y-1">
        <details className="group">
          <summary className="flex items-center justify-between list-none p-6 cursor-pointer">
            <div className="flex flex-col">
              <h3 className="text-lg font-bold text-white">{moduleData.title}</h3>
              <div className="mt-2 flex items-center gap-3">
                <div className="w-48 h-2 rounded-full bg-gray-700">
                  <div className="h-2 rounded-full bg-secondary transition-all duration-300" style={{ width: `${progress}%` }}></div>
                </div>
                <span className="text-sm text-gray-400">{progress}%</span>
              </div>
            </div>
            <ChevronDown className="transform transition-transform duration-300 group-open:rotate-180 text-gray-400" />
          </summary>
          
          <div className="px-6 pb-6">
            <div className="text-sm text-gray-400 mb-6 border-t border-gray-700 pt-4">
              <ReactMarkdown components={{ p: ({node, ...props}) => <p className="leading-relaxed" {...props} /> }}>
                {moduleData.description}
              </ReactMarkdown>
            </div>

            <div className="space-y-2">
              <SortableContext items={topicIds} strategy={verticalListSortingStrategy}>
                {moduleData.topics.map(topic => (
                  <TopicItem 
                    key={topic.id}
                    // ATUALIZAÇÃO: Passando o roadmapId para o tópico
                    roadmapId={roadmapId} 
                    topic={topic} 
                    onToggle={() => onToggleTopic(moduleData.id, topic.id)}
                    onDelete={() => onDeleteTopic(moduleData.id, topic.id)}
                    isEditing={editingTopicId === topic.id}
                    onShowEdit={() => onShowEditTopic(topic.id)}
                    onEdit={(newTitle) => onEditTopic(moduleData.id, topic.id, newTitle)}
                    onCancelEdit={() => onShowEditTopic(null)}
                  />
                ))}
              </SortableContext>
              
              {isAddingTopic ? (
                <form onSubmit={handleFormSubmit} className="pt-2">
                  <input
                    type="text"
                    autoFocus
                    value={newTopicTitle}
                    onChange={(e) => setNewTopicTitle(e.target.value)}
                    placeholder="Descreva o novo tópico..."
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-secondary focus:border-secondary"
                  />
                  <div className="flex items-center justify-end gap-2 mt-2">
                    <button type="button" onClick={() => onSetAddingTopicModule(null)} className="text-sm text-gray-400 hover:text-white px-3 py-1">Cancelar</button>
                    <button type="submit" className="text-sm bg-secondary text-gray-900 font-bold px-4 py-1.5 rounded-md hover:brightness-110">Salvar</button>
                  </div>
                </form>
              ) : (
                <button 
                  onClick={() => onSetAddingTopicModule(moduleData.id)}
                  className="w-full flex items-center justify-center gap-2 py-2 mt-2 rounded-lg border-2 border-dashed border-gray-700 text-gray-400 hover:bg-gray-700 hover:text-white transition-colors"
                >
                  <Plus size={16} />
                  Adicionar Tópico
                </button>
              )}
            </div>
          </div>
        </details>
      </div>
    </div>
  );
};