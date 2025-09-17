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

// Função para truncar texto
const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};

// Opções pré-definidas para Pomodoro
const POMODORO_PRESETS = {
  'Básico': { focus: 25, break: 5, note: 'Ponto de partida ideal' },
  'Padrão': { focus: 45, break: 15, note: 'Eficaz para a maioria das matérias' },
  'Profundo': { focus: 60, break: 20, note: 'Para tarefas mais complexas' },
  'Intenso': { focus: 90, break: 30, note: 'Máximo para intensidade e segurança' },
  'Teste': { focus: 1, break: 1, note: 'Configuração de teste' }
};

// Opções pré-definidas para Ciclos
const CYCLE_PRESETS = {
  'Padrão': { total: 60, maxCycles: 6 },
  'Profundo': { total: 90, maxCycles: 4 },
  'Intenso': { total: 120, maxCycles: 3 },
  'Teste': { total: 2, maxCycles: 3 }
};

const MAX_DAILY_STUDY_TIME = 6 * 60; // 6 horas em minutos

export function StudyDeckPage() {
  const { topicId } = useParams();
  const currentTopic = frontendRoadmap.modules.flatMap(m => m.topics).find(t => t.id === topicId);
  
  const [mode, setMode] = useState('focus');
  const [focusDuration, setFocusDuration] = useState(25);
  const [breakDuration, setBreakDuration] = useState(5);
  const [timeRemaining, setTimeRemaining] = useState(focusDuration * 60);
  const [cycleTimeRemaining, setCycleTimeRemaining] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [savedNotes, setSavedNotes] = useState([]);
  const [pomodoroPreset, setPomodoroPreset] = useState('Básico');
  const [cyclePreset, setCyclePreset] = useState(null);
  const [cycleTotalTime, setCycleTotalTime] = useState(0);
  const [numCycles, setNumCycles] = useState(0);
  const [cycleDescriptions, setCycleDescriptions] = useState([]);
  const [currentCycleIndex, setCurrentCycleIndex] = useState(0);
  const [displayInfo, setDisplayInfo] = useState('');
  const [rotationCount, setRotationCount] = useState(0);
  const [prolongationActive, setProlongationActive] = useState(false);
  const [showCyclePrompt, setShowCyclePrompt] = useState(false);
  const [animationTrigger, setAnimationTrigger] = useState(0);
  const [cyclesCompleted, setCyclesCompleted] = useState(false);
  const [previousState, setPreviousState] = useState(null);
  
  const titleRef = useRef(null);
  const summaryRef = useRef(null);
  const isInitialMount = useRef(true);

  // Lógica de adaptação do texto do título
  useEffect(() => {
    if (!titleRef.current || !summaryRef.current || !currentTopic) return;
    
    const element = titleRef.current;
    const container = summaryRef.current;
    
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

  // Atualizar tempos do Pomodoro baseado no preset
  useEffect(() => {
    const preset = POMODORO_PRESETS[pomodoroPreset];
    setFocusDuration(preset.focus);
    setBreakDuration(preset.break);
    setTimeRemaining(preset.focus * 60);
  }, [pomodoroPreset]);

  // Inicializar e atualizar tempo do ciclo
  useEffect(() => {
    if (cyclePreset && numCycles > 0) {
      setCycleTimeRemaining(cycleTotalTime * 60);
    } else {
      setCycleTimeRemaining(0);
    }
  }, [cyclePreset, cycleTotalTime, numCycles]);

  // Lógica de rotação de informações do ciclo
  useEffect(() => {
    if (!cyclePreset || numCycles === 0 || !isActive || showCyclePrompt) {
      setDisplayInfo('');
      return;
    }

    const infoCycle = [
      `Próximo: ${truncateText(cycleDescriptions[currentCycleIndex + 1] || `Ciclo ${currentCycleIndex + 2}`, 20)}`,
      `Total de Ciclos: ${numCycles}`,
      `Ciclos Disponíveis: ${numCycles}`,
      `Tempo Total: ${Math.floor((cycleTotalTime * numCycles) / 60)}:${((cycleTotalTime * numCycles) % 60).toString().padStart(2, '0')}`,
      `Tempo Disponível: ${Math.floor(MAX_DAILY_STUDY_TIME / 60)}:${(MAX_DAILY_STUDY_TIME % 60).toString().padStart(2, '0')}`
    ];

    let timeoutId;
    const startRotation = () => {
      let index = 0;
      setRotationCount(0);
      setProlongationActive(false);

      const rotate = () => {
        if (prolongationActive) {
          setDisplayInfo(infoCycle[0]);
          timeoutId = setTimeout(() => {
            setProlongationActive(false);
            startRotation();
          }, 120000); // 2 minutos
          return;
        }

        setDisplayInfo(infoCycle[index]);
        index = (index + 1) % infoCycle.length;
        if (index === 0) {
          setRotationCount(prev => prev + 1);
          if (rotationCount >= 1) {
            setProlongationActive(true);
            return;
          }
        }
        timeoutId = setTimeout(rotate, index === 0 ? 10000 : 5000); // 10s para "Próximo", 5s para outros
      };

      rotate();
    };

    if (isActive) startRotation();
    return () => clearTimeout(timeoutId);
  }, [cyclePreset, numCycles, cycleDescriptions, currentCycleIndex, isActive, rotationCount, showCyclePrompt]);

  // Lógica de Anotações (Preservada)
  useEffect(() => {
    try {
      const notes = JSON.parse(localStorage.getItem('studyflow-notes') || '[]');
      updateNotesInStorage(notes);
    } catch (error) { console.error("Falha ao carregar anotações", error); }
  }, []);

  // Lógica do Timer Pomodoro (Independente)
  useEffect(() => {
    let intervalId = null;
    if (isActive && timeRemaining > 0) {
      intervalId = setInterval(() => {
        setTimeRemaining(t => t - 1);
      }, 1000);
    } else if (isActive && timeRemaining === 0) {
      if (mode === 'focus') {
        toast.success('Fim do foco! Descanse. +25 XP ✨', { duration: 4000 });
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

  // Lógica do Timer do Ciclo (Paralelo, Limitador)
  useEffect(() => {
    let cycleIntervalId = null;
    if (isActive && cyclePreset && cycleTimeRemaining > 0) {
      cycleIntervalId = setInterval(() => {
        setCycleTimeRemaining(ct => ct - 1);
      }, 1000);
    } else if (isActive && cyclePreset && cycleTimeRemaining === 0) {
      setShowCyclePrompt(true);
      setIsActive(false); // Para o Pomodoro
      setTimeRemaining(0); // Zera o Pomodoro
      if (currentCycleIndex === numCycles - 1) {
        setCyclesCompleted(true); // Marca como concluído
        setShowCyclePrompt(true); // Mantém a mensagem para o último ciclo
      }
    }
    return () => clearInterval(cycleIntervalId);
  }, [isActive, cycleTimeRemaining, cyclePreset, currentCycleIndex, numCycles]);

  // Reiniciar Pomodoro com ciclo
  const startNextCycle = () => {
    if (currentCycleIndex < numCycles - 1) {
      setCurrentCycleIndex(prev => prev + 1);
      setCycleTimeRemaining(cycleTotalTime * 60);
      setTimeRemaining(focusDuration * 60);
      setMode('focus');
      setShowCyclePrompt(false);
      setIsActive(true);
      setAnimationTrigger(prev => prev + 1);
    }
  };

  useEffect(() => {
    const newDuration = (mode === 'focus' ? focusDuration : breakDuration) * 60;
    setTimeRemaining(newDuration);

    if (isInitialMount.current) {
      isInitialMount.current = false;
    }
  }, [mode, focusDuration, breakDuration]);
  
  // Efeito para background (Preservada)
  useEffect(() => {
    const focusBgColor = '#131720'; const breakBgColor = '#2f1717';
    document.body.style.backgroundColor = mode === 'focus' ? focusBgColor : breakBgColor;
    return () => { document.body.style.backgroundColor = ''; };
  }, [mode]);

  // --- FUNÇÕES HANDLER ---
  const updateNotesInStorage = (notes) => { setSavedNotes(notes); localStorage.setItem('studyflow-notes', JSON.stringify(notes)); };
  const handleSaveNote = (noteText) => { if (!noteText.trim()) return; const newNote = { id: Date.now(), text: noteText, timestamp: new Date().toISOString() }; const updatedNotes = [newNote, ...savedNotes]; updateNotesInStorage(updatedNotes); toast.success('Anotação salva!'); };
  const handleDeleteNote = (idToDelete) => { const updatedNotes = savedNotes.filter(note => note.id !== idToDelete); updateNotesInStorage(updatedNotes); toast.error('Anotação removida.'); };
  const handleEditNote = (noteId, newText) => { if (!newText.trim()) return; const updatedNotes = savedNotes.map(note => (note.id === noteId ? { ...note, text: newText } : note)); updateNotesInStorage(updatedNotes); toast('Anotação atualizada!', { icon: '✏️' }); };
  
  const handlePlayPause = () => {
    if (showCyclePrompt) {
      if (currentCycleIndex < numCycles - 1) {
        startNextCycle();
      }
      // Não permite iniciar após todos os ciclos sem reconfiguração
    } else if (!cyclesCompleted) {
      setIsActive(!isActive);
    }
  };
  const handleReset = () => {
    if (!cyclesCompleted) {
      setMode('focus');
      setTimeRemaining(focusDuration * 60);
      setCycleTimeRemaining(cycleTotalTime * 60);
      setIsActive(true);
      setCurrentCycleIndex(0);
      setShowCyclePrompt(false);
    }
  };
  const handleStop = () => {
    setIsActive(false);
    setMode('focus');
    setFocusDuration(POMODORO_PRESETS['Básico'].focus); // Atualiza focusDuration para padrão
    setBreakDuration(POMODORO_PRESETS['Básico'].break); // Atualiza breakDuration para padrão
    setTimeRemaining(POMODORO_PRESETS['Básico'].focus * 60); // Reset para padrão inicial
    setCycleTimeRemaining(0);
    setCyclePreset(null);
    setNumCycles(0);
    setCycleDescriptions([]);
    setCurrentCycleIndex(0);
    setShowCyclePrompt(false);
    setCyclesCompleted(false);
    setDisplayInfo('');
    setRotationCount(0);
    setProlongationActive(false);
    setAnimationTrigger(prev => prev + 1); // Força atualização do arco
  };
  const handleConfig = () => {
    setPreviousState({
      mode,
      timeRemaining,
      cycleTimeRemaining,
      isActive,
      showCyclePrompt,
      cyclesCompleted,
      currentCycleIndex
    });
    setIsModalOpen(true);
  };
  const handleModalClose = () => {
    setIsModalOpen(false);
    if (previousState) {
      setMode(previousState.mode);
      setTimeRemaining(previousState.timeRemaining);
      setCycleTimeRemaining(previousState.cycleTimeRemaining);
      setIsActive(previousState.isActive);
      setShowCyclePrompt(previousState.showCyclePrompt);
      setCyclesCompleted(previousState.cyclesCompleted);
      setCurrentCycleIndex(previousState.currentCycleIndex);
      setPreviousState(null);
    }
  };
  const handleSaveSettings = (settings) => {
    setPomodoroPreset(settings.pomodoroPreset);
    setCyclePreset(settings.cyclePreset || null);
    setCycleTotalTime(settings.cycleTotalTime || 0);
    setNumCycles(settings.numCycles || 0);
    setCycleDescriptions(settings.cycleDescriptions || []);
    setFocusDuration(settings.focusDuration);
    setBreakDuration(settings.breakDuration);
    setMode('focus');
    setIsActive(false);
    setIsModalOpen(false);
    setCurrentCycleIndex(0);
    setCycleTimeRemaining(settings.cycleTotalTime * 60 || 0);
    setTimeRemaining(settings.focusDuration * 60); // Atualiza o timeRemaining imediatamente
    setShowCyclePrompt(false);
    setCyclesCompleted(false);
  };

  // Funções e variáveis de estilo
  const formatTime = (seconds) => { 
    seconds = Math.max(0, seconds); // Evita valores negativos
    const minutes = Math.floor(seconds / 60); const remainingSeconds = seconds % 60; return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`; 
  };
  const circumference = 2 * Math.PI * 56; const totalDuration = (mode === 'focus' ? focusDuration : breakDuration) * 60; const progress = totalDuration > 0 ? timeRemaining / totalDuration : 0; const strokeDashoffset = circumference * (1 - progress);
  const focusColor = "text-[#22c55e]"; const breakColor = "text-[#f97316]"; const breakTrackColor = "text-orange-900/50"; const restingColor = "text-gray-800"; const focusBgColor = "bg-[#22c55e]"; const breakBgColor = "bg-[#f97316]"; const restingBgColor = "bg-secondary";
  const disabledButtonColor = "bg-gray-600/50 text-gray-500"; // Cor neutra para botões desativados
  const currentColor = mode === 'focus' ? focusColor : breakColor; const currentBgColor = mode === 'focus' ? focusBgColor : breakBgColor; const currentTrackColor = mode === 'focus' ? 'text-gray-800' : breakTrackColor; const controlButtonColor = mode === 'focus' ? 'bg-gray-800/50' : 'bg-orange-900/50 hover:bg-orange-800/60'; const headerTextColor = mode === 'focus' ? 'text-gray-400' : 'text-gray-200'; const headerBgColor = mode === 'focus' ? 'bg-[#131720]/80' : 'bg-[#2f1717]/80';
  const cycleInfoColor = mode === 'focus' ? 'text-gray-100' : 'text-gray-200';
  const cycleNextInfoColor = mode === 'focus' ? 'text-gray-500' : 'text-gray-400';

  if (!currentTopic) { return <div className="flex items-center justify-center h-screen text-white">Tópico não encontrado.</div>; }

  return (
    <div className="relative flex flex-col h-screen text-white font-sans transition-colors duration-500 overflow-hidden">
      <header className={`absolute top-0 left-0 w-full p-6 flex justify-between items-center z-20 transition-colors duration-500 backdrop-blur-sm ${headerBgColor}`}>
        <Link to="/study-plan" className={`flex items-center gap-2 ${headerTextColor} hover:text-white transition-colors text-sm`}> <ChevronLeft size={18} /> Voltar ao Roadmap </Link>
        <div className="flex items-center gap-4"> <button className={`${headerTextColor} hover:text-white transition-colors`}><Volume2 size={20} /></button> <button onClick={handleConfig} className={`${headerTextColor} hover:text-white transition-colors`}> <Settings size={20} /> </button> </div>
      </header>

      <div className="absolute inset-0 overflow-y-auto z-0">
        <main className="grid grid-cols-1 lg:grid-cols-[2fr_3fr_2fr] gap-8 items-start pt-28 px-8 min-h-full">
          
          <div className={`w-full flex justify-end transition-opacity duration-500 ${mode === 'break' ? 'opacity-20 pointer-events-none' : 'opacity-100'}`}>
            <div className="w-full max-w-sm">
              <details className="bg-gray-800/50 rounded-2xl shadow-lg group flex flex-col" style={{ minHeight: '168px' }}>
                <summary ref={summaryRef} className="p-6 relative cursor-pointer list-none" style={{ height: '168px' }}>
                  <h1 ref={titleRef} className="font-bold text-xl leading-tight w-full mb-0">
                    <ReactMarkdown components={{p: ({...props}) => <span className="inline" {...props} />}}>
                      {currentTopic.title}
                    </ReactMarkdown>
                  </h1>
                  <div className="absolute bottom-6 right-6 text-gray-400 group-hover:text-white">
                    <ChevronDown className="transition-transform group-open:rotate-180" size={22} />
                  </div>
                </summary>
                
                <div className="px-6 pb-6">
                  <div className="border-t border-gray-700 pt-2 divide-y divide-gray-700">
                     {currentTopic.summary && ( <AccordionItem title="Resumo/Aula"> <ReactMarkdown components={{ p: ({...props}) => <p className="mb-2" {...props} />, strong: ({...props}) => <strong className="font-bold text-inherit" {...props} /> }}>{currentTopic.summary}</ReactMarkdown> </AccordionItem> )}
                     {currentTopic.keyPoints?.length > 0 && ( <AccordionItem title="Pontos-Chave"> <ul className="space-y-2 list-inside list-disc"> {currentTopic.keyPoints.map((point, index) => <li key={index}><ReactMarkdown components={{ p: ({...props}) => <span className="inline" {...props} /> }}>{point.text}</ReactMarkdown></li>)} </ul> </AccordionItem> )}
                     {currentTopic.resources?.length > 0 && ( <AccordionItem title="Recursos Recomendados"> <div className="-mx-3"> {currentTopic.resources.map((res, index) => <ResourceLink key={index} resource={res} />)} </div> </AccordionItem> )}
                     {currentTopic.projectPhase && ( <AccordionItem title="Projeto Prático"> <ReactMarkdown components={{ p: ({...props}) => <p className="text-sm text-gray-300 mb-4" {...props} /> }}>{currentTopic.projectPhase.description}</ReactMarkdown> <Link to="/study-plan" state={{ defaultTab: 'projetos' }} className="inline-block mt-2 text-sm font-bold text-secondary hover:underline"> Ver detalhes em Projetos </Link> </AccordionItem> )}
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
        {(isActive && !showCyclePrompt && !cyclesCompleted) && (
          <div className={`mb-2 text-lg font-bold ${mode === 'focus' ? 'text-gray-400' : 'text-white'}`}>
            <span>{mode === 'focus' ? 'Foco' : 'Descanso'}</span>
          </div>
        )}
        {showCyclePrompt && currentCycleIndex < numCycles - 1 && (
          <div className="text-center text-xl font-bold text-gray-300 animate-fade-in">
            Iniciar o Próximo Ciclo?
          </div>
        )}
        {cyclesCompleted && (
          <div className="text-center text-xl font-bold text-gray-300 animate-fade-in">
            Todos os Ciclos Concluídos
          </div>
        )}
        <div className="relative w-96 h-96">
            <svg className="absolute inset-0" viewBox="0 0 120 120"> <circle stroke="currentColor" cx="60" cy="60" r="56" fill="transparent" strokeWidth="8" className={`${currentTrackColor} transition-colors duration-500`} /> <circle stroke="currentColor" cx="60" cy="60" r="56" fill="transparent" strokeWidth="8" className={`${isActive ? currentColor : restingColor} -rotate-90 origin-center transition-colors duration-500`} strokeDasharray={circumference} strokeDashoffset={isActive ? strokeDashoffset : 0} strokeLinecap="round" /> </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-7xl font-bold tracking-tighter text-gray-100">{formatTime(timeRemaining)}</span>
              {(!cyclePreset || numCycles === 0 || cyclesCompleted) && (
                <div className="mt-2 text-center transition-opacity duration-500">
                  <p className={`text-lg font-medium ${mode === 'focus' ? 'text-gray-400' : 'text-white'}`}>Sem ciclos definidos</p>
                  <button
                    onClick={handleConfig}
                    className="mt-2 text-sm text-secondary hover:underline pointer-events-auto"
                    disabled={isActive}
                  >
                    Configurar
                  </button>
                </div>
              )}
              {!cyclesCompleted && cyclePreset && numCycles > 0 && (
                <div key={animationTrigger} className="text-center transition-all duration-500 ease-in-out transform animate-level-up">
                  <div className={`mt-2 text-lg font-medium flex items-center justify-center gap-2 ${cycleInfoColor}`}>
                    <span>{truncateText(cycleDescriptions[currentCycleIndex] || `Ciclo ${currentCycleIndex + 1}`, 20)}</span>
                    <span className="text-gray-500">|</span>
                    <span>{formatTime(cycleTimeRemaining)}</span>
                  </div>
                  {currentCycleIndex + 1 < numCycles && (
                    <div className={`mt-1 text-sm ${cycleNextInfoColor} animate-slide-up delay-200`}>
                      {displayInfo || `Próximo: ${truncateText(cycleDescriptions[currentCycleIndex + 1] || `Ciclo ${currentCycleIndex + 2}`, 20)}`}
                    </div>
                  )}
                </div>
              )}
            </div>
        </div>
        <div className="flex items-center justify-center gap-6 pointer-events-auto">
            <button onClick={handleReset} className={`p-4 rounded-full ${cyclesCompleted ? disabledButtonColor : controlButtonColor} ${mode === 'focus' ? 'text-gray-300' : 'text-white'} hover:text-white transition-colors`} title="Reiniciar Foco" disabled={cyclesCompleted}> <RotateCcw size={24} /> </button>
            <button onClick={handlePlayPause} className={`w-24 h-24 flex items-center justify-center rounded-full ${isActive || showCyclePrompt ? currentBgColor : restingBgColor} text-gray-900 shadow-lg shadow-black/20 hover:brightness-110 transition-colors ${cyclesCompleted ? disabledButtonColor : ''}`} title={isActive ? 'Pausar' : showCyclePrompt ? 'Iniciar Próximo Ciclo' : 'Iniciar'} disabled={cyclesCompleted}> {isActive ? <Pause size={40} /> : <Play size={40} className="ml-1" /> } </button>
            <button onClick={handleStop} className={`p-4 rounded-full ${cyclesCompleted ? disabledButtonColor : controlButtonColor} ${mode === 'focus' ? 'text-gray-300' : 'text-white'} hover:text-white transition-colors`} title="Parar" disabled={cyclesCompleted}> <Square size={24} /> </button>
        </div>
      </div>
      
      <div className="fixed bottom-8 right-8 z-20"> <button className="w-16 h-16 flex items-center justify-center rounded-full bg-secondary text-gray-900 shadow-lg shadow-green-500/30 hover:scale-110 transition-transform"> <Bot size={32} /> </button> </div>
      
      <SettingsModal 
        isOpen={isModalOpen} 
        onClose={handleModalClose} 
        onSave={handleSaveSettings} 
        initialFocusDuration={focusDuration} 
        initialBreakDuration={breakDuration}
        pomodoroPresets={POMODORO_PRESETS}
        cyclePresets={CYCLE_PRESETS}
      />
    </div>
  );
}