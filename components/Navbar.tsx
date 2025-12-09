import React, { useState, useEffect } from 'react';
import { Menu, X, Skull, Flame, Star, PlayCircle } from 'lucide-react';
import { NavProps } from '../types';

const navItems = [
  { label: 'THE BOSS', href: '#home' },
  { label: 'RED FLAGS', href: '#redflags' },
  { label: 'THE ROT', href: '#projects' },
  { label: 'WASTE TIME', href: '#contact' },
];

export const Navbar: React.FC<NavProps> = ({ onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mewingStreak, setMewingStreak] = useState(69);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Determine active section
      if (currentPage === 'main') {
        const sections = navItems.filter(i => i.href.startsWith('#') && i.href !== '#redflags').map(item => item.href.substring(1));
        const current = sections.find(section => {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            return rect.top >= 0 && rect.top <= 300;
          }
          return false;
        });
        
        if (current) setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  // Increment mewing streak randomly
  useEffect(() => {
    const interval = setInterval(() => {
        if(Math.random() > 0.8) setMewingStreak(p => p + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (href === '#redflags') {
        onNavigate('redflags');
    } else {
        onNavigate('main');
        // Slight delay to allow view to switch back to main
        setTimeout(() => {
            const element = document.querySelector(href);
            if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/5 
      ${scrolled || currentPage !== 'main' ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Logo */}
        <button onClick={() => handleNavClick('#home')} className="flex items-center gap-2 group cursor-pointer bg-transparent border-none">
          <div className="relative">
            <div className="absolute inset-0 bg-red-500 blur-sm opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <Skull className="w-8 h-8 text-red-400 relative z-10" />
          </div>
          <span className="text-2xl font-bold tracking-widest text-white group-hover:text-red-400 transition-colors">
            SALMAN
          </span>
        </button>

        {/* Mewing Streak Counter */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
            <Flame className="w-4 h-4 text-orange-500 animate-pulse" />
            <span className="text-xs font-bold text-orange-400">MEWING STREAK: {mewingStreak} DAYS</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isRedFlags = item.href === '#redflags';
            const isActive = activeSection === item.href.substring(1) && currentPage === 'main';
            
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`text-sm font-bold tracking-widest transition-colors relative group 
                    ${isRedFlags ? 'text-red-600 hover:text-red-500' : 
                      isActive ? 'text-red-400' : 'text-slate-300 hover:text-red-400'}`}
              >
                {item.label}
                {!isRedFlags && (
                    <span className={`absolute -bottom-1 left-0 h-[2px] bg-red-400 transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                )}
              </a>
            );
          })}
          
          <button
            onClick={() => onNavigate('idols')}
            className={`text-sm font-bold tracking-widest transition-colors relative group flex items-center gap-1 ${currentPage === 'idols' ? 'text-yellow-400' : 'text-slate-300 hover:text-yellow-400'}`}
          >
            <Star className="w-4 h-4" />
            IDOLS
          </button>

          <button
            onClick={() => onNavigate('content')}
            className={`text-sm font-bold tracking-widest transition-colors relative group flex items-center gap-1 text-purple-400 hover:text-purple-300`}
          >
            <PlayCircle className="w-4 h-4" />
            CONTENT
          </button>

          <a 
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="px-6 py-2 border border-red-500/50 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-all clip-path-polygon font-bold tracking-wider"
            style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)' }}
          >
            DON'T HIRE
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-4">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-lg font-bold tracking-wider ${item.href === '#redflags' ? 'text-red-500' : 'text-white hover:text-red-400'}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
           <button
            onClick={() => {
                setIsOpen(false);
                onNavigate('idols');
            }}
            className="text-lg font-bold text-yellow-400 hover:text-yellow-300 tracking-wider text-left flex items-center gap-2"
          >
            <Star className="w-5 h-5" />
            IDOLS
          </button>
          <button
            onClick={() => {
                setIsOpen(false);
                onNavigate('content');
            }}
            className="text-lg font-bold text-purple-400 hover:text-purple-300 tracking-wider text-left flex items-center gap-2"
          >
            <PlayCircle className="w-5 h-5" />
            CONTENT
          </button>
        </div>
      )}
    </nav>
  );
};