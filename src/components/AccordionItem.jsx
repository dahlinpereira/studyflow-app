import React from 'react';
import { ChevronDown } from 'lucide-react';

export function AccordionItem({ title, children }) {
  return (
    <details className="group border-b border-gray-700 py-4">
      <summary className="flex items-center justify-between cursor-pointer list-none">
        <span className="font-semibold text-white group-hover:text-secondary">{title}</span>
        <ChevronDown size={20} className="text-gray-400 transition-transform duration-300 group-open:rotate-180" />
      </summary>
      <div className="text-gray-300 text-sm mt-4 leading-relaxed">
        {children}
      </div>
    </details>
  );
}