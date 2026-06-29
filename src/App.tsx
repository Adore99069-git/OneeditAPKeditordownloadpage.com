/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Home from './Home';
import AdminPanel from './AdminPanel';

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#/');

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPath(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e0e0e0] font-serif flex flex-col selection:bg-[#c5a059] selection:text-[#0a0a0a]">
      <header className="h-20 md:h-24 flex items-center justify-between px-6 md:px-16 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-4">
          <img src="/logo.jpg" alt="One Edit Logo" className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-[#c5a059]/30" referrerPolicy="no-referrer" />
          <div className="text-xl md:text-2xl tracking-[0.2em] font-light">
            ONE <span className="text-[#c5a059]">EDIT</span>
          </div>
        </div>
        <nav className="hidden md:flex font-sans text-[11px] uppercase tracking-[0.3em] gap-12 text-white/60">
          <a href="#/" className="hover:text-[#c5a059] transition-colors">Features</a>
          <a href="#/" className="hover:text-[#c5a059] transition-colors">Releases</a>
          <a href="#/admin" className="hover:text-[#c5a059] transition-colors">Admin</a>
        </nav>
      </header>
      
      {currentPath === '#/admin' ? <AdminPanel /> : <Home />}

      <footer className="h-20 shrink-0 flex items-center justify-between px-6 md:px-16 border-t border-white/10 font-sans text-[10px] uppercase tracking-widest text-white/30">
        <div>&copy; 2024 One Edit</div>
        <div className="hidden md:flex gap-8">
          <span>Android</span><span>&bull;</span><span>Utility</span><span>&bull;</span><span>Development</span>
        </div>
        <div>Terms / Privacy</div>
      </footer>
    </div>
  );
}

