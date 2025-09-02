import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { SettingsModal } from '../components/SettingsModal';
import { NotesSection } from '../components/NotesSection';
import { ChevronLeft, ChevronDown, Settings, Volume2, Bot, RotateCcw, Play, Pause, Square, Coffee, PlayCircle } from 'lucide-react';

const currentTask = {
  title: "Módulo 2: Estruturação com Flexbox",
  description: "Dominar Flexbox é essencial para criar layouts modernos e responsivos. Esta sessão foca nos conceitos-chave de alinhamento e distribuição de espaço, cobrindo tudo desde o básico de containers e itens até as propriedades mais avançadas de flex-grow, shrink e basis. O objetivo é que ao final desta sessão, você seja capaz de criar qualquer layout complexo com facilidade.",
  keyConcepts: [ "Container e Itens", "Main Axis e Cross Axis", "Justify-content e Align-items", "Flex-grow, shrink, e basis", "Aninhamento de Flexbox" ]
};

export function StudyDeckPage() {
  const [mode, setMode] = useState('focus');
  const [focusDuration, setFocusDuration] = useState(25);
  const [breakDuration, setBreakDuration] = useState(5);
  const [timeRemaining, setTimeRemaining] = useState(focusDuration * 60);
  const [isActive, setIsActive] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [savedNotes, setSavedNotes] = useState([]);

  useEffect(() => {
    try {
      const notesFromStorage = JSON.parse(localStorage.getItem('studyflow-notes') || '[]');
      const fifteenDaysAgo = new Date(Date.now() - 15 * 24 * 60 * 60 * 1000);
      const recentNotes = notesFromStorage.filter(note => new Date(note.timestamp) > fifteenDaysAgo);
      updateNotesInStorage(recentNotes);
    } catch (error) {
      console.error("Falha ao carregar anotações", error);
    }
  }, []);

  useEffect(() => {
    let intervalId = null;
    if (isActive && timeRemaining > 0) {
      intervalId = setInterval(() => {
        setTimeRemaining(t => t - 1);
      }, 1000);
    } else if (isActive && timeRemaining === 0) {
      const newMode = mode === 'focus' ? 'break' : 'focus';
      setMode(newMode);
    }
    return () => clearInterval(intervalId);
  }, [isActive, timeRemaining]);

  useEffect(() => {
    const newDuration = (mode === 'focus' ? focusDuration : breakDuration) * 60;
    setTimeRemaining(newDuration);
  }, [mode, focusDuration, breakDuration]);

  useEffect(() => {
    const focusBgColor = '#131720';
    const breakBgColor = '#2f1717';
    document.body.style.backgroundColor = mode === 'focus' ? focusBgColor : breakBgColor;
    return () => { document.body.style.backgroundColor = ''; };
  }, [mode]);

  const updateNotesInStorage = (notes) => {
    setSavedNotes(notes);
    localStorage.setItem('studyflow-notes', JSON.stringify(notes));
  };

  const handleSaveNote = (noteText) => {
    if (!noteText.trim()) return;
    const newNote = { id: Date.now(), text: noteText, timestamp: new Date().toISOString() };
    updateNotesInStorage([newNote, ...savedNotes]);
    toast.success('Anotação salva!');
  };

  const handleDeleteNote = (idToDelete) => {
    const updatedNotes = savedNotes.filter(note => note.id !== idToDelete);
    updateNotesInStorage(updatedNotes);
    toast.error('Anotação removida.');
  };

  const handleEditNote = (noteId, newText) => {
    if (!newText.trim()) return;
    const updatedNotes = savedNotes.map(note =>
      note.id === noteId ? { ...note, text: newText } : note
    );
    updateNotesInStorage(updatedNotes);
    toast('Anotação atualizada!', { icon: '✏️' });
  };

  const handlePlayPause = () => setIsActive(!isActive);
  const handleReset = () => {
    setMode('focus');
    setTimeRemaining(focusDuration * 60);
    setIsActive(true);
  };
  const handleStop = () => {
    setIsActive(false);
    setMode('focus');
    setTimeRemaining(focusDuration * 60);
  };
  const handleSaveSettings = (settings) => {
    setFocusDuration(settings.focus);
    setBreakDuration(settings.break);
    setMode('focus');
    setTimeRemaining(settings.focus * 60);
    setIsActive(false);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
  };

  const circumference = 2 * Math.PI * 56;
  const totalDuration = (mode === 'focus' ? focusDuration : breakDuration) * 60;
  const progress = totalDuration > 0 ? timeRemaining / totalDuration : 0;
  const strokeDashoffset = circumference * (1 - progress);

  const focusColor = "text-[#22c55e]";
  const breakColor = "text-[#f97316]";
  const breakTrackColor = "text-orange-900/50";
  const restingColor = "text-gray-800";
  const focusBgColor = "bg-[#22c55e]";
  const breakBgColor = "bg-[#f97316]";
  const restingBgColor = "bg-secondary";

  const currentColor = mode === 'focus' ? focusColor : breakColor;
  const currentBgColor = mode === 'focus' ? focusBgColor : breakBgColor;
  const currentTrackColor = mode === 'focus' ? 'text-gray-800' : breakTrackColor;
  const controlButtonColor = mode === 'focus' ? 'bg-gray-800/50' : 'bg-orange-900/50 hover:bg-orange-800/60';
  const headerTextColor = mode === 'focus' ? 'text-gray-400' : 'text-gray-200';
  const headerBgColor = mode === 'focus' ? 'bg-[#131720]/80' : 'bg-[#2f1717]/80';

  return (
    <div className="relative flex flex-col h-screen text-white font-sans transition-colors duration-500 overflow-hidden">
      <header className={`absolute top-0 left-0 w-full p-6 flex justify-between items-center z-20 transition-colors duration-500 backdrop-blur-sm ${headerBgColor}`}>
        <a href="#" className={`flex items-center gap-2 ${headerTextColor} hover:text-white transition-colors text-sm`}>
          <ChevronLeft size={18} />
          Voltar ao Roadmap
        </a>
        <div className="flex items-center gap-4">
          <button className={`${headerTextColor} hover:text-white transition-colors`}><Volume2 size={20} /></button>
          <button onClick={() => setIsModalOpen(true)} className={`${headerTextColor} hover:text-white transition-colors`}>
            <Settings size={20} />
          </button>
        </div>
      </header>

      <div className="absolute inset-0 overflow-y-auto z-0">
        <main className="grid grid-cols-1 lg:grid-cols-[2fr_3fr_2fr] gap-8 items-start pt-28 px-8 min-h-full">
          
          <div className={`w-full flex justify-end transition-opacity duration-500 ${mode === 'break' ? 'opacity-20 pointer-events-none' : 'opacity-100'}`}>
            <div className="w-full max-w-sm">
              <details className="bg-gray-800/50 rounded-2xl p-6 shadow-lg group min-h-40">
                <summary className="flex flex-col items-start list-none cursor-pointer">
                  <h1 className="text-xl font-bold">{currentTask.title}</h1>
                  <div className="text-sm font-medium text-gray-300 flex items-center gap-1 mt-2">
                    Ver Detalhes <ChevronDown className="transition-transform group-open:rotate-180" size={16} />
                  </div>
                </summary>
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <p className="text-gray-400 text-sm">{currentTask.description}</p>
                  <ul className="mt-3 space-y-1 list-disc list-inside text-sm text-gray-300">
                    {currentTask.keyConcepts.map(concept => <li key={concept}>{concept}</li>)}
                  </ul>
                </div>
              </details>
            </div>
          </div>

          <div></div>

          <div className={`w-full flex justify-start transition-opacity duration-500 ${mode === 'break' ? 'opacity-20 pointer-events-none' : 'opacity-100'}`}>
            <div className="w-full max-w-sm">
              <NotesSection 
                savedNotes={savedNotes}
                onSaveNote={handleSaveNote}
                onDeleteNote={handleDeleteNote}
                onEditNote={handleEditNote}
              />
            </div>
          </div>
        </main>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center justify-center gap-4 w-[30rem] pointer-events-none">
        <div className={`mb-2 text-lg font-bold ${mode === 'focus' ? 'text-gray-400' : 'text-white'}`}>
          <span>{mode === 'focus' ? 'Foco' : 'Descanso'}</span>
        </div>
        <div className="relative w-96 h-96">
          <svg className="absolute inset-0" viewBox="0 0 120 120">
            <circle stroke="currentColor" cx="60" cy="60" r="56" fill="transparent" strokeWidth="8" className={`${currentTrackColor} transition-colors duration-500`} />
            <circle stroke="currentColor" cx="60" cy="60" r="56" fill="transparent" strokeWidth="8"
              className={`${isActive ? currentColor : restingColor} -rotate-90 origin-center transition-colors duration-500`}
              strokeDasharray={circumference}
              strokeDashoffset={isActive ? strokeDashoffset : 0}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-7xl font-bold tracking-tighter">{formatTime(timeRemaining)}</span>
            <div className={`mt-2 text-center transition-opacity duration-500 ${mode === 'break' ? 'opacity-20' : 'opacity-100'}`}>
              <span className={`text-lg font-medium ${mode === 'focus' ? 'text-gray-400' : 'text-white'}`}>01:20:00 | Ciclo de Flexbox</span>
              <span className={`block ${mode === 'focus' ? 'text-gray-600' : 'text-gray-400'}`}>Próximo: Teoria de Grid</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-6 pointer-events-auto">
          <button onClick={handleReset} className={`p-4 rounded-full ${controlButtonColor} ${mode === 'focus' ? 'text-gray-300' : 'text-white'} hover:text-white transition-colors`} title="Reiniciar Foco">
            <RotateCcw size={24} />
          </button>
          <button onClick={handlePlayPause} className={`w-24 h-24 flex items-center justify-center rounded-full ${isActive ? currentBgColor : restingBgColor} text-gray-900 shadow-lg shadow-black/20 hover:brightness-110 transition-colors`}>
            {isActive ? <Pause size={40} /> : <Play size={40} className="ml-1" />}
          </button>
          <button onClick={handleStop} className={`p-4 rounded-full ${controlButtonColor} ${mode === 'focus' ? 'text-gray-300' : 'text-white'} hover:text-white transition-colors`} title="Parar">
            <Square size={24} />
          </button>
        </div>
      </div>
      
      <div className="fixed bottom-8 right-8 z-20">
        <button className="w-16 h-16 flex items-center justify-center rounded-full bg-secondary text-gray-900 shadow-lg shadow-green-500/30 hover:scale-110 transition-transform">
          <Bot size={32} />
        </button>
      </div>
      
      <SettingsModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveSettings}
        initialFocusDuration={focusDuration}
        initialBreakDuration={breakDuration}
      />
    </div>
  );
}