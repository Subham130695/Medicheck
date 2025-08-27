import React, { useState, useEffect } from 'react';
import type { ExtractedSymptom } from '../services/api';
import { CheckCircle, AlertCircle, Clock, Thermometer, Trash2, Edit2 } from 'lucide-react';

interface SymptomExtractorProps {
  input: string;
  extracted: ExtractedSymptom[];
  onSeverityChange?: (term: string, severity: string) => void;
  onDurationChange?: (term: string, duration: string) => void;
  onDelete?: (term: string) => void;
  onEdit?: (term: string) => void;
}

const severityLevels = ['mild', 'moderate', 'severe'];
const durationOptions = ['hours', 'days', 'weeks', 'months'];

const highlightTerms = (text: string, terms: string[]) => {
  let highlighted = text;
  terms.forEach(term => {
    if (term.length > 1) {
      const regex = new RegExp(`(${term})`, 'gi');
      highlighted = highlighted.replace(regex, '<mark class="bg-blue-200 text-blue-900 rounded px-1">$1</mark>');
    }
  });
  return highlighted;
};

const SymptomExtractor: React.FC<SymptomExtractorProps> = ({
  input,
  extracted,
  onSeverityChange,
  onDurationChange,
  onDelete,
  onEdit,
}) => {
  const [highlightedInput, setHighlightedInput] = useState(input);

  useEffect(() => {
    setHighlightedInput(highlightTerms(input, extracted.map(e => e.term)));
  }, [input, extracted]);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <CheckCircle className="w-5 h-5 text-blue-500" /> Real-time Symptom Extraction
      </h3>
      <div className="mb-4 p-3 bg-gray-50 rounded border border-gray-100 text-gray-700 text-base" style={{ minHeight: 60 }}>
        <span dangerouslySetInnerHTML={{ __html: highlightedInput }} />
      </div>
      <div className="flex flex-wrap gap-4">
        {extracted.length === 0 ? (
          <span className="text-gray-400">No symptoms recognized yet.</span>
        ) : (
          extracted.map((sym, idx) => (
            <div key={idx} className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 flex flex-col items-start min-w-[180px] relative">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-blue-900">{sym.term}</span>
                {sym.severity && (
                  <span className="text-xs px-2 py-0.5 rounded bg-red-100 text-red-700 ml-1">{sym.severity}</span>
                )}
                {sym.duration && (
                  <span className="text-xs px-2 py-0.5 rounded bg-yellow-100 text-yellow-700 ml-1">{sym.duration}</span>
                )}
                {sym.bodyPart && (
                  <span className="text-xs px-2 py-0.5 rounded bg-green-100 text-green-700 ml-1">{sym.bodyPart}</span>
                )}
                {sym.associatedFactors && sym.associatedFactors.length > 0 && (
                  <span className="text-xs px-2 py-0.5 rounded bg-purple-100 text-purple-700 ml-1">{sym.associatedFactors.join(', ')}</span>
                )}
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Thermometer className="w-4 h-4 text-red-400" />
                <select
                  className="text-xs border rounded px-2 py-1"
                  value={sym.severity || ''}
                  onChange={e => onSeverityChange && onSeverityChange(sym.term, e.target.value)}
                >
                  <option value="">Severity</option>
                  {severityLevels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
                <Clock className="w-4 h-4 text-yellow-400" />
                <select
                  className="text-xs border rounded px-2 py-1"
                  value={sym.duration || ''}
                  onChange={e => onDurationChange && onDurationChange(sym.term, e.target.value)}
                >
                  <option value="">Duration</option>
                  {durationOptions.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2 mt-1">
                {onEdit && (
                  <button className="text-blue-500 hover:text-blue-700" onClick={() => onEdit(sym.term)} title="Edit">
                    <Edit2 className="w-4 h-4" />
                  </button>
                )}
                {onDelete && (
                  <button className="text-red-500 hover:text-red-700" onClick={() => onDelete(sym.term)} title="Delete">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SymptomExtractor; 