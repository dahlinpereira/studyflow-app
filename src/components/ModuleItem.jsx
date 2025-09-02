import React, { useState } from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { ChevronDown, Plus } from 'lucide-react';
import { TaskItem } from './TaskItem';

export function ModuleItem({ moduleData, moduleNumber, onToggleTask, onDeleteTask, isAddingTask, onSetAddingTaskModule, onAddTask, editingTaskId, onShowEditTask, onEditTask }) {
  const [newTaskText, setNewTaskText] = useState('');

  const completedTasks = moduleData.tasks.filter(t => t.completed).length;
  const totalTasks = moduleData.tasks.length;
  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  const taskIds = moduleData.tasks.map(task => task.id);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onAddTask(moduleData.id, newTaskText);
    setNewTaskText(''); // Limpa o input
  };

  return (
    <div className="relative pl-12 pb-12 timeline-item">
      <div className="absolute left-0 top-0 flex size-10 items-center justify-center rounded-full bg-gray-800 ring-8 ring-gray-800 font-bold text-secondary">
        {moduleNumber}
      </div>
      
      <div className="rounded-xl bg-gray-800 shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-black/20 hover:-translate-y-1">
        <details className="group p-6 cursor-pointer">
          <summary className="flex items-center justify-between list-none">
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
          
          <div className="mt-6 space-y-2">
            <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
              {moduleData.tasks.map(task => (
                <TaskItem 
                  key={task.id} 
                  task={task} 
                  onToggle={() => onToggleTask(moduleData.id, task.id)}
                  onDelete={() => onDeleteTask(moduleData.id, task.id)}
                  isEditing={editingTaskId === task.id}
                  onShowEdit={() => onShowEditTask(task.id)}
                  onEdit={(newText) => onEditTask(moduleData.id, task.id, newText)}
                  onCancelEdit={() => onShowEditTask(null)}
                />
              ))}
            </SortableContext>
            
            {isAddingTask ? (
              <form onSubmit={handleFormSubmit} className="mt-4">
                <input
                  type="text"
                  autoFocus
                  value={newTaskText}
                  onChange={(e) => setNewTaskText(e.target.value)}
                  placeholder="Descreva a nova tarefa..."
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-secondary focus:border-secondary"
                />
                <div className="flex items-center justify-end gap-2 mt-2">
                  <button type="button" onClick={() => onSetAddingTaskModule(null)} className="text-sm text-gray-400 hover:text-white px-3 py-1">Cancelar</button>
                  <button type="submit" className="text-sm bg-secondary text-gray-900 font-bold px-4 py-1.5 rounded-md hover:brightness-110">Salvar</button>
                </div>
              </form>
            ) : (
              <button 
                onClick={() => onSetAddingTaskModule(moduleData.id)}
                className="w-full flex items-center justify-center gap-2 py-2 mt-4 rounded-lg border-2 border-dashed border-gray-700 text-gray-400 hover:bg-gray-700 hover:text-white transition-colors"
              >
                <Plus size={16} />
                Adicionar Tarefa
              </button>
            )}
          </div>
        </details>
      </div>
    </div>
  );
};