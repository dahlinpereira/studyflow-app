// studyflow-app/src/pages/StudyPlanPage.jsx

import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { UserLayout } from '../components/UserLayout';
import { ModuleItem } from '../components/ModuleItem';
import { frontendRoadmap } from '../data/frontendRoadmapData';

// --- COMPONENTE PRINCIPAL DA PÁGINA ---
export function StudyPlanPage() {
  const [studyPlan, setStudyPlan] = useState(frontendRoadmap);
  const [progressData, setProgressData] = useState({});

  useEffect(() => {
    const initialProgress = {};
    frontendRoadmap.modules.forEach(module => {
      module.topics.forEach(topic => {
        initialProgress[topic.id] = false;
      });
    });
    setProgressData(initialProgress);
  }, []);

  const [activeTab, setActiveTab] = useState('gerenciamento');
  const [addingTopicToModule, setAddingTopicToModule] = useState(null);
  const [editingTopicId, setEditingTopicId] = useState(null);

  // --- Handlers (sem alterações) ---
  const handleToggleTopic = (moduleId, topicId) => {
    setProgressData(prevProgress => {
      const newProgress = { ...prevProgress };
      const currentStatus = newProgress[topicId];
      newProgress[topicId] = !currentStatus;
      if (!currentStatus) {
        toast.success('Tópico concluído! +15 XP ✨');
      }
      return newProgress;
    });
  };
  const handleDeleteTopic = (moduleId, topicId) => {
    setStudyPlan(prevPlan => {
      const newModules = prevPlan.modules.map(module => {
        if (module.id === moduleId) {
          return { ...module, topics: module.topics.filter(t => t.id !== topicId) };
        }
        return module;
      });
      toast.error('Tópico removido.');
      return { ...prevPlan, modules: newModules };
    });
  };
  const handleAddTopic = (moduleId, topicTitle) => {
    if (!topicTitle.trim()) return;
    setStudyPlan(prevPlan => {
      const newModules = prevPlan.modules.map(module => {
        if (module.id === moduleId) {
          const newTopic = {
            id: `custom-${Date.now()}`,
            title: topicTitle,
            summary: 'Este é um tópico personalizado adicionado por você.',
            keyPoints: [],
            resources: [],
            projectPhase: null,
          };
          setProgressData(prev => ({ ...prev, [newTopic.id]: false }));
          return { ...module, topics: [...module.topics, newTopic] };
        }
        return module;
      });
      setAddingTopicToModule(null);
      toast.success('Novo tópico adicionado!');
      return { ...prevPlan, modules: newModules };
    });
  };
  const handleEditTopic = (moduleId, topicId, newTitle) => {
    if (!newTitle.trim()) return;
    setStudyPlan(prevPlan => {
      const newModules = prevPlan.modules.map(module => {
        if (module.id === moduleId) {
          const newTopics = module.topics.map(t => t.id === topicId ? { ...t, title: newTitle } : t);
          return { ...module, topics: newTopics };
        }
        return module;
      });
      setEditingTopicId(null);
      toast('Tópico atualizado!', { icon: '✏️' });
      return { ...prevPlan, modules: newModules };
    });
  };
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));
  function handleDragEnd(event) {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      setStudyPlan(prevPlan => {
        const newPlan = { ...prevPlan };
        const activeModule = newPlan.modules.find(m => m.topics.some(t => t.id === active.id));
        if (activeModule) {
          const oldIndex = activeModule.topics.findIndex(t => t.id === active.id);
          const newIndex = activeModule.topics.findIndex(t => t.id === over.id);
          if (oldIndex !== -1 && newIndex !== -1) {
            activeModule.topics = arrayMove(activeModule.topics, oldIndex, newIndex);
            return { ...newPlan };
          }
        }
        return prevPlan;
      });
    }
  }
  const PlaceholderTab = ({ title }) => (
    <div className="text-center p-16 bg-gray-800 rounded-lg mt-8">
      <h3 className="text-2xl font-bold text-white">{title}</h3>
      <p className="text-gray-400 mt-2">Esta área ficará disponível em breve!</p>
    </div>
  );
  const modulesWithProgress = studyPlan.modules.map(module => ({
    ...module,
    topics: module.topics.map(topic => ({ ...topic, completed: progressData[topic.id] || false }))
  }));

  return (
    <UserLayout title="Meu Plano de Estudos" subtitle={studyPlan.title}>
      <div className="w-full max-w-4xl mx-auto">
        <nav className="flex items-center gap-4 border-b border-gray-700 mb-8">
          <button onClick={() => setActiveTab('gerenciamento')} className={`py-3 px-2 text-sm font-bold transition-colors border-b-2 ${activeTab === 'gerenciamento' ? 'border-secondary text-secondary' : 'border-transparent text-gray-400 hover:text-white'}`}>Gerenciamento</button>
          <button onClick={() => setActiveTab('revisoes')} className={`py-3 px-2 text-sm font-bold transition-colors border-b-2 ${activeTab === 'revisoes' ? 'border-secondary text-secondary' : 'border-transparent text-gray-400 hover:text-white'}`}>Revisões</button>
          <button onClick={() => setActiveTab('projetos')} className={`py-3 px-2 text-sm font-bold transition-colors border-b-2 ${activeTab === 'projetos' ? 'border-secondary text-secondary' : 'border-transparent text-gray-400 hover:text-white'}`}>Projetos</button>
          <button onClick={() => setActiveTab('testes')} className={`py-3 px-2 text-sm font-bold transition-colors border-b-2 ${activeTab === 'testes' ? 'border-secondary text-secondary' : 'border-transparent text-gray-400 hover:text-white'}`}>Testes de Conhecimento</button>
        </nav>
        <div>
          {activeTab === 'gerenciamento' && (
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <div className="relative">
                {modulesWithProgress.map((moduleItem, index) => (
                  <ModuleItem 
                    key={moduleItem.id} 
                    // ATUALIZAÇÃO: Passando o ID do roadmap para o módulo
                    roadmapId={studyPlan.id} 
                    moduleData={moduleItem} 
                    moduleNumber={index + 1}
                    onToggleTopic={handleToggleTopic}
                    onDeleteTopic={handleDeleteTopic}
                    isAddingTopic={addingTopicToModule === moduleItem.id}
                    onSetAddingTopicModule={setAddingTopicToModule}
                    onAddTopic={handleAddTopic}
                    editingTopicId={editingTopicId}
                    onShowEditTopic={setEditingTopicId}
                    onEditTopic={handleEditTopic}
                  />
                ))}
              </div>
            </DndContext>
          )}
          {activeTab === 'revisoes' && <PlaceholderTab title="Minhas Revisões" />}
          {activeTab === 'projetos' && <PlaceholderTab title="Meus Projetos" />}
          {activeTab === 'testes' && <PlaceholderTab title="Meus Testes" />}
        </div>
      </div>
    </UserLayout>
  );
}