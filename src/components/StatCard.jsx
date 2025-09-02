import React from 'react';

export function StatCard({ icon, value, label, unit = '' }) {
  return (
    <div className="bg-gray-800/50 p-6 rounded-2xl flex items-center gap-6 shadow-md">
      <div className="bg-secondary/10 p-3 rounded-xl">
        {icon}
      </div>
      <div>
        <p className="text-4xl font-bold text-white">
          {value}
          {unit && <span className="text-2xl ml-1 text-gray-400">{unit}</span>}
        </p>
        <p className="text-base text-gray-400">{label}</p>
      </div>
    </div>
  );
}