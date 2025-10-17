"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function FuturisticNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/', icon: '🏠' },
    { name: 'Chat AI', href: '/chat', icon: '💬' },
    { name: 'Quiz', href: '/quiz', icon: '📋' },
    { name: 'Profile', href: '/profile', icon: '👤' },
  ];

  return (
    <>
      {/* Main Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'backdrop-blur-2xl bg-slate-900/60 border-b border-pink-300/10' 
          : 'backdrop-blur-xl bg-transparent'
      }`}>
        
        <div className="max-w-7xl mx-auto px-8 py-5">
          <div className="flex items-center justify-between">
            
            {/* Sophisticated Logo */}
            <Link href="/" className="group flex items-center space-x-4">
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-pink-500/25 transition-all duration-300 group-hover:scale-105">
                  <span className="text-2xl font-light">✨</span>
                </div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-2xl font-light bg-gradient-to-r from-pink-200 to-purple-200 bg-clip-text text-transparent tracking-wide">
                  Noya AI
                </h1>
                <p className="text-xs bg-gradient-to-r from-pink-300 to-purple-300 bg-clip-text text-transparent font-medium tracking-wider">Skincare Consultant</p>
              </div>
            </Link>

            {/* Elegant Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-3">
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group relative px-7 py-3 rounded-2xl backdrop-blur-md bg-gradient-to-r from-pink-950/20 to-purple-950/20 border border-pink-300/15 hover:border-pink-200/30 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-lg group-hover:animate-bounce">{item.icon}</span>
                    <span className="font-medium text-foreground-secondary group-hover:bg-gradient-purple-vibrant group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                      {item.name}
                    </span>
                  </div>
                  
                  {/* Elegant hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-royal rounded-2xl opacity-0 group-hover:opacity-15 transition-opacity duration-300"></div>
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Link
                href="/chat"
                className="group relative px-8 py-3 bg-gradient-royal text-white font-bold rounded-2xl shadow-purple-medium hover:shadow-purple-intense transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 overflow-hidden"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span>🚀</span>
                  <span>Start Chat</span>
                </span>
                <div className="absolute inset-0 bg-gradient-cosmic opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className="absolute -inset-0.5 bg-gradient-purple-vibrant rounded-2xl blur opacity-40 group-hover:opacity-80 transition-opacity duration-300"></div>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden relative w-12 h-12 backdrop-blur-md bg-glass-gradient border border-neon-purple/30 rounded-2xl flex items-center justify-center hover:border-neon-purple transition-all duration-300"
            >
              <div className="relative w-6 h-6 flex flex-col justify-center items-center">
                <span className={`block w-6 h-0.5 bg-neon-cyan transition-all duration-300 ${
                  isMobileMenuOpen ? 'rotate-45 translate-y-0.5' : '-translate-y-1'
                }`}></span>
                <span className={`block w-6 h-0.5 bg-neon-cyan transition-all duration-300 ${
                  isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}></span>
                <span className={`block w-6 h-0.5 bg-neon-cyan transition-all duration-300 ${
                  isMobileMenuOpen ? '-rotate-45 -translate-y-0.5' : 'translate-y-1'
                }`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-500 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="backdrop-blur-2xl bg-black/80 border-t border-neon-cyan/20 px-6 py-6">
            <div className="space-y-4">
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-4 p-4 rounded-2xl backdrop-blur-md bg-glass-gradient border border-white/10 hover:border-neon-cyan/50 transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-medium text-foreground-secondary">{item.name}</span>
                </Link>
              ))}
              
              {/* Mobile CTA */}
              <Link
                href="/chat"
                className="flex items-center justify-center space-x-3 p-4 bg-gradient-electric text-white font-bold rounded-2xl shadow-neon-cyan transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="text-xl">🚀</span>
                <span>Start AI Chat</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer to prevent content overlap */}
      <div className="h-20"></div>
    </>
  );
}