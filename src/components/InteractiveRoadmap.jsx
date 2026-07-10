// src/components/InteractiveRoadmap.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { calculateLayoutPositions } from '../utils/layoutUtils';
import ModuleNode from './ModuleNode';
import TopicNode from './TopicNode';

const generatePathData = (positions) => {
  if (!positions || positions.length < 2) return '';
  const pathParts = positions.map((pos, index) => {
    const x = pos.x + pos.width / 2;
    const y = pos.y + pos.height / 2;
    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  });
  return pathParts.join(' ');
};

export const InteractiveRoadmap = ({ roadmapData, onModuleSelect, selectedModuleId }) => {
  if (!roadmapData?.modules?.length) {
    return <div className="text-white p-4">Erro: Dados do roadmap não carregados.</div>;
  }

  const positions = calculateLayoutPositions(roadmapData.modules);
  if (!positions.length) {
      return <div className="text-white p-4">Erro ao calcular posições dos módulos.</div>;
  }

  // Calcula o tamanho real necessário para o SVG
  const PADDING = 100;
  const contentWidth = Math.max(...positions.map(p => p.x + p.width)) + PADDING;
  const contentHeight = Math.max(...positions.map(p => p.y + p.height)) + PADDING * 2; // Mais padding vertical para tópicos

  const [expandedModuleId, setExpandedModuleId] = React.useState(null);
  const trailPath = generatePathData(positions);

  return (
    <div className="relative w-full h-full bg-gray-900 rounded-2xl shadow-lg border border-gray-700 flex items-center justify-center overflow-hidden">
      <TransformWrapper minScale={0.2} initialScale={0.7} centerOnInit={true}>
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            <TransformComponent wrapperStyle={{ width: '100%', height: '100%' }}>
              <svg width={contentWidth} height={contentHeight} viewBox={`0 0 ${contentWidth} ${contentHeight}`}>
                <motion.path
                  d={trailPath}
                  stroke="#374151"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                {positions.map((module) => {
                  const isSelected = module.id === selectedModuleId;
                  const isExpanded = module.id === expandedModuleId;

                  return (
                    <motion.g
                      key={module.id}
                      transform={`translate(${module.x}, ${module.y})`}
                      className="cursor-pointer group"
                      onClick={() => {
                        onModuleSelect(module);
                        setExpandedModuleId(isExpanded ? null : module.id);
                      }}
                    >
                      <ModuleNode module={module} isSelected={isSelected} />
                      {isExpanded && module.positionedTopics?.map((topic) => (
                        <g 
                          key={topic.id} 
                          transform={`translate(${topic.x - module.x}, ${topic.y - module.y})`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onModuleSelect({ ...module, selectedTopic: topic });
                          }}
                        >
                          <TopicNode topic={topic} isSelected={selectedModuleId === topic.id} />
                        </g>
                      ))}
                    </motion.g>
                  );
                })}
              </svg>
            </TransformComponent>
            <div className="absolute top-4 right-4 flex gap-2 z-10">
                <button onClick={() => zoomIn(0.2)} className="size-8 flex items-center justify-center bg-gray-800/80 text-white rounded-full hover:bg-gray-700 transition-colors" aria-label="Aumentar zoom">+</button>
                <button onClick={() => zoomOut(0.2)} className="size-8 flex items-center justify-center bg-gray-800/80 text-white rounded-full hover:bg-gray-700 transition-colors" aria-label="Diminuir zoom">-</button>
                <button onClick={() => resetTransform()} className="size-8 flex items-center justify-center bg-gray-800/80 text-white rounded-full hover:bg-gray-700 transition-colors" aria-label="Resetar zoom">⟲</button>
            </div>
          </>
        )}
      </TransformWrapper>
    </div>
  );
};