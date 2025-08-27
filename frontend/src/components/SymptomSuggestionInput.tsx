import React, { useState, useRef, useEffect } from 'react';

// Example medical terms and combos (should be loaded from backend or static file in real app)
const MEDICAL_TERMS = [
  'fever', 'cough', 'headache', 'fatigue', 'nausea', 'vomiting', 'diarrhea', 'chest pain', 'shortness of breath', 'sore throat', 'runny nose', 'congestion', 'dizziness', 'rash', 'pain', 'swelling', 'infection', 'allergy', 'asthma', 'hypertension', 'diabetes', 'migraine', 'stroke', 'heart attack', 'appendicitis', 'pneumonia', 'covid-19', 'flu', 'cold', 'anxiety', 'dehydration', 'urinary tract infection'
];
const COMMON_COMBOS = [
  'fever, cough, sore throat',
  'headache, nausea, sensitivity to light',
  'chest pain, shortness of breath',
  'abdominal pain, vomiting, diarrhea',
  'fatigue, weight loss, increased thirst',
];

interface SymptomSuggestionInputProps {
  value: string;
  onChange: (val: string) => void;
  onSelectSuggestion?: (suggestion: string) => void;
  placeholder?: string;
}

const SymptomSuggestionInput: React.FC<SymptomSuggestionInputProps> = ({ value, onChange, onSelectSuggestion, placeholder }) => {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [comboSuggestions, setComboSuggestions] = useState<string[]>([]);
  const [highlightedIdx, setHighlightedIdx] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!value) {
      setSuggestions([]);
      setComboSuggestions(COMMON_COMBOS);
      setHighlightedIdx(-1);
      return;
    }
    const lower = value.toLowerCase();
    setSuggestions(
      MEDICAL_TERMS.filter(term => term.startsWith(lower) && term !== lower).slice(0, 6)
    );
    setComboSuggestions(
      COMMON_COMBOS.filter(combo => combo.includes(lower)).slice(0, 3)
    );
    setHighlightedIdx(-1);
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (suggestions.length === 0 && comboSuggestions.length === 0) return;
    if (e.key === 'ArrowDown') {
      setHighlightedIdx(idx => Math.min(idx + 1, suggestions.length + comboSuggestions.length - 1));
      e.preventDefault();
    } else if (e.key === 'ArrowUp') {
      setHighlightedIdx(idx => Math.max(idx - 1, 0));
      e.preventDefault();
    } else if (e.key === 'Enter') {
      if (highlightedIdx >= 0) {
        const all = [...suggestions, ...comboSuggestions];
        if (all[highlightedIdx]) {
          onSelectSuggestion?.(all[highlightedIdx]);
        }
      }
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    onSelectSuggestion?.(suggestion);
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full max-w-xl">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder || 'Describe your symptoms...'}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-base"
        aria-autocomplete="list"
        aria-controls="symptom-suggestion-list"
        aria-activedescendant={highlightedIdx >= 0 ? `suggestion-${highlightedIdx}` : undefined}
        aria-label="Symptom input with suggestions"
      />
      {(suggestions.length > 0 || comboSuggestions.length > 0) && (
        <ul
          id="symptom-suggestion-list"
          className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 max-h-60 overflow-y-auto"
          role="listbox"
        >
          {suggestions.map((s, idx) => (
            <li
              key={s}
              id={`suggestion-${idx}`}
              role="option"
              aria-selected={highlightedIdx === idx}
              className={`px-4 py-2 cursor-pointer hover:bg-blue-100 ${highlightedIdx === idx ? 'bg-blue-100 text-blue-800' : ''}`}
              onMouseDown={() => handleSuggestionClick(s)}
            >
              <span className="font-medium text-blue-700">{s}</span>
            </li>
          ))}
          {comboSuggestions.map((combo, idx) => (
            <li
              key={combo}
              id={`suggestion-${suggestions.length + idx}`}
              role="option"
              aria-selected={highlightedIdx === suggestions.length + idx}
              className={`px-4 py-2 cursor-pointer hover:bg-blue-50 ${highlightedIdx === suggestions.length + idx ? 'bg-blue-50 text-blue-800' : ''}`}
              onMouseDown={() => handleSuggestionClick(combo)}
            >
              <span className="text-gray-700">{combo}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SymptomSuggestionInput; 