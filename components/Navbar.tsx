
import React, { useState, useEffect } from 'react';
import { NAV_ITEMS, SCHOOL_LOGO } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-xl shadow-lg border-b border-blue-100 py-2' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-400 rounded-full blur-md opacity-0 group-hover:opacity-40 transition-opacity"></div>
              <img src={SCHOOL_LOGO} alt="Logo" className="h-10 w-auto relative z-10 transition-transform group-hover:scale-110" />
            </div>
            <div className="flex flex-col">
              <span className={`font-black text-lg leading-none transition-colors ${scrolled ? 'text-blue-900' : 'text-blue-900 md:text-white'}`}>
                SMK PANCASILA
              </span>
              <span className={`text-[9px] font-bold tracking-[0.2em] uppercase transition-colors ${scrolled ? 'text-blue-500' : 'text-blue-400'}`}>
                Seputih Mataram
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`px-4 py-2 rounded-xl text-sm font-bold tracking-tight transition-all duration-300 relative group ${
                  scrolled ? 'text-slate-600 hover:text-blue-600' : 'text-slate-600 md:text-white/80 md:hover:text-white'
                }`}
              >
                {item.label}
                <span className="absolute bottom-1.5 left-4 right-4 h-0.5 bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#daftar"
              className="bg-blue-600 text-white px-7 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-95 transform"
            >
              Pendaftaran
            </a>
          </div>

          {/* Cool Animated Burger Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`relative z-50 w-10 h-10 flex flex-col items-center justify-center rounded-xl transition-all ${
                isOpen ? 'bg-blue-50' : 'hover:bg-slate-100'
              }`}
              aria-label="Toggle Menu"
            >
              <div className="w-5 flex flex-col gap-1.5">
                <span 
                  className={`block h-0.5 w-full bg-blue-900 rounded-full transition-all duration-300 origin-center ${
                    isOpen ? 'rotate-45 translate-y-2' : ''
                  }`}
                ></span>
                <span 
                  className={`block h-0.5 w-full bg-blue-900 rounded-full transition-all duration-300 ${
                    isOpen ? 'opacity-0 scale-x-0' : 'scale-x-75'
                  }`}
                ></span>
                <span 
                  className={`block h-0.5 w-full bg-blue-900 rounded-full transition-all duration-300 origin-center ${
                    isOpen ? '-rotate-45 -translate-y-2' : ''
                  }`}
                ></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Modern Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-white transition-all duration-500 ease-in-out md:hidden ${
          isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-cyan-50/50 -z-10"></div>
        <div className="flex flex-col h-full pt-24 px-8 pb-12">
          <div className="space-y-2 mb-12">
            <p className="text-[10px] font-black text-blue-500 tracking-[0.3em] uppercase mb-4">Navigasi Utama</p>
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                style={{ transitionDelay: `${idx * 50}ms` }}
                className={`block text-3xl font-black text-slate-900 hover:text-blue-600 transition-all ${
                  isOpen ? 'translate-x-0' : '-translate-x-8'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="mt-auto space-y-6">
            <a
              href="#daftar"
              onClick={() => setIsOpen(false)}
              className="block w-full bg-blue-600 text-white text-center py-5 rounded-[2rem] font-black text-lg shadow-2xl shadow-blue-600/30 active:scale-95 transition-transform"
            >
              DAFTAR SEKARANG
            </a>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-1">Hubungi</p>
                <p className="text-[10px] font-bold text-slate-900">085709808532</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status</p>
                <p className="text-[10px] font-bold text-blue-600">Buka</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
