import React from 'react';
import { AlertTriangle, X, CheckCircle } from 'lucide-react';

interface DisclaimerModalProps {
  isOpen: boolean;
  onAccept: () => void;
  onDecline: () => void;
}

const DisclaimerModal: React.FC<DisclaimerModalProps> = ({ isOpen, onAccept, onDecline }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-8 h-8 text-amber-600" />
            <h2 className="text-2xl font-bold text-gray-800">Important Medical Disclaimer</h2>
          </div>
          <button
            onClick={onDecline}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h3 className="font-semibold text-red-800 mb-2">⚠️ Medical Emergency Warning</h3>
            <p className="text-red-700 text-sm">
              If you are experiencing a medical emergency, call 911 immediately. 
              Do not rely on this application for emergency medical situations.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">About This Application</h3>
            
            <div className="space-y-3 text-gray-700">
              <p>
                <strong>MediCheck</strong> is an AI-powered symptom analysis tool designed to provide 
                preliminary health information based on the symptoms you describe.
              </p>
              
              <p>
                <strong>Purpose:</strong> This application is intended for educational and informational 
                purposes only. It helps users understand potential health conditions and provides 
                general recommendations.
              </p>
              
              <p>
                <strong>Limitations:</strong> The analysis is based on pattern recognition and may not 
                be accurate for all individuals or situations. It cannot replace professional medical 
                diagnosis or treatment.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">What This Application Does NOT Do</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start space-x-2">
                <X className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span>Provide definitive medical diagnoses</span>
              </li>
              <li className="flex items-start space-x-2">
                <X className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span>Replace professional medical advice</span>
              </li>
              <li className="flex items-start space-x-2">
                <X className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span>Handle medical emergencies</span>
              </li>
              <li className="flex items-start space-x-2">
                <X className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span>Prescribe medications or treatments</span>
              </li>
              <li className="flex items-start space-x-2">
                <X className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span>Store or transmit personal health information</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">When to Seek Professional Medical Care</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Severe or persistent symptoms</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Emergency symptoms (chest pain, difficulty breathing, etc.)</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Symptoms that worsen over time</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Concerns about your health</span>
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-800 mb-2">Privacy & Data</h3>
            <p className="text-blue-700 text-sm">
              Your symptom descriptions are processed locally and are not stored or transmitted. 
              No personal health information is collected or shared.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onDecline}
            className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            I Decline
          </button>
          <button
            onClick={onAccept}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            I Understand & Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default DisclaimerModal;