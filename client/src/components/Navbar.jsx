import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Play } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#070b14]/75 backdrop-blur-2xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary-dark rounded-lg flex items-center justify-center">
              <Play className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-white tracking-tight">VideoFlow</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className={`text-sm font-medium transition-colors ${isActive('/') ? 'text-indigo-400' : 'text-slate-400 hover:text-white'}`}>Home</Link>
            <Link to="/videos" className={`text-sm font-medium transition-colors ${isActive('/videos') ? 'text-indigo-400' : 'text-slate-400 hover:text-white'}`}>Videos</Link>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-slate-300 hover:text-indigo-400 transition-colors">
              <Menu className="w-5 h-5" />
            </button>
          </div>
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-white/10 bg-[#070b14]/95 backdrop-blur-2xl px-4 py-4 flex gap-3">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="btn-secondary flex-1 py-2">Home</Link>
              <Link to="/videos" onClick={() => setMobileMenuOpen(false)} className="btn-secondary flex-1 py-2">Videos</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;