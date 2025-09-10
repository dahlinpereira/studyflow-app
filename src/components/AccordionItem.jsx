// src/components/AccordionItem.jsx

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function AccordionItem({ title, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="py-4">
      <header 
        onClick={() => setIsOpen(!isOpen)} 
        className="flex items-center justify-between cursor-pointer"
      >
        <span className="font-semibold text-white hover:text-secondary transition-colors">{title}</span>
        <ChevronDown 
          size={20} 
          className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </header>
      {isOpen && (
        <div className="text-gray-300 text-sm mt-4 leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
}