// src/components/TopicItem.jsx

import React, { useState, useEffect } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Edit3, Trash2, GripVertical, Check, X, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';

export function TopicItem({ roadmapId, topic, onToggle, onDelete, isEditing, onShowEdit, onEdit, onCancelEdit }) {
  const [editText, setEditText] = useState(topic.title);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: topic.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : 'auto',
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editText.trim()) {
      onEdit(editText);
    } else {
      setEditText(topic.title);
      onCancelEdit();
    }
  };
  
  useEffect(() => {
    if (!isEditing) {
      setEditText(topic.title);
    }
  }, [isEditing, topic.title]);

  if (isEditing) {
    return (
      <form onSubmit={handleSave} className="flex items-center gap-3 p-3 rounded-lg bg-gray-900 ring-2 ring-secondary">
        <input
          type="text"
          autoFocus
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          className="flex-grow bg-transparent text-sm text-white focus:outline-none"
        />
        <div className="flex items-center gap-2">
          <button type="button" onClick={onCancelEdit} className="text-gray-400 hover:text-white"><X size={18} /></button>
          <button type="submit" className="text-secondary hover:text-white"><Check size={18} /></button>
        </div>
      </form>
    )
  }

  return (
    <div ref={setNodeRef} style={style} {...attributes} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800/50 group bg-gray-900">
      <div {...listeners} className="cursor-grab touch-none p-1" title="Arraste para reordenar">
        <GripVertical size={16} className="text-gray-500" />
      </div>
      <input 
        type="checkbox" 
        checked={topic.completed}
        onChange={onToggle}
        aria-label={`Marcar tópico '${topic.title}' como concluído`}
        className="form-checkbox flex-shrink-0 size-5 rounded bg-gray-600 border-transparent accent-[#22c55e] focus:ring-0 focus:ring-offset-0 cursor-pointer"
      />
      <div className={`flex-grow text-sm ${topic.completed ? 'line-through text-gray-500' : 'text-gray-200'}`}>
        <ReactMarkdown components={{ p: ({node, ...props}) => <span className="inline" {...props} /> }}>
          {topic.title}
        </ReactMarkdown>
      </div>
      
      {/* ATUALIZAÇÃO: O link agora usa a nova estrutura de URL simplificada */}
      <Link 
        to={`/study-deck/${roadmapId}/${topic.id}`}
        className="flex items-center gap-2 text-xs font-bold border border-primary/40 bg-primary/20 text-blue-300 rounded-full px-3 py-1 transition-all hover:bg-secondary hover:text-gray-900 hover:border-secondary ml-auto"
      >
        <PlayCircle size={14} />
        Focar
      </Link>

      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={onShowEdit} className="text-gray-400 hover:text-white" title="Editar"><Edit3 size={16} /></button>
        <button onClick={onDelete} className="text-gray-400 hover:text-white" title="Excluir"><Trash2 size={16} /></button>
      </div>
    </div>
  );
};