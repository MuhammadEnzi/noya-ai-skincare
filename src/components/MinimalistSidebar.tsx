"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function MinimalistSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { 
      name: 'Home', 
      href: '/', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    { 
      name: 'AI Chat', 
      href: '/chat', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      )
    },
    { 
      name: 'Quiz', 
      href: '/quiz', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      )
    },
    { 
      name: 'Profile', 
      href: '/profile', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      )
    },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 left-6 z-50 md:hidden p-3 backdrop-blur-xl bg-gradient-to-br from-pink-950/40 to-purple-950/40 border border-pink-300/20 rounded-2xl transition-all duration-300 hover:scale-105"
      >
        <svg className="w-6 h-6 text-pink-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Minimalist Sidebar */}
      <div className={`
        fixed left-0 top-0 h-full w-20 z-50 
        backdrop-blur-3xl bg-gradient-to-b from-slate-900/95 via-purple-950/90 to-pink-950/95
        transition-all duration-500 ease-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        shadow-2xl shadow-pink-500/5
      `}>
        
        {/* Subtle gradient border replacement */}
        <div className="absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-pink-300/8 via-purple-300/10 to-transparent"></div>
        
        {/* Elegant Logo */}
        <div className="flex justify-center py-8">
          <Link href="/" className="group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-400 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-pink-500/30 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                <span className="text-xl font-light text-white">✨</span>
              </div>
              {/* Subtle glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="flex flex-col space-y-2 px-3 mt-8">
          {navItems.map((item, index) => {
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`
                  group relative flex items-center justify-center p-4 rounded-2xl
                  transition-all duration-300 hover:scale-105 hover:-translate-y-1
                  ${isActive 
                    ? 'bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-300/30 shadow-lg' 
                    : 'hover:bg-gradient-to-r hover:from-pink-950/30 hover:to-purple-950/30 border border-transparent hover:border-pink-300/20'
                  }
                `}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`
                  transition-colors duration-300
                  ${isActive 
                    ? 'text-pink-200' 
                    : 'text-gray-400 group-hover:text-pink-300'
                  }
                `}>
                  {item.icon}
                </div>

                {/* Active indicator */}
                {isActive && (
                  <div className="absolute -right-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-pink-400 to-purple-400 rounded-l-full"></div>
                )}

                {/* Tooltip */}
                <div className="absolute left-full ml-4 px-3 py-2 bg-gradient-to-r from-pink-950/90 to-purple-950/90 backdrop-blur-xl border border-pink-300/20 rounded-xl text-sm font-medium text-pink-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-50">
                  {item.name}
                  <div className="absolute left-0 top-1/2 transform -translate-x-1 -translate-y-1/2 w-2 h-2 bg-pink-950 rotate-45 border-l border-b border-pink-300/20"></div>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Accent */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-8 h-0.5 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full opacity-50"></div>
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({length: 3}).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full opacity-30 animate-pulse"
              style={{
                top: `${30 + i * 25}%`,
                left: `${20 + i * 15}%`,
                animationDelay: `${i * 1.5}s`
              }}
            />
          ))}
        </div>
      </div>
    </>
  );
}