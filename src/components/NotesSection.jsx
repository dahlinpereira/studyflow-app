// src/components/NotesSection.jsx

import React, { useState, useEffect, useRef } from 'react';
import { Save, Edit3, Trash2, X, Check } from 'lucide-react';

const NOTE_MAX_LENGTH = 300;

export function NotesSection({ savedNotes, onSaveNote, onDeleteNote, onEditNote }) {
  const [currentNote, setCurrentNote] = useState('');
  const [isNotesFocused, setIsNotesFocused] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [editNoteText, setEditNoteText] = useState('');
  const editTextareaRef = useRef(null);

  const handleSaveClick = () => {
    onSaveNote(currentNote);
    setCurrentNote('');
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSaveClick();
    }
  };

  const handleStartEdit = (note) => {
    setEditingNoteId(note.id);
    setEditNoteText(note.text);
  };

  const handleCancelEdit = () => {
    setEditingNoteId(null);
    setEditNoteText('');
  };

  const handleSaveEdit = () => {
    onEditNote(editingNoteId, editNoteText);
    handleCancelEdit();
  };
  
  const handleEditKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSaveEdit();
    }
  };

  useEffect(() => {
    if (editingNoteId && editTextareaRef.current) {
      // Posiciona o cursor no final do texto ao iniciar a edição
      editTextareaRef.current.selectionStart = editTextareaRef.current.value.length;
      editTextareaRef.current.selectionEnd = editTextareaRef.current.value.length;
      editTextareaRef.current.focus();
    }
  }, [editingNoteId]);

  return (
    <div className="flex flex-col gap-4 w-full max-w-sm">
      <div className="bg-gray-800/50 rounded-2xl p-6 shadow-lg w-full min-h-40 flex flex-col">
        <textarea
          placeholder="Anotações rápidas..."
          rows="4"
          value={currentNote}
          onChange={(e) => setCurrentNote(e.target.value)}
          onFocus={() => setIsNotesFocused(true)}
          onBlur={() => setIsNotesFocused(false)}
          onKeyDown={handleKeyDown} 
          maxLength={NOTE_MAX_LENGTH}
          className="w-full h-full bg-transparent text-gray-300 placeholder:text-gray-500 focus:ring-0 focus:outline-none resize-none"
        ></textarea>
        <div className="flex justify-between items-center mt-2">
          <span className={`text-xs text-gray-500 transition-opacity ${isNotesFocused ? 'opacity-100' : 'opacity-0'}`}>
            {currentNote.length} / {NOTE_MAX_LENGTH}
          </span>
          {/* ALTERAÇÃO: Botão de salvar agora é apenas o ícone, maior */}
          <button onClick={handleSaveClick} className="text-gray-400 hover:text-white transition-colors" title="Salvar Anotação (Enter)">
            <Save size={18} />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {savedNotes.map(note => (
          <div key={note.id} className="group relative py-3 border-b border-gray-800 last:border-b-0">
            {editingNoteId === note.id ? (
              <div className="space-y-2">
                <textarea
                  ref={editTextareaRef}
                  value={editNoteText}
                  onChange={(e) => setEditNoteText(e.target.value)}
                  onKeyDown={handleEditKeyDown}
                  maxLength={NOTE_MAX_LENGTH}
                  autoFocus
                  className="w-full bg-gray-900 rounded-md p-2 text-sm text-gray-200 resize-none focus:ring-1 focus:ring-secondary"
                />
                <div className="flex justify-end gap-2">
                  <button onClick={handleCancelEdit} className="text-gray-400 hover:text-white"><X size={16}/></button>
                  <button onClick={handleSaveEdit} className="text-secondary hover:text-white"><Check size={16}/></button>
                </div>
              </div>
            ) : (
              <>
                <p className="text-sm text-gray-400 whitespace-pre-wrap break-words">{note.text}</p>
                <div className="absolute top-3 right-0 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => handleStartEdit(note)} className="text-gray-500 hover:text-white"><Edit3 size={14}/></button>
                  <button onClick={() => onDeleteNote(note.id)} className="text-gray-500 hover:text-white"><Trash2 size={14}/></button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}