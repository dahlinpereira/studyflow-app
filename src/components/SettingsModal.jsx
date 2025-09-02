import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { CustomNumberInput } from './CustomNumberInput';

export function SettingsModal({ isOpen, onClose, onSave, initialFocusDuration, initialBreakDuration }) {
  const [focusTime, setFocusTime] = useState(String(initialFocusDuration));
  const [breakTime, setBreakTime] = useState(String(initialBreakDuration));

  useEffect(() => {
    if (isOpen) {
      setFocusTime(String(initialFocusDuration));
      setBreakTime(String(initialBreakDuration));
    }
  }, [isOpen, initialFocusDuration, initialBreakDuration]);


  if (!isOpen) return null;

  const isFormValid = (parseInt(focusTime, 10) > 0) && (parseInt(breakTime, 10) > 0);

  const handleSave = () => {
    const newFocus = Math.max(1, parseInt(focusTime, 10) || initialFocusDuration);
    const newBreak = Math.max(1, parseInt(breakTime, 10) || initialBreakDuration);

    onSave({
      focus: newFocus,
      break: newBreak
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-2xl shadow-lg p-8 w-full max-w-md m-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Configurar Sessão de Estudo</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-300 mb-2 block">Tempo de Foco (minutos)</label>
            <CustomNumberInput value={focusTime} onChange={setFocusTime} />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-300 mb-2 block">Tempo de Descanso (minutos)</label>
            <CustomNumberInput value={breakTime} onChange={setBreakTime} />
          </div>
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