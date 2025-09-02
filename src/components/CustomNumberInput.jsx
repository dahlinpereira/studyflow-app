import React from 'react';
import { Minus, Plus } from 'lucide-react';

export function CustomNumberInput({ value, onChange, min = 1, max = 60 }) {
  const handleIncrement = () => {
    const numericValue = parseInt(value, 10) || 0;
    if (numericValue < max) {
      onChange(String(numericValue + 1));
    }
  };

  const handleDecrement = () => {
    const numericValue = parseInt(value, 10) || 0;
    if (numericValue > min) {
      onChange(String(numericValue - 1));
    }
  };

  const handleChange = (e) => {
    const newValue = e.target.value;
    // Permite campo vazio, mas não permite valores fora do range ao digitar
    if (newValue === '' || (Number(newValue) >= min && Number(newValue) <= max)) {
      onChange(newValue);
    }
  };


  return (
    <div className="flex items-center justify-between w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus-within:ring-2 focus-within:ring-secondary focus-within:border-secondary">
      <button 
        type="button" 
        onClick={handleDecrement}
        className="text-gray-400 hover:text-white transition-colors"
      >
        <Minus size={16} />
      </button>
      
      <input 
        type="text" 
        value={value}
        onChange={handleChange}
        pattern="[0-9]*"
        className="w-full bg-transparent text-center font-bold text-lg focus:outline-none"
      />
      
      <button 
        type="button" 
        onClick={handleIncrement}
        className="text-gray-400 hover:text-white transition-colors"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}