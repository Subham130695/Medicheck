import React from 'react';
import { useAccessibility } from './AccessibilityProvider';

const AccessibilityControls: React.FC = () => {
  const { highContrast, setHighContrast, fontSize, setFontSize } = useAccessibility();

  return (
    <div className="flex items-center gap-4 p-2 bg-gray-50 border-b border-gray-200 text-sm">
      <button
        onClick={() => setHighContrast(!highContrast)}
        className={`px-3 py-1 rounded ${highContrast ? 'bg-black text-white' : 'bg-white text-black border border-gray-300'}`}
        aria-pressed={highContrast}
        aria-label="Toggle high contrast mode"
      >
        {highContrast ? 'High Contrast: On' : 'High Contrast: Off'}
      </button>
      <div className="flex items-center gap-2">
        <span>Font Size:</span>
        <button
          onClick={() => setFontSize(Math.max(12, fontSize - 2))}
          className="px-2 py-1 border rounded"
          aria-label="Decrease font size"
        >
          A-
        </button>
        <span className="font-bold">{fontSize}px</span>
        <button
          onClick={() => setFontSize(Math.min(32, fontSize + 2))}
          className="px-2 py-1 border rounded"
          aria-label="Increase font size"
        >
          A+
        </button>
      </div>
      <span className="ml-4 text-gray-400" aria-live="polite">Screen reader friendly</span>
    </div>
  );
};

export default AccessibilityControls; 