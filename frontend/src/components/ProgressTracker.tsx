import React from 'react';

export interface ProgressStep {
  label: string;
  completed: boolean;
}

interface ProgressTrackerProps {
  steps: ProgressStep[];
  currentStep: number;
  onStepClick?: (stepIdx: number) => void;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ steps, currentStep, onStepClick }) => {
  return (
    <div className="w-full flex flex-col items-center mb-8">
      <div className="flex w-full max-w-2xl justify-between items-center relative">
        {/* Progress Bar */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 z-0 rounded-full" style={{ transform: 'translateY(-50%)' }} />
        <div
          className="absolute top-1/2 left-0 h-1 bg-blue-500 z-10 rounded-full transition-all duration-300"
          style={{
            width: `${(currentStep / (steps.length - 1)) * 100}%`,
            transform: 'translateY(-50%)',
          }}
        />
        {/* Steps */}
        {steps.map((step, idx) => (
          <button
            key={idx}
            className={`relative z-20 flex flex-col items-center focus:outline-none group`}
            onClick={() => onStepClick && onStepClick(idx)}
            aria-current={currentStep === idx ? 'step' : undefined}
            aria-label={step.label}
            tabIndex={0}
          >
            <div
              className={`w-8 h-8 flex items-center justify-center rounded-full border-2 transition-all duration-200
                ${idx < currentStep ? 'bg-blue-500 border-blue-500 text-white' :
                  idx === currentStep ? 'bg-white border-blue-500 text-blue-700 ring-2 ring-blue-300' :
                  'bg-white border-gray-300 text-gray-400'}
              `}
            >
              {step.completed || idx < currentStep ? (
                <span className="font-bold">✓</span>
              ) : (
                <span className="font-bold">{idx + 1}</span>
              )}
            </div>
            <span className={`mt-2 text-xs font-medium ${currentStep === idx ? 'text-blue-700' : 'text-gray-500'} group-focus:text-blue-700`}>{step.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProgressTracker; 