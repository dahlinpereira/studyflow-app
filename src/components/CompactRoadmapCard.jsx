import React from 'react';
import { iconMap } from './sharedConstants.jsx';

export function CompactRoadmapCard({ title, description, iconName }) {
  return (
    <a href="#" className="group flex items-start gap-4 rounded-xl border border-gray-700 p-4 transition-all duration-300 hover:border-secondary hover:bg-gray-800/40">
      <div className="bg-gray-700 rounded-lg p-3 mt-1">
        {React.cloneElement(iconMap[iconName] || iconMap['default'], { size: 20 })}
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-white text-base group-hover:text-secondary transition-colors">{title}</h4>
        <p className="text-xs text-gray-400 mt-1">{description}</p>
      </div>
    </a>
  );
}