import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { UserLayout } from '../components/UserLayout';
import { ModuleItem } from '../components/ModuleItem';

// --- DADOS DE EXEMPLO (Virão do backend no futuro) ---
const initialStudyPlan = {
  title: "Trilha Front-End Essencial",
  modules: [
    {
      id: 1,
      title: "Módulo 1: Fundamentos de HTML",
      tasks: [
        { id: 101, text: "Conhecer a estrutura básica de um documento HTML", completed: true },
        { id: 102, text: "Aprender sobre tags semânticas (header, footer, nav, etc.)", completed: true },
        { id: 103, text: "Criar listas ordenadas e não ordenadas", completed: false },
      ]
    },
    {
      id: 2,
      title: "Módulo 2: Estruturação de Páginas com Flexbox",
      tasks: [
        { id: 201, text: "Entender o conceito de main-axis e cross-axis", completed: true },
        { id: 202, text: "Utilizar justify-content e align-items para alinhamento", completed: false },
      ]
    },
    {
      id: 3,
      title: "Módulo 3: Estilização com CSS",
      tasks: []
    }
  ]
};

// --- COMPONENTE PRINCIPAL DA PÁGINA ---

export function StudyPlanPage() {
  const [studyPlan, setStudyPlan] = useState(initialStudyPlan);
  const [activeTab, setActiveTab] = useState('gerenciamento');
  const [addingTaskToModule, setAddingTaskToModule] = useState(null);
  const [editingTaskId, setEditingTaskId] = useState(null);

  const handleToggleTask = (moduleId, taskId) => {
    const newStudyPlan = { ...studyPlan };
    const module = newStudyPlan.modules.find(m => m.id === moduleId);
    if (module) {
      const task = module.tasks.find(t => t.id === taskId);
      if (task) {
        task.completed = !task.completed;
        setStudyPlan(newStudyPlan);
        // Notificação de conclusão
        if (task.completed) {
          toast.success('Tarefa concluída! +15 XP ✨');
        }
      }
    }
  };

  const handleDeleteTask = (moduleId, taskId) => {
    const newStudyPlan = { ...studyPlan };
    const module = newStudyPlan.modules.find(m => m.id === moduleId);
    if (module) {
      module.tasks = module.tasks.filter(t => t.id !== taskId);
      setStudyPlan(newStudyPlan);
      // Notificação de exclusão
      toast.error('Tarefa removida.');
    }
  };

  const handleAddTask = (moduleId, taskText) => {
    if (!taskText.trim()) return;

    const newStudyPlan = { ...studyPlan };
    const module = newStudyPlan.modules.find(m => m.id === moduleId);

    if (module) {
      const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
      };
      module.tasks.push(newTask);
      setStudyPlan(newStudyPlan);
      setAddingTaskToModule(null);
      // Notificação de adição
      toast.success('Nova tarefa adicionada!');
    }
  };

  const handleEditTask = (moduleId, taskId, newText) => {
    if (!newText.trim()) return;

    const newStudyPlan = { ...studyPlan };
    const module = newStudyPlan.modules.find(m => m.id === moduleId);
    if (module) {
      const task = module.tasks.find(t => t.id === taskId);
      if (task) {
        task.text = newText;
        setStudyPlan(newStudyPlan);
        setEditingTaskId(null);
        // Notificação de edição
        toast('Tarefa atualizada!', { icon: '✏️' });
      }
    }
  };

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleDragEnd(event) {
    const { active, over } = event;
    
    if (active.id !== over.id) {
      const newStudyPlan = { ...studyPlan };
      const module = newStudyPlan.modules.find(m => m.tasks.some(t => t.id === active.id));

      if (module) {
        const oldIndex = module.tasks.findIndex(t => t.id === active.id);
        const newIndex = module.tasks.findIndex(t => t.id === over.id);
        
        module.tasks = arrayMove(module.tasks, oldIndex, newIndex);
        setStudyPlan(newStudyPlan);
      }
    }
  }

  const PlaceholderTab = ({ title }) => (
    <div className="text-center p-16 bg-gray-800 rounded-lg mt-8">
      <h3 className="text-2xl font-bold text-white">{title}</h3>
      <p className="text-gray-400 mt-2">Esta área ficará disponível em breve!</p>
    </div>
  );

  return (
    <UserLayout title="Meu Plano de Estudos" subtitle={studyPlan.title}>
      <div className="w-full max-w-4xl mx-auto">
        <nav className="flex items-center gap-4 border-b border-gray-700 mb-8">
          <button 
            onClick={() => setActiveTab('gerenciamento')}
            className={`py-3 px-2 text-sm font-bold transition-colors border-b-2 ${activeTab === 'gerenciamento' ? 'border-secondary text-secondary' : 'border-transparent text-gray-400 hover:text-white'}`}
          >
            Gerenciamento
          </button>
          <button 
            onClick={() => setActiveTab('revisoes')}
            className={`py-3 px-2 text-sm font-bold transition-colors border-b-2 ${activeTab === 'revisoes' ? 'border-secondary text-secondary' : 'border-transparent text-gray-400 hover:text-white'}`}
          >
            Revisões
          </button>
          <button 
            onClick={() => setActiveTab('projetos')}
            className={`py-3 px-2 text-sm font-bold transition-colors border-b-2 ${activeTab === 'projetos' ? 'border-secondary text-secondary' : 'border-transparent text-gray-400 hover:text-white'}`}
          >
            Projetos
          </button>
          <button 
            onClick={() => setActiveTab('testes')}
            className={`py-3 px-2 text-sm font-bold transition-colors border-b-2 ${activeTab === 'testes' ? 'border-secondary text-secondary' : 'border-transparent text-gray-400 hover:text-white'}`}
          >
            Testes de Conhecimento
          </button>
        </nav>

        <div>
          {activeTab === 'gerenciamento' && (
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <div className="relative">
                {studyPlan.modules.map((moduleItem, index) => (
                  <ModuleItem 
                    key={moduleItem.id} 
                    moduleData={moduleItem} 
                    moduleNumber={index + 1}
                    onToggleTask={handleToggleTask}
                    onDeleteTask={handleDeleteTask}
                    isAddingTask={addingTaskToModule === moduleItem.id}
                    onSetAddingTaskModule={setAddingTaskToModule}
                    onAddTask={handleAddTask}
                    editingTaskId={editingTaskId}
                    onShowEditTask={setEditingTaskId}
                    onEditTask={handleEditTask}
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