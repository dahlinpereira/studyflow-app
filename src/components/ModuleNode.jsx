import React from 'react';

const ModuleNode = ({ module, onClick, isSelected }) => {
  const titleParts = module.title.split(':');
  const moduleNumber = titleParts[0]?.replace('Módulo ', '').trim();
  const moduleName = titleParts[1]?.trim() || 'Módulo';

  return (
    <g onClick={onClick} style={{ cursor: 'pointer' }}>
      <rect
        width={320} // Largura aumentada
        height={100} // Altura aumentada
        rx="12"
        fill={isSelected ? '#2A4D8E' : '#1F2937'} // Usando cores do blueprint
        stroke={isSelected ? '#3DD6B4' : '#4B5563'}
        strokeWidth="2"
        className="transition-all duration-300"
      />
      <foreignObject x="10" y="10" width={300} height={80}>
        <div className="flex items-center gap-4 h-full text-white p-2">
          <div className="flex-shrink-0 size-14 rounded-lg bg-gray-900/50 flex items-center justify-center text-2xl font-bold">
            {moduleNumber}
          </div>
          {/* DIV com altura fixa para permitir quebra de linha */}
          <div className="h-full flex items-center" title={module.title}>
             <h3 className="font-bold text-base leading-tight">{moduleName}</h3>
          </div>
        </div>
      </foreignObject>
    </g>
  );
};

export default ModuleNode;