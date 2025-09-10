import React, { useState, useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { frontendRoadmap } from '../data/frontendRoadmapData';
import { SettingsModal } from '../components/SettingsModal';
import { NotesSection } from '../components/NotesSection';
import { AccordionItem } from '../components/AccordionItem';
import { ChevronLeft, ChevronDown, Settings, Volume2, Bot, RotateCcw, Play, Pause, Square, ExternalLink } from 'lucide-react';

// Sub-componente para renderizar os links de recursos
const ResourceLink = ({ resource }) => {
  const tagColors = { 'Vídeo': 'bg-blue-500/20 text-blue-300', 'Artigo': 'bg-yellow-500/20 text-yellow-300', 'Documentação': 'bg-purple-500/20 text-purple-300', 'default': 'bg-gray-500/20 text-gray-300' };
  return (
    <a href={resource.url} target="_blank" rel="noopener noreferrer" className="block p-3 rounded-lg transition-colors hover:bg-gray-700/50 group">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <span className={`text-xs font-bold py-1 px-2 rounded-md ${tagColors[resource.type] || tagColors.default}`}>{resource.type}</span>
          <p className="mt-2 text-sm text-gray-200 font-medium group-hover:text-white transition-colors">{resource.title}</p>
        </div>
        <ExternalLink size={18} className="text-gray-500 flex-shrink-0 ml-4 group-hover:text-white transition-colors" />
      </div>
    </a>
  );
};

export function StudyDeckPage() {
  const { topicId } = useParams();
  const currentTopic = frontendRoadmap.modules.flatMap(m => m.topics).find(t => t.id === topicId);
  
  const [mode, setMode] = useState('focus');
  const [focusDuration, setFocusDuration] = useState(25);
  const [breakDuration, setBreakDuration] = useState(5);
  const [timeRemaining, setTimeRemaining] = useState(focusDuration * 60);
  const [isActive, setIsActive] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [savedNotes, setSavedNotes] = useState([]);
  
  const titleRef = useRef(null);
  const summaryRef = useRef(null);
  const isInitialMount = useRef(true);

  // Lógica de adaptação do texto do título
  useEffect(() => {
    if (!titleRef.current || !summaryRef.current || !currentTopic) return;
    
    const element = titleRef.current;
    const container = summaryRef.current;
    
    // Calcular altura disponível (altura do summary menos padding top e bottom)
    const styles = getComputedStyle(container);
    const paddingTop = parseFloat(styles.paddingTop);
    const paddingBottom = parseFloat(styles.paddingBottom);
    const availableHeight = container.clientHeight - paddingTop - paddingBottom;
    
    const sizes = [
      { class: 'text-xl', size: 20 },
      { class: 'text-lg', size: 18 },
      { class: 'text-base', size: 16 },
      { class: 'text-sm', size: 14 }
    ];
    
    let currentIndex = 0;
    element.style.fontSize = `${sizes[0].size}px`;
    element.style.whiteSpace = 'normal';
    element.style.overflow = 'visible';
    element.style.lineHeight = '1.2';
    
    while (currentIndex < sizes.length && element.scrollHeight > availableHeight) {
      currentIndex++;
      if (currentIndex < sizes.length) {
        element.style.fontSize = `${sizes[currentIndex].size}px`;
      }
    }
  }, [currentTopic?.title]);

  // Lógica de Anotações (Preservada)
  useEffect(() => {
    try {
      const notes = JSON.parse(localStorage.getItem('studyflow-notes') || '[]');
      updateNotesInStorage(notes);
    } catch (error) { console.error("Falha ao carregar anotações", error); }
  }, []);

  // --- LÓGICA DO POMODORO (RESTAURADA À VERSÃO ESTÁVEL + REFINAMENTOS) ---
  useEffect(() => {
    let intervalId = null;
    if (isActive && timeRemaining > 0) {
      intervalId = setInterval(() => { setTimeRemaining(t => t - 1); }, 1000);
    } else if (isActive && timeRemaining === 0) {
      if (mode === 'focus') {
        toast.success('Fim de foco! Descanse. +25 XP ✨', { duration: 4000 });
        setMode('break');
        setTimeRemaining(breakDuration * 60);
      } else if (mode === 'break') {
        toast('Hora de voltar ao foco!', { icon: '👀' }, { duration: 4000 });
        setMode('focus');
        setTimeRemaining(focusDuration * 60);
      }
    }
    return () => clearInterval(intervalId);
  }, [isActive, timeRemaining, mode, focusDuration, breakDuration]);

  useEffect(() => {
    const newDuration = (mode === 'focus' ? focusDuration : breakDuration) * 60;
    setTimeRemaining(newDuration);

    // Dispara notificações de início de ciclo, exceto no carregamento inicial da página
    if (isInitialMount.current) {
      isInitialMount.current = false;
    }
  }, [mode, focusDuration, breakDuration]);
  
  // Efeito para background (Preservado)
  useEffect(() => {
    const focusBgColor = '#131720'; const breakBgColor = '#2f1717';
    document.body.style.backgroundColor = mode === 'focus' ? focusBgColor : breakBgColor;
    return () => { document.body.style.backgroundColor = ''; };
  }, [mode]);

  // --- FUNÇÕES HANDLER (RESTAURADAS À VERSÃO ESTÁVEL) ---
  const updateNotesInStorage = (notes) => { setSavedNotes(notes); localStorage.setItem('studyflow-notes', JSON.stringify(notes)); };
  const handleSaveNote = (noteText) => { if (!noteText.trim()) return; const newNote = { id: Date.now(), text: noteText, timestamp: new Date().toISOString() }; const updatedNotes = [newNote, ...savedNotes]; updateNotesInStorage(updatedNotes); toast.success('Anotação salva!'); };
  const handleDeleteNote = (idToDelete) => { const updatedNotes = savedNotes.filter(note => note.id !== idToDelete); updateNotesInStorage(updatedNotes); toast.error('Anotação removida.'); };
  const handleEditNote = (noteId, newText) => { if (!newText.trim()) return; const updatedNotes = savedNotes.map(note => (note.id === noteId ? { ...note, text: newText } : note)); updateNotesInStorage(updatedNotes); toast('Anotação atualizada!', { icon: '✏️' }); };
  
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
    setIsActive(false); 
  };

  // Funções e variáveis de estilo (Preservadas)
  const formatTime = (seconds) => { const minutes = Math.floor(seconds / 60); const remainingSeconds = seconds % 60; return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`; };
  const circumference = 2 * Math.PI * 56; const totalDuration = (mode === 'focus' ? focusDuration : breakDuration) * 60; const progress = totalDuration > 0 ? timeRemaining / totalDuration : 0; const strokeDashoffset = circumference * (1 - progress);
  const focusColor = "text-[#22c55e]"; const breakColor = "text-[#f97316]"; const breakTrackColor = "text-orange-900/50"; const restingColor = "text-gray-800"; const focusBgColor = "bg-[#22c55e]"; const breakBgColor = "bg-[#f97316]"; const restingBgColor = "bg-secondary";
  const currentColor = mode === 'focus' ? focusColor : breakColor; const currentBgColor = mode === 'focus' ? focusBgColor : breakBgColor; const currentTrackColor = mode === 'focus' ? 'text-gray-800' : breakTrackColor; const controlButtonColor = mode === 'focus' ? 'bg-gray-800/50' : 'bg-orange-900/50 hover:bg-orange-800/60'; const headerTextColor = mode === 'focus' ? 'text-gray-400' : 'text-gray-200'; const headerBgColor = mode === 'focus' ? 'bg-[#131720]/80' : 'bg-[#2f1717]/80';

  if (!currentTopic) { return <div className="flex items-center justify-center h-screen text-white">Tópico não encontrado.</div>; }

  return (
    <div className="relative flex flex-col h-screen text-white font-sans transition-colors duration-500 overflow-hidden">
      <header className={`absolute top-0 left-0 w-full p-6 flex justify-between items-center z-20 transition-colors duration-500 backdrop-blur-sm ${headerBgColor}`}>
        <Link to="/study-plan" className={`flex items-center gap-2 ${headerTextColor} hover:text-white transition-colors text-sm`}> <ChevronLeft size={18} /> Voltar ao Roadmap </Link>
        <div className="flex items-center gap-4"> <button className={`${headerTextColor} hover:text-white transition-colors`}><Volume2 size={20} /></button> <button onClick={() => setIsModalOpen(true)} className={`${headerTextColor} hover:text-white transition-colors`}> <Settings size={20} /> </button> </div>
      </header>

      <div className="absolute inset-0 overflow-y-auto z-0">
        <main className="grid grid-cols-1 lg:grid-cols-[2fr_3fr_2fr] gap-8 items-start pt-28 px-8 min-h-full">
          
          <div className={`w-full flex justify-end transition-opacity duration-500 ${mode === 'break' ? 'opacity-20 pointer-events-none' : 'opacity-100'}`}>
            <div className="w-full max-w-sm">
              <details className="bg-gray-800/50 rounded-2xl shadow-lg group flex flex-col" style={{ minHeight: '168px' }}>
                <summary ref={summaryRef} className="p-6 relative cursor-pointer list-none" style={{ height: '168px' }}>
                  <h1 ref={titleRef} className="font-bold text-xl leading-tight w-full mb-0">
                    <ReactMarkdown components={{p: ({node, ...props}) => <span className="inline" {...props} />}}>
                      {currentTopic.title}
                    </ReactMarkdown>
                  </h1>
                  <div className="absolute bottom-6 right-6 text-gray-400 group-hover:text-white">
                    <ChevronDown className="transition-transform group-open:rotate-180" size={22} />
                  </div>
                </summary>
                
                <div className="px-6 pb-6">
                  <div className="border-t border-gray-700 pt-2 divide-y divide-gray-700">
                     {currentTopic.summary && ( <AccordionItem title="Resumo/Aula"> <ReactMarkdown components={{ p: ({node, ...props}) => <p className="mb-2" {...props} />, strong: ({node, ...props}) => <strong className="font-bold text-inherit" {...props} /> }}>{currentTopic.summary}</ReactMarkdown> </AccordionItem> )}
                     {currentTopic.keyPoints?.length > 0 && ( <AccordionItem title="Pontos-Chave"> <ul className="space-y-2 list-inside list-disc"> {currentTopic.keyPoints.map((point, index) => <li key={index}><ReactMarkdown components={{ p: ({node, ...props}) => <span className="inline" {...props} /> }}>{point.text}</ReactMarkdown></li>)} </ul> </AccordionItem> )}
                     {currentTopic.resources?.length > 0 && ( <AccordionItem title="Recursos Recomendados"> <div className="-mx-3"> {currentTopic.resources.map((res, index) => <ResourceLink key={index} resource={res} />)} </div> </AccordionItem> )}
                     {currentTopic.projectPhase && ( <AccordionItem title="Projeto Prático"> <ReactMarkdown components={{ p: ({node, ...props}) => <p className="text-sm text-gray-300 mb-4" {...props} /> }}>{currentTopic.projectPhase.description}</ReactMarkdown> <Link to="/study-plan" state={{ defaultTab: 'projetos' }} className="inline-block mt-2 text-sm font-bold text-secondary hover:underline"> Ver detalhes em Projetos </Link> </AccordionItem> )}
                  </div>
                </div>
              </details>
            </div>
          </div>

          <div></div>

          <div className={`w-full flex justify-start transition-opacity duration-500 ${mode === 'break' ? 'opacity-20 pointer-events-none' : 'opacity-100'}`}>
            <div className="w-full max-w-sm">
              <NotesSection savedNotes={savedNotes} onSaveNote={handleSaveNote} onDeleteNote={handleDeleteNote} onEditNote={handleEditNote} />
            </div>
          </div>
        </main>
      </div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center justify-center gap-4 w-[30rem] pointer-events-none">
        <div className={`mb-2 text-lg font-bold ${mode === 'focus' ? 'text-gray-400' : 'text-white'}`}> <span>{mode === 'focus' ? 'Foco' : 'Descanso'}</span> </div>
        <div className="relative w-96 h-96">
            <svg className="absolute inset-0" viewBox="0 0 120 120"> <circle stroke="currentColor" cx="60" cy="60" r="56" fill="transparent" strokeWidth="8" className={`${currentTrackColor} transition-colors duration-500`} /> <circle stroke="currentColor" cx="60" cy="60" r="56" fill="transparent" strokeWidth="8" className={`${isActive ? currentColor : restingColor} -rotate-90 origin-center transition-colors duration-500`} strokeDasharray={circumference} strokeDashoffset={isActive ? strokeDashoffset : 0} strokeLinecap="round" /> </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-7xl font-bold tracking-tighter">{formatTime(timeRemaining)}</span>
              <div className={`mt-2 text-center transition-opacity duration-500 ${mode === 'break' ? 'opacity-20' : 'opacity-100'}`}>
                  <span className={`text-lg font-medium ${mode === 'focus' ? 'text-gray-400' : 'text-white'}`}>01:20:00 | Ciclo de Flexbox</span>
                  <span className={`block ${mode === 'focus' ? 'text-gray-600' : 'text-gray-400'}`}>Próximo: Teoria de Grid</span>
              </div>
            </div>
        </div>
        <div className="flex items-center justify-center gap-6 pointer-events-auto">
            <button onClick={handleReset} className={`p-4 rounded-full ${controlButtonColor} ${mode === 'focus' ? 'text-gray-300' : 'text-white'} hover:text-white transition-colors`} title="Reiniciar Foco"> <RotateCcw size={24} /> </button>
            <button onClick={handlePlayPause} className={`w-24 h-24 flex items-center justify-center rounded-full ${isActive ? currentBgColor : restingBgColor} text-gray-900 shadow-lg shadow-black/20 hover:brightness-110 transition-colors`} title={isActive ? 'Pausar' : 'Iniciar'}> {isActive ? <Pause size={40} /> : <Play size={40} className="ml-1" />} </button>
            <button onClick={handleStop} className={`p-4 rounded-full ${controlButtonColor} ${mode === 'focus' ? 'text-gray-300' : 'text-white'} hover:text-white transition-colors`} title="Parar"> <Square size={24} /> </button>
        </div>
      </div>
      
      <div className="fixed bottom-8 right-8 z-20"> <button className="w-16 h-16 flex items-center justify-center rounded-full bg-secondary text-gray-900 shadow-lg shadow-green-500/30 hover:scale-110 transition-transform"> <Bot size={32} /> </button> </div>
      
      <SettingsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSaveSettings} initialFocusDuration={focusDuration} initialBreakDuration={breakDuration} />
    </div>
  );
}