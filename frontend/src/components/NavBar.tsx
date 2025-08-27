import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Zap, Sparkles, Shield } from 'lucide-react';

const navLinks = [
  { name: 'Features', path: '/advanced', icon: <Zap className="w-5 h-5 mr-1" /> },
  { name: 'About', path: '/about', icon: <Sparkles className="w-5 h-5 mr-1" /> },
  { name: 'Privacy', path: '/privacy', icon: <Shield className="w-5 h-5 mr-1" /> },
];

const NavBar: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="w-full px-8 py-3 bg-gradient-to-r from-[#101c3c] to-[#231a3a] flex items-center justify-between shadow-md">
      {/* Left: Logo and App Name */}
      <div className="flex items-center space-x-4">
        <div className="rounded-full bg-gradient-to-tr from-blue-500 to-orange-400 p-2 shadow-lg">
          {/* Glowing rocket emoji as logo placeholder */}
          <span className="text-2xl block" role="img" aria-label="logo">🚀</span>
        </div>
        <div className="leading-tight">
          <div className="text-white font-bold text-xl">MediCheck</div>
          <div className="text-blue-200 text-xs">AI Health Assistant</div>
        </div>
      </div>
      {/* Right: Navigation Links */}
      <div className="flex items-center space-x-8">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center font-medium transition-colors text-blue-100 hover:text-white ${isActive ? 'text-white' : ''}`}
            >
              {link.icon}
              {link.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default NavBar;