
import React, { useState } from 'react';
import { NavLink } from '../types';

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'GenAI', href: '#genai' },
  { label: 'IA Act', href: '#ia-act' },
  { label: 'Contact', href: '#contact' },
];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-accent-neon/20 bg-background-dark-deep/95 backdrop-blur-md">
      <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-4 group transition-all active:scale-95">
          <div className="w-10 h-10 flex items-center justify-center relative">
            <svg className="w-9 h-9 text-accent-neon relative z-10 transition-transform group-hover:rotate-12" fill="none" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 5L36 32H4L20 5Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" className="opacity-40"></path>
              <path d="M20 10L32 30H8L20 10Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="tech-noir-glow-text"></path>
              <circle cx="20" cy="22" fill="currentColor" r="3">
                <animate attributeName="opacity" dur="2s" repeatCount="indefinite" values="1;0.4;1"></animate>
              </circle>
            </svg>
            <div className="absolute inset-0 bg-accent-neon/20 blur-lg rounded-full animate-pulse-slow"></div>
          </div>
          
          {/* Design Premium do Nome ia4all.eu */}
          <div className="flex items-center select-none">
            <div className="flex flex-col leading-none">
              <div className="flex items-baseline">
                <span className="text-2xl font-black text-accent-neon tech-noir-glow-text tracking-tighter">IA</span>
                <span className="text-xl font-extralight text-text-light tracking-[0.2em] ml-1 group-hover:translate-x-1 transition-transform duration-500">4ALL</span>
              </div>
              <div className="h-[1px] w-full bg-gradient-to-r from-accent-neon/60 to-transparent mt-0.5"></div>
            </div>
            <span className="ml-2 px-1.5 py-0.5 rounded border border-accent-neon/30 bg-accent-neon/5 text-[9px] font-black text-accent-neon/60 uppercase tracking-widest group-hover:bg-accent-neon/20 group-hover:text-accent-neon transition-all">
              EU
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              className="relative text-[10px] font-black uppercase tracking-[0.25em] text-text-subtle hover:text-accent-neon transition-all py-2 group/link"
              href={link.href}
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent-neon transition-all duration-500 group-hover/link:w-full shadow-[0_0_12px_rgba(0,240,255,1)]"></span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a 
            href="#contact"
            className="hidden sm:flex bg-accent-neon hover:bg-white text-background-dark-deep text-[10px] font-black uppercase tracking-[0.2em] py-2.5 px-6 rounded-md transition-all hover:scale-105 active:scale-95 shadow-lg shadow-accent-neon/30 border border-accent-neon"
          >
            Get a Quote
          </a>
          <button 
            className="lg:hidden p-2 text-text-light hover:text-accent-neon transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="material-symbols-outlined text-3xl">{isMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-background-dark-deep border-b border-accent-neon/20 px-6 py-8 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              className="text-sm font-black uppercase tracking-[0.3em] text-text-light border-b border-accent-neon/10 pb-4 hover:text-accent-neon transition-colors"
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a 
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
            className="bg-accent-neon text-center text-background-dark-deep font-black uppercase tracking-widest py-4 rounded-md shadow-lg shadow-accent-neon/20"
          >
            Get a Quote
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
