import React, { useState, useRef, useEffect } from 'react';
import { Search, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import type { AnalyzeSymptomsRequest } from '../services/api';

interface SymptomInputProps {
  onSubmit: (request: AnalyzeSymptomsRequest) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const SymptomInput: React.FC<SymptomInputProps> = ({ onSubmit, isLoading, error }) => {
  const [symptoms, setSymptoms] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | 'other' | ''>('');
  const [medicalHistory, setMedicalHistory] = useState('');
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-focus on symptom input
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  // Form validation
  const validateForm = (): boolean => {
    const errors: string[] = [];

    if (!symptoms.trim()) {
      errors.push('Please describe your symptoms');
    } else if (symptoms.trim().length < 10) {
      errors.push('Please provide more detailed symptom description (at least 10 characters)');
    }

    if (age && (isNaN(Number(age)) || Number(age) < 0 || Number(age) > 150)) {
      errors.push('Please enter a valid age (0-150)');
    }

    setValidationErrors(errors);
    return errors.length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const request: AnalyzeSymptomsRequest = {
      symptoms: symptoms.trim(),
      age: age ? Number(age) : undefined,
      gender: gender || undefined,
      medicalHistory: medicalHistory.trim() ? medicalHistory.split(',').map(h => h.trim()) : undefined,
    };

    await onSubmit(request);
  };

  const handleReset = () => {
    setSymptoms('');
    setAge('');
    setGender('');
    setMedicalHistory('');
    setValidationErrors([]);
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const getCharacterCount = () => {
    return symptoms.length;
  };

  const getCharacterCountColor = () => {
    const count = getCharacterCount();
    if (count < 10) return 'text-red-500';
    if (count < 50) return 'text-yellow-500';
    return 'text-green-500';
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-lg border border-gray-200 shadow-lg p-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Symptom Analysis
          </h2>
          <p className="text-gray-600">
            Describe your symptoms in detail to receive a preliminary analysis
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Symptoms Input */}
          <div>
            <label htmlFor="symptoms" className="block text-sm font-medium text-gray-700 mb-2">
              Describe Your Symptoms *
            </label>
            <div className="relative">
              <textarea
                ref={textareaRef}
                id="symptoms"
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Describe your symptoms in detail (e.g., fever, headache, fatigue, chest pain, etc.)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none transition-all duration-200"
                rows={4}
                disabled={isLoading}
                maxLength={1000}
              />
              <div className="absolute bottom-2 right-2">
                <span className={`text-xs ${getCharacterCountColor()}`}>
                  {getCharacterCount()}/1000
                </span>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Be as specific as possible. Include duration, severity, and any other relevant details.
            </p>
          </div>

          {/* Additional Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Age */}
            <div>
              <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
                Age (optional)
              </label>
              <input
                type="number"
                id="age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Enter your age"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                min="0"
                max="150"
                disabled={isLoading}
              />
            </div>

            {/* Gender */}
            <div>
              <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-2">
                Gender (optional)
              </label>
              <select
                id="gender"
                value={gender}
                onChange={(e) => setGender(e.target.value as 'male' | 'female' | 'other' | '')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                disabled={isLoading}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* Medical History */}
          <div>
            <label htmlFor="medicalHistory" className="block text-sm font-medium text-gray-700 mb-2">
              Medical History (optional)
            </label>
            <input
              type="text"
              id="medicalHistory"
              value={medicalHistory}
              onChange={(e) => setMedicalHistory(e.target.value)}
              placeholder="e.g., diabetes, hypertension, asthma (separate with commas)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              disabled={isLoading}
            />
            <p className="text-xs text-gray-500 mt-1">
              List any existing medical conditions that might be relevant
            </p>
          </div>

          {/* Validation Errors */}
          {validationErrors.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start space-x-2">
                <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-red-800 mb-1">Please fix the following errors:</h4>
                  <ul className="text-red-700 text-sm space-y-1">
                    {validationErrors.map((error, index) => (
                      <li key={index}>• {error}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* API Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start space-x-2">
                <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-red-800 mb-1">Analysis Error</h4>
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <button
              type="button"
              onClick={handleReset}
              disabled={isLoading}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Clear Form
            </button>
            <button
              type="submit"
              disabled={isLoading || !symptoms.trim()}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none flex items-center space-x-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  <span>Analyze Symptoms</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Tips */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-800 mb-2">💡 Tips for Better Analysis</h4>
          <ul className="text-blue-700 text-sm space-y-1">
            <li>• Be specific about symptom duration and severity</li>
            <li>• Include all relevant symptoms, even if they seem minor</li>
            <li>• Mention any recent injuries, travel, or exposure to illness</li>
            <li>• Note any medications you're currently taking</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SymptomInput;