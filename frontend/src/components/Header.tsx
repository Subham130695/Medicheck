import React from 'react';
import { Stethoscope } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="relative py-12 text-center text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Logo Section */}
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-2xl shadow-2xl">
            <Stethoscope className="w-12 h-12 text-white" />
          </div>
        </div>
        
        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">
          MediCheck
        </h1>
        
        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-blue-100 font-light mb-2">
          AI-Powered Medical Analysis Platform
        </p>
        
        {/* Description */}
        <p className="text-base text-blue-200 max-w-2xl mx-auto leading-relaxed">
          Advanced symptom analysis powered by cutting-edge artificial intelligence
        </p>
      </div>
    </header>
  );
};

export default Header;