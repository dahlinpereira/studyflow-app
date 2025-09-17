import React from 'react';
import { Link } from 'react-router-dom'; // Importa o Link
import { iconMap } from './sharedConstants.jsx';
import { Code, Server, Database, Cloud, Layers3, Smartphone, TestTube2, ShieldCheck, Palette, GanttChartSquare, Network, Wrench } from 'lucide-react';

const tagIconMap = {
    'Front-end': <Code size={14} className="text-gray-400" />,
    'Back-end': <Server size={14} className="text-gray-400" />,
    'Dados': <Database size={14} className="text-gray-400" />,
    'Infra': <Cloud size={14} className="text-gray-400" />,
    'Full-Stack': <Layers3 size={14} className="text-gray-400" />,
    'Mobile': <Smartphone size={14} className="text-gray-400" />,
    'QA': <TestTube2 size={14} className="text-gray-400" />,
    'Segurança': <ShieldCheck size={14} className="text-gray-400" />,
    'Design': <Palette size={14} className="text-gray-400" />,
    'Produto': <GanttChartSquare size={14} className="text-gray-400" />,
    'Arquitetura': <Network size={14} className="text-gray-400" />,
    'Core': <Code size={14} className="text-gray-400" />,
    'Ferramentas': <Wrench size={14} className="text-gray-400" />,
};
  
const tagLevelColors = {
    'Iniciante': 'bg-green-500/20 text-green-300',
    'Intermediário': 'bg-yellow-500/20 text-yellow-300',
    'Avançado': 'bg-red-500/20 text-red-300',
    'Essencial': 'bg-blue-500/20 text-blue-300',
    'Liderança': 'bg-purple-500/20 text-purple-300'
};
  
const Tag = ({ text, type }) => {
    const isLevel = type === 'level';
    const colorClass = isLevel ? (tagLevelColors[text] || 'bg-gray-700 text-gray-300') : 'bg-gray-700 text-gray-300';
    
    return (
      <span className={`flex items-center gap-1.5 text-xs font-medium py-1 px-3 rounded-full ${colorClass}`}>
        {!isLevel && tagIconMap[text]}
        {text}
      </span>
    );
};
  
export function RoadmapCard({ id, title, description, iconName, tags = [] }) {
    const cardContent = (
        <>
            <div className="flex items-center gap-4">
                <div className="bg-gray-700 rounded-lg p-3">
                    {iconMap[iconName] || iconMap['default']}
                </div>
                <h3 className="flex-1 text-lg font-bold text-white">{title}</h3>
            </div>
            <p className="text-sm text-gray-400 flex-grow">{description}</p>
            <div className="flex flex-wrap gap-2 mt-auto pt-2">
                {tags.map((tag, index) => (
                    <Tag key={index} text={tag.text} type={tag.type} />
                ))}
            </div>
        </>
    );

    const cardClasses = "group flex flex-col gap-4 rounded-xl border border-gray-700 p-5 transition-all duration-300 hover:border-secondary hover:shadow-lg hover:shadow-secondary/10 hover:-translate-y-1 bg-gray-800/30 h-full";

    // Se o card tiver um ID, ele se torna um Link. Senão, um div não clicável.
    return id ? (
      <Link to={`/preview/${id}`} className={cardClasses}>
        {cardContent}
      </Link>
    ) : (
      <div className={cardClasses + " opacity-50 cursor-not-allowed"}>
        {cardContent}
      </div>
    );
}