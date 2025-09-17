import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { CustomNumberInput } from './CustomNumberInput';

export function SettingsModal({ isOpen, onClose, onSave, initialFocusDuration, initialBreakDuration, pomodoroPresets, cyclePresets }) {
  const [pomodoroPreset, setPomodoroPreset] = useState('Básico');
  const [focusTime, setFocusTime] = useState(initialFocusDuration);
  const [breakTime, setBreakTime] = useState(initialBreakDuration);
  const [cyclePreset, setCyclePreset] = useState(null);
  const [cycleTotalTime, setCycleTotalTime] = useState(0);
  const [numCycles, setNumCycles] = useState(0);
  const [cycleDescriptions, setCycleDescriptions] = useState([]);

  useEffect(() => {
    if (isOpen) {
      setPomodoroPreset('Básico');
      setFocusTime(pomodoroPresets['Básico'].focus);
      setBreakTime(pomodoroPresets['Básico'].break);
      setCyclePreset(null);
      setCycleTotalTime(0);
      setNumCycles(0);
      setCycleDescriptions([]);
    }
  }, [isOpen, pomodoroPresets]);

  if (!isOpen) return null;

  const handlePomodoroIncrement = () => {
    const presets = Object.keys(pomodoroPresets);
    const currentIndex = presets.indexOf(pomodoroPreset);
    const nextIndex = (currentIndex + 1) % presets.length;
    const nextPreset = presets[nextIndex];
    setPomodoroPreset(nextPreset);
    setFocusTime(pomodoroPresets[nextPreset].focus);
    setBreakTime(pomodoroPresets[nextPreset].break);
  };

  const handlePomodoroDecrement = () => {
    const presets = Object.keys(pomodoroPresets);
    const currentIndex = presets.indexOf(pomodoroPreset);
    const prevIndex = currentIndex === 0 ? presets.length - 1 : currentIndex - 1;
    const prevPreset = presets[prevIndex];
    setPomodoroPreset(prevPreset);
    setFocusTime(pomodoroPresets[prevPreset].focus);
    setBreakTime(pomodoroPresets[prevPreset].break);
  };

  const handleCycleIncrement = () => {
    if (!cyclePreset) {
      const presets = Object.keys(cyclePresets);
      setCyclePreset(presets[0]);
      setCycleTotalTime(cyclePresets[presets[0]].total);
      setNumCycles(1);
      setCycleDescriptions([`Ciclo 1`]);
    } else if (numCycles < cyclePresets[cyclePreset].maxCycles) {
      setNumCycles(prev => prev + 1);
      setCycleDescriptions(prev => [...prev, `Ciclo ${prev.length + 1}`]);
    }
  };

  const handleCycleDecrement = () => {
    if (numCycles > 0) {
      setNumCycles(prev => prev - 1);
      setCycleDescriptions(prev => prev.slice(0, -1));
      if (numCycles - 1 === 0) {
        setCyclePreset(null);
        setCycleTotalTime(0);
      }
    }
  };

  const handleCycleDescriptionChange = (index, value) => {
    setCycleDescriptions(prev => prev.map((desc, i) => i === index ? value : desc));
  };

  const handleSave = () => {
    onSave({
      pomodoroPreset,
      cyclePreset,
      cycleTotalTime,
      numCycles,
      cycleDescriptions,
      focusDuration: focusTime,
      breakDuration: breakTime
    });
  };

  const isFormValid = focusTime > 0 && breakTime > 0 && (numCycles === 0 || cycleTotalTime > 0);

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-2xl shadow-lg p-8 w-full max-w-md m-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Configurar Sessão de Estudo</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        {/* Seção Pomodoro */}
        <div className="mb-6 p-4 bg-gray-700/30 rounded-lg">
          <h3 className="text-lg font-bold text-white mb-2">Pomodoro</h3>
          <p className="text-sm text-gray-400 mb-4">{pomodoroPreset} | {pomodoroPresets[pomodoroPreset].note}</p>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-300">Tempo de Foco (minutos)</label>
              <div className="flex items-center gap-2">
                <button onClick={handlePomodoroDecrement} className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-gray-500">-</button>
                <span className="w-12 text-center text-lg font-bold">{focusTime}</span>
                <button onClick={handlePomodoroIncrement} className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-gray-500">+</button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-300">Tempo de Descanso (minutos)</label>
              <div className="flex items-center gap-2">
                <button onClick={handlePomodoroDecrement} className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-gray-500">-</button>
                <span className="w-12 text-center text-lg font-bold">{breakTime}</span>
                <button onClick={handlePomodoroIncrement} className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-gray-500">+</button>
              </div>
            </div>
          </div>
        </div>

        {/* Seção Ciclo de Estudo */}
        <div className="mb-6 p-4 bg-gray-700/30 rounded-lg">
          <h3 className="text-lg font-bold text-white mb-2">Ciclo de Estudo</h3>
          {cyclePreset ? (
            <>
              <p className="text-sm text-gray-400 mb-4">{cyclePreset} | {cyclePresets[cyclePreset].maxCycles} ciclos disponíveis</p>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-300">Tempo total do Ciclo (minutos)</label>
                  <div className="flex items-center gap-2">
                    <button onClick={() => { const presets = Object.keys(cyclePresets); const currentIndex = presets.indexOf(cyclePreset); const prevIndex = currentIndex === 0 ? presets.length - 1 : currentIndex - 1; setCyclePreset(presets[prevIndex]); setCycleTotalTime(cyclePresets[presets[prevIndex]].total); }} className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-gray-500">-</button>
                    <span className="w-12 text-center text-lg font-bold">{cycleTotalTime}</span>
                    <button onClick={() => { const presets = Object.keys(cyclePresets); const currentIndex = presets.indexOf(cyclePreset); const nextIndex = (currentIndex + 1) % presets.length; setCyclePreset(presets[nextIndex]); setCycleTotalTime(cyclePresets[presets[nextIndex]].total); }} className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-gray-500">+</button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-300">Total de Ciclos</label>
                  <div className="flex items-center gap-2">
                    <button onClick={handleCycleDecrement} className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-gray-500" disabled={numCycles === 0}>-</button>
                    <span className="w-12 text-center text-lg font-bold">{numCycles}</span>
                    <button onClick={handleCycleIncrement} className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white hover:bg-gray-500" disabled={numCycles >= cyclePresets[cyclePreset].maxCycles}>+</button>
                  </div>
                </div>
                {numCycles > 0 && (
                  <div className="space-y-2">
                    {Array.from({ length: numCycles }).map((_, index) => (
                      <input
                        key={index}
                        type="text"
                        value={cycleDescriptions[index] || ''}
                        onChange={(e) => handleCycleDescriptionChange(index, e.target.value)}
                        placeholder={`Descrição do Ciclo ${index + 1}`}
                        className="w-full p-2 bg-gray-700 text-white rounded-lg"
                      />
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="text-center py-4">
              <p className="text-sm text-gray-400 mb-4">Adicione um ciclo para estruturar seu estudo</p>
              <button 
                onClick={handleCycleIncrement}
                className="px-4 py-2 bg-secondary text-gray-900 rounded-lg font-bold"
              >
                + Adicionar Ciclo
              </button>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-4 mt-8">
          <button onClick={onClose} className="px-6 py-2 text-sm font-bold text-gray-300 bg-gray-700/50 hover:bg-gray-700 rounded-lg">
            Cancelar
          </button>
          <button 
            onClick={handleSave} 
            disabled={!isFormValid}
            className="px-6 py-2 text-sm font-bold text-gray-900 bg-secondary hover:brightness-110 rounded-lg transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
}