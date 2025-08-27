import React from 'react';
import { Trash2, Edit2 } from 'lucide-react';

const severityLabels = [
  '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'
];
const durationOptions = ['hours', 'days', 'weeks', 'months'];
const associatedFactorsList = [
  'After eating', 'On exertion', 'At rest', 'Worse at night', 'Improves with rest',
  'Worse with movement', 'After exercise', 'With fever', 'With cough', 'With nausea',
  'With vomiting', 'With diarrhea', 'With rash', 'With swelling'
];

export interface SymptomCardProps {
  term: string;
  severity: number;
  duration: string;
  associatedFactors: string[];
  onSeverityChange: (val: number) => void;
  onDurationChange: (val: string) => void;
  onFactorsChange: (factors: string[]) => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

const SymptomCard: React.FC<SymptomCardProps> = ({
  term,
  severity,
  duration,
  associatedFactors,
  onSeverityChange,
  onDurationChange,
  onFactorsChange,
  onEdit,
  onDelete,
}) => {
  const handleFactorToggle = (factor: string) => {
    if (associatedFactors.includes(factor)) {
      onFactorsChange(associatedFactors.filter(f => f !== factor));
    } else {
      onFactorsChange([...associatedFactors, factor]);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm flex flex-col gap-3 min-w-[220px]">
      <div className="flex items-center justify-between mb-2">
        <span className="font-semibold text-blue-800 text-lg">{term}</span>
        <div className="flex gap-2">
          {onEdit && (
            <button className="text-blue-500 hover:text-blue-700" onClick={onEdit} title="Edit">
              <Edit2 className="w-4 h-4" />
            </button>
          )}
          {onDelete && (
            <button className="text-red-500 hover:text-red-700" onClick={onDelete} title="Delete">
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
      <div className="mb-2">
        <label className="block text-xs text-gray-500 mb-1">Severity</label>
        <input
          type="range"
          min={1}
          max={10}
          value={severity}
          onChange={e => onSeverityChange(Number(e.target.value))}
          className="w-full accent-blue-500"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          {severityLabels.map(label => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <div className="text-sm text-blue-700 font-medium mt-1">{severity}/10</div>
      </div>
      <div className="mb-2">
        <label className="block text-xs text-gray-500 mb-1">Duration</label>
        <select
          className="w-full border rounded px-2 py-1 text-sm"
          value={duration}
          onChange={e => onDurationChange(e.target.value)}
        >
          <option value="">Select duration</option>
          {durationOptions.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-xs text-gray-500 mb-1">Associated Factors</label>
        <div className="flex flex-wrap gap-2">
          {associatedFactorsList.map(factor => (
            <label key={factor} className="flex items-center gap-1 text-xs bg-gray-100 px-2 py-1 rounded cursor-pointer">
              <input
                type="checkbox"
                checked={associatedFactors.includes(factor)}
                onChange={() => handleFactorToggle(factor)}
                className="accent-blue-500"
              />
              {factor}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SymptomCard; 