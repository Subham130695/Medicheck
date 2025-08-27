import React, { useState } from 'react';
import './App.css';

// Import your About component
import About from './components/About'; // Adjust path as needed

const About = React.lazy(() => import('./components/About')); // Lazy load if needed

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const HomePage = () => (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-lg w-full text-center border border-blue-100">
        <h1 className="text-4xl font-bold text-blue-700 mb-4">MediCheck</h1>
        <p className="text-lg text-blue-900 mb-6">
          Welcome to <span className="font-semibold">MediCheck</span> — your modern, AI-powered symptom checker and medical assistant. Easily check symptoms, get guidance, and connect with healthcare resources in a clean, secure, and user-friendly environment.
        </p>
        <p className="text-md text-blue-600 mb-6">Start your health journey with confidence.</p>
        
        {/* Navigation Buttons */}
        <div className="space-x-4">
          <button 
            onClick={() => setCurrentPage('about')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-300"
          >
            Learn More
          </button>
          <button 
            onClick={() => setCurrentPage('home')}
            className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition-colors duration-300"
          >
            Home
          </button>
        </div>
      </div>
    </div>
  );

  const Navigation = () => (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="text-2xl">🩺</div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              MediCheck
            </span>
          </div>
          
          <div className="flex space-x-6">
            <button 
              onClick={() => setCurrentPage('home')}
              className={`px-4 py-2 rounded-lg transition-colors duration-300 ${
                currentPage === 'home' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentPage('about')}
              className={`px-4 py-2 rounded-lg transition-colors duration-300 ${
                currentPage === 'about' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              About
            </button>
            <button 
              onClick={() => setCurrentPage('contact')}
              className={`px-4 py-2 rounded-lg transition-colors duration-300 ${
                currentPage === 'contact' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              Contact
            </button>
            <button 
              onClick={() => setCurrentPage('advanced')}
              className={`px-4 py-2 rounded-lg transition-colors duration-300 ${
                currentPage === 'advanced' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              Advanced
            </button>
          </div>
        </div>
      </div>
    </nav>
  );

  const ContactPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-md w-full mx-4 border border-white/20">
        <h2 className="text-3xl font-bold text-white mb-4 text-center">Contact Us</h2>
        <p className="text-gray-300 text-center">Contact page coming soon...</p>
      </div>
    </div>
  );

  const AdvancedPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-md w-full mx-4 border border-white/20">
        <h2 className="text-3xl font-bold text-white mb-4 text-center">Advanced Features</h2>
        <p className="text-gray-300 text-center">Advanced features coming soon...</p>
      </div>
    </div>
  );

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage />;
      case 'about':
        return (
          <React.Suspense fallback={
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center">
              <div className="text-white">Loading...</div>
            </div>
          }>
            <About />
          </React.Suspense>
        );
      case 'contact':
        return <ContactPage />;
      case 'advanced':
        return <AdvancedPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="w-full">
      {currentPage !== 'home' && <Navigation />}
      <div className={currentPage !== 'home' ? 'pt-16' : ''}>
        {renderPage()}
      </div>
    </div>
  );
}

export default App;