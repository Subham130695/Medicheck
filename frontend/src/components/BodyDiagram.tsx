import React, { useState } from 'react';

const BODY_PARTS = [
  { id: 'head', label: 'Head', cx: 100, cy: 40, r: 18 },
  { id: 'chest', label: 'Chest', cx: 100, cy: 80, r: 22 },
  { id: 'abdomen', label: 'Abdomen', cx: 100, cy: 120, r: 20 },
  { id: 'left-arm', label: 'Left Arm', cx: 60, cy: 80, r: 12 },
  { id: 'right-arm', label: 'Right Arm', cx: 140, cy: 80, r: 12 },
  { id: 'left-leg', label: 'Left Leg', cx: 85, cy: 170, r: 14 },
  { id: 'right-leg', label: 'Right Leg', cx: 115, cy: 170, r: 14 },
];

interface BodyDiagramProps {
  selectedParts: string[];
  onSelect: (partId: string) => void;
  symptomMarkers?: { [partId: string]: { color: string; label: string } };
}

const BodyDiagram: React.FC<BodyDiagramProps> = ({ selectedParts, onSelect, symptomMarkers = {} }) => {
  return (
    <div className="flex flex-col items-center w-full max-w-xs mx-auto">
      <svg
        viewBox="0 0 200 220"
        className="w-full h-auto max-w-xs"
        style={{ background: 'none' }}
        aria-label="Human body diagram"
      >
        {/* Torso */}
        <rect x="85" y="58" width="30" height="70" rx="15" fill="#e0e7ef" stroke="#94a3b8" strokeWidth="2" />
        {/* Neck */}
        <rect x="95" y="48" width="10" height="15" rx="5" fill="#e0e7ef" stroke="#94a3b8" strokeWidth="2" />
        {/* Body Parts */}
        {BODY_PARTS.map(part => (
          <circle
            key={part.id}
            cx={part.cx}
            cy={part.cy}
            r={part.r}
            fill={selectedParts.includes(part.id) ? '#38bdf8' : '#f1f5f9'}
            stroke={selectedParts.includes(part.id) ? '#0ea5e9' : '#94a3b8'}
            strokeWidth={selectedParts.includes(part.id) ? 4 : 2}
            className="cursor-pointer transition-all duration-200"
            onClick={() => onSelect(part.id)}
            aria-label={part.label}
          />
        ))}
        {/* Symptom Markers */}
        {Object.entries(symptomMarkers).map(([partId, marker]) => {
          const part = BODY_PARTS.find(p => p.id === partId);
          if (!part) return null;
          return (
            <g key={partId}>
              <circle
                cx={part.cx}
                cy={part.cy}
                r={part.r / 2}
                fill={marker.color}
                stroke="#fff"
                strokeWidth={2}
                className="animate-pulse"
              />
              <text
                x={part.cx}
                y={part.cy + 4}
                textAnchor="middle"
                fontSize="10"
                fill="#1e293b"
                fontWeight="bold"
              >
                {marker.label}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="flex flex-wrap justify-center gap-2 mt-4">
        {BODY_PARTS.map(part => (
          <button
            key={part.id}
            onClick={() => onSelect(part.id)}
            className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors duration-200 ${selectedParts.includes(part.id)
              ? 'bg-blue-500 text-white border-blue-600'
              : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-blue-100 hover:text-blue-700'}`}
            aria-pressed={selectedParts.includes(part.id)}
          >
            {part.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BodyDiagram; 