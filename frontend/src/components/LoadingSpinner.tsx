import React from 'react';

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center space-y-6 py-12">
    <div className="relative">
      <div className="animate-spin h-16 w-16 border-4 border-blue-200 border-t-blue-600 rounded-full pulse-glow"></div>
      <div className="absolute inset-0 animate-ping h-16 w-16 border-2 border-blue-400 rounded-full opacity-20"></div>
      <div className="absolute inset-0 animate-pulse h-16 w-16 border-2 border-purple-400 rounded-full opacity-10"></div>
    </div>
    <div className="text-center space-y-2">
      <p className="text-slate-600 font-semibold text-lg gradient-text">Analyzing your symptoms<span className="loading-dots"></span></p>
      <div className="flex space-x-1 justify-center">
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
        <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      </div>
    </div>
  </div>
);

export default LoadingSpinner;