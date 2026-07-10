// src/components/TopicNode.jsx
import React from 'react';

const TopicNode = ({ topic, onClick, isSelected }) => {
  return (
    <g onClick={onClick} style={{ cursor: 'pointer' }}>
      <rect
        width={200}
        height={50}
        rx="8"
        fill={isSelected ? '#3DD6B4' : '#6B7280'}
        stroke={isSelected ? '#22c55e' : '#374151'}
        strokeWidth="2"
      />
      <foreignObject x="10" y="5" width={180} height={40}>
        <div className="text-white text-sm font-semibold text-center truncate" title={topic.title}>
          {topic.title.substring(0, 35)}
        </div>
      </foreignObject>
    </g>
  );
};

export default TopicNode;