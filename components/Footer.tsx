
import React from 'react';
import { SCHOOL_NAME, ADDRESS, PHONE, EMAIL, INSTAGRAM, TIKTOK, NPSN, SCHOOL_LOGO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={SCHOOL_LOGO} alt="Logo" className="h-10 w-auto brightness-110" />
              <h3 className="text-white font-bold text-lg">{SCHOOL_NAME}</h3>
            </div>
            <p className="text-sm leading-relaxed">
              Mencetak generasi unggul, terampil, dan berkarakter Pancasila melalui pendidikan vokasi yang berkualitas.
            </p>
            <div className="text-sm opacity-70">
              NPSN: {NPSN}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Hubungi Kami</h4>
            <div className="space-y-2 text-sm">
              <p className="flex items-start gap-2">
                <span className="text-blue-500 font-bold">📍</span>
                {ADDRESS}
              </p>
              <p className="flex items-center gap-2">
                <span className="text-blue-500 font-bold">📞</span>
                {PHONE}
              </p>
              <p className="flex items-center gap-2">
                <span className="text-blue-500 font-bold">✉️</span>
                {EMAIL}
              </p>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Ikuti Kami</h4>
            <div className="flex gap-4">
              <a 
                href={INSTAGRAM} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors group"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5 fill-current text-slate-300 group-hover:text-white" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a 
                href={TIKTOK} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors group"
                aria-label="TikTok"
              >
                <svg className="w-5 h-5 fill-current text-slate-300 group-hover:text-white" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31 0 2.591.214 3.75.606V5.32c-1.027-.301-2.13-.463-3.258-.463-.09 0-.18.002-.27.004V15.11c0 2.32-1.878 4.195-4.195 4.195-2.317 0-4.194-1.875-4.194-4.195 0-2.32 1.877-4.195 4.194-4.195.21 0 .416.015.617.043V5.584C4.324 5.582 0 10.026 0 15.11 0 20.02 3.982 24 8.892 24 13.802 24 17.784 20.02 17.784 15.11V5.5c1.474 1.156 3.297 1.847 5.286 1.847V2.1c-1.033 0-2.022-.244-2.896-.679-.83-.414-1.543-.986-2.106-1.666L12.525.02z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs opacity-50">
          &copy; 2025 {SCHOOL_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
