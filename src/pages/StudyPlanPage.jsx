import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { Header } from '../components/Header'; // Importa o Header
import { ModuleItem } from '../components/ModuleItem';
import { frontendRoadmap } from '../data/frontendRoadmapData';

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
  const handleToggleTopic = (moduleId, topicId) => { setProgressData(prev => ({ ...prev, [topicId]: !prev[topicId] })); if (!progressData[topicId]) { toast.success('Tópico concluído! +15 XP ✨'); }};
  const handleDeleteTopic = (moduleId, topicId) => { setStudyPlan(prev => ({ ...prev, modules: prev.modules.map(m => m.id === moduleId ? { ...m, topics: m.topics.filter(t => t.id !== topicId) } : m) })); toast.error('Tópico removido.'); };
  const handleAddTopic = (moduleId, topicTitle) => { if (!topicTitle.trim()) return; const newTopic = { id: `custom-${Date.now()}`, title: topicTitle, summary: 'Tópico personalizado.', keyPoints: [], resources: [] }; setStudyPlan(prev => ({ ...prev, modules: prev.modules.map(m => m.id === moduleId ? { ...m, topics: [...m.topics, newTopic] } : m) })); setProgressData(prev => ({ ...prev, [newTopic.id]: false })); setAddingTopicToModule(null); toast.success('Novo tópico adicionado!'); };
  const handleEditTopic = (moduleId, topicId, newTitle) => { if (!newTitle.trim()) return; setStudyPlan(prev => ({ ...prev, modules: prev.modules.map(m => m.id === moduleId ? { ...m, topics: m.topics.map(t => t.id === topicId ? { ...t, title: newTitle } : t) } : m) })); setEditingTopicId(null); toast('Tópico atualizado!', { icon: '✏️' }); };
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));
  function handleDragEnd(event) { const { active, over } = event; if (active && over && active.id !== over.id) { setStudyPlan(prev => { const newModules = [...prev.modules]; const activeModule = newModules.find(m => m.topics.some(t => t.id === active.id)); if (activeModule) { const oldIndex = activeModule.topics.findIndex(t => t.id === active.id); const newIndex = activeModule.topics.findIndex(t => t.id === over.id); if (oldIndex !== -1 && newIndex !== -1) { activeModule.topics = arrayMove(activeModule.topics, oldIndex, newIndex); return { ...prev, modules: newModules }; } } return prev; }); } }
  const PlaceholderTab = ({ title }) => ( <div className="text-center p-16 bg-gray-800 rounded-lg mt-8"> <h3 className="text-2xl font-bold text-white">{title}</h3> <p className="text-gray-400 mt-2">Esta área ficará disponível em breve!</p> </div> );
  const modulesWithProgress = studyPlan.modules.map(module => ({ ...module, topics: module.topics.map(topic => ({ ...topic, completed: progressData[topic.id] || false })) }));

  return (
    // O <UserLayout> foi removido. A página agora é envolvida por um div simples.
    <div className="p-8">
      {/* O Header é renderizado aqui dentro, com suas próprias props */}
      <Header title="Meu Plano de Estudos" subtitle={studyPlan.title} />
      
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
    </div>
  );
}
