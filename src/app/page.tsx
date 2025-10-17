"use client";

import { useEffect, useState, Suspense, lazy } from 'react';
import Link from 'next/link';
import LoadingSpinner from '@/components/LoadingSpinner';
import SkeletonCard from '@/components/SkeletonCard';
import PageTransition from '@/components/PageTransition';
import { motion } from 'framer-motion';

// Dynamic import for better code splitting
const FeatureCards = lazy(() => import('@/components/FeatureCards'));

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [featuresLoaded, setFeaturesLoaded] = useState(false);
  
  useEffect(() => {
    setMounted(true);
    
    // Simulate feature cards loading
    const featuresTimer = setTimeout(() => {
      setFeaturesLoaded(true);
    }, 1500);

    // Simulate images loading
    const imagesTimer = setTimeout(() => {
      setImagesLoaded(true);
    }, 800);

    return () => {
      clearTimeout(featuresTimer);
      clearTimeout(imagesTimer);
    };
  }, []);

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950/50 to-pink-950/30 text-white font-sans relative overflow-hidden">
      
      {/* Breathtaking Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Mesmerizing gradient orbs */}
        <div className="absolute top-10 sm:top-20 left-5 sm:left-20 w-[200px] sm:w-[350px] md:w-[500px] h-[200px] sm:h-[350px] md:h-[500px] bg-gradient-to-br from-pink-500/20 via-purple-600/15 to-pink-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-20 w-[250px] sm:w-[400px] md:w-[600px] h-[250px] sm:h-[400px] md:h-[600px] bg-gradient-to-br from-purple-500/18 via-pink-500/12 to-purple-400/8 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/3 right-1/3 w-[150px] sm:w-[250px] md:w-[400px] h-[150px] sm:h-[250px] md:h-[400px] bg-gradient-to-br from-pink-300/12 via-purple-300/8 to-pink-200/6 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
        
        {/* Stunning center gradient */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] md:w-[800px] h-[300px] sm:h-[500px] md:h-[800px] bg-gradient-radial from-pink-300/6 via-purple-300/4 to-transparent rounded-full blur-3xl"></div>
        
        {/* Luxurious mesh pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="h-full w-full" style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(244, 114, 182, 0.2) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(196, 181, 253, 0.2) 0%, transparent 50%)',
            backgroundSize: '100px 100px'
          }}></div>
        </div>
        
        {/* Floating sparkles */}
        <div className="absolute inset-0">
          {Array.from({length: 12}).map((_, i) => (
            <div key={i} 
                 className="absolute animate-pulse"
                 style={{
                   top: `${15 + (i * 7)}%`,
                   left: `${10 + (i * 8)}%`,
                   animationDelay: `${i * 0.5}s`
                 }}>
              <div className="w-1 h-1 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full shadow-lg shadow-pink-400/50"></div>
            </div>
          ))}
        </div>
        
        {/* Symmetric flowing lines */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-pink-300/15 to-transparent"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-purple-300/15 to-transparent"></div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-8 md:px-12 py-16 sm:py-24 md:py-32">
        <div className="w-full max-w-7xl mx-auto text-center space-y-12 sm:space-y-16 md:space-y-24">
          
          {/* Stunning Status Badge */}
          <div className="flex justify-center w-full">
            <div className="inline-flex items-center px-4 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 backdrop-blur-3xl bg-gradient-to-r from-pink-950/40 via-purple-950/50 to-pink-950/40 border border-pink-300/25 rounded-full shadow-2xl shadow-pink-500/20 transition-all duration-700 hover:shadow-pink-500/30 hover:scale-105 hover:border-pink-300/40">
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-500 rounded-full animate-pulse mr-3 sm:mr-5 shadow-lg shadow-pink-400/50"></div>
              <span className="text-xs sm:text-sm md:text-base font-medium bg-gradient-to-r from-pink-100 via-purple-100 to-pink-200 bg-clip-text text-transparent tracking-wider">✨ AI-POWERED SKINCARE CONSULTANT ✨</span>
            </div>
          </div>

          {/* Breathtaking Hero Title */}
          <div className="space-y-12 relative flex flex-col items-center">
            <div className="relative text-center">
              
              <h1 className="relative z-10 text-5xl sm:text-6xl md:text-8xl lg:text-9xl xl:text-[12rem] font-extralight tracking-wider leading-tight text-center">
                <span className="bg-gradient-to-r from-pink-100 via-purple-200 via-pink-200 to-purple-300 bg-clip-text text-transparent">
                  Noya AI
                </span>
              </h1>
              
              {/* Stunning multi-layer glow */}
              <div className="absolute inset-0 text-5xl sm:text-6xl md:text-8xl lg:text-9xl xl:text-[12rem] font-extralight tracking-wider leading-tight z-5 text-center">
                <span className="bg-gradient-to-r from-pink-400/20 via-purple-400/25 to-pink-400/20 bg-clip-text text-transparent blur-lg">Noya AI</span>
              </div>
              <div className="absolute inset-0 text-5xl sm:text-6xl md:text-8xl lg:text-9xl xl:text-[12rem] font-extralight tracking-wider leading-tight z-0 text-center">
                <span className="bg-gradient-to-r from-pink-300/10 via-purple-300/15 to-pink-300/10 bg-clip-text text-transparent blur-2xl">Noya AI</span>
              </div>
              
              {/* Symmetric sparkle effects */}
              <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-pink-400 rounded-full animate-ping opacity-60 z-20"></div>
              <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-purple-400 rounded-full animate-pulse opacity-60 z-20" style={{animationDelay: '0.5s'}}></div>
              <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-pink-300 rounded-full animate-ping opacity-50 z-20" style={{animationDelay: '1s'}}></div>
              <div className="absolute bottom-1/3 right-1/3 w-1.5 h-1.5 bg-purple-300 rounded-full animate-pulse opacity-50 z-20" style={{animationDelay: '1.5s'}}></div>
            </div>
            
            {/* Captivating Subtitle */}
            <div className="relative">
              {mounted ? (
                <p className="text-lg sm:text-xl md:text-3xl lg:text-4xl xl:text-5xl font-light text-gray-100 tracking-wide max-w-6xl mx-auto leading-relaxed px-4 sm:px-0 animate-fade-in">
                  Your <span className="bg-gradient-to-r from-pink-300 via-purple-400 to-pink-400 bg-clip-text text-transparent font-medium">exclusive</span> AI beauty consultant 
                  delivering <span className="bg-gradient-to-r from-purple-300 via-pink-400 to-purple-400 bg-clip-text text-transparent font-medium">extraordinary skincare solutions</span>
                </p>
              ) : (
                <div className="flex justify-center items-center py-8">
                  <LoadingSpinner size="lg" color="pink" />
                </div>
              )}
            </div>
          </div>

          {/* Sophisticated Description Card */}
          <div className="max-w-5xl mx-auto">
            <div className="relative backdrop-blur-2xl bg-gradient-to-br from-pink-950/20 via-purple-950/25 to-purple-900/20 border border-gradient-to-r from-pink-400/15 to-purple-400/15 rounded-[2rem] p-16 shadow-2xl hover:shadow-pink-500/10 transition-all duration-700 hover:border-pink-300/25">
              
              {/* Elegant description */}
              <p className="text-xl md:text-2xl leading-relaxed mb-12 text-gray-100 font-light">
                Experience the <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent font-medium">future of skincare</span> with our 
                advanced AI technology that analyzes your unique skin profile and delivers 
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-medium"> personalized recommendations</span> for optimal results.
              </p>
              
              {/* Elegant CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 justify-center px-4 sm:px-0">
                
                {/* Primary Gradient Button */}
                <motion.div
                  whileHover={{ 
                    scale: 1.05, 
                    y: -8,
                    boxShadow: "0 20px 40px rgba(244, 114, 182, 0.3)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Link href="/quiz" className="group relative block w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600 text-white font-medium rounded-2xl shadow-xl">
                    <span className="relative z-10 flex items-center justify-center gap-3 sm:gap-4">
                      <span className="text-base sm:text-lg">Begin Your Journey</span>
                      <motion.svg 
                        className="w-5 h-5 sm:w-6 sm:h-6" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </motion.svg>
                    </span>
                    {/* Subtle inner glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-400/20 to-purple-400/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </Link>
                </motion.div>
                
                {/* Secondary Elegant Button */}
                <motion.div
                  whileHover={{ 
                    scale: 1.05, 
                    y: -8,
                    backgroundColor: "rgba(244, 114, 182, 0.1)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Link href="/chat" className="group block w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 backdrop-blur-2xl bg-gradient-to-r from-pink-950/30 to-purple-950/30 border border-gradient-to-r from-pink-300/20 to-purple-300/20 text-gray-100 font-medium rounded-2xl hover:from-pink-900/40 hover:to-purple-900/40 transition-all duration-500">
                    <span className="flex items-center justify-center gap-3 sm:gap-4">
                      <span className="text-base sm:text-lg">Consult AI Expert</span>
                      <motion.div 
                        className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full"
                        animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </span>
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Sophisticated Feature Grid */}
          {featuresLoaded ? (
            <Suspense fallback={
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10 mt-16 sm:mt-20 md:mt-24 px-4 sm:px-0">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </div>
            }>
              <FeatureCards />
            </Suspense>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10 mt-16 sm:mt-20 md:mt-24 px-4 sm:px-0">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          )}

          {/* Moving Skincare Gallery - Visible Section */}
          {imagesLoaded && (
            <div className="mt-20 sm:mt-24 md:mt-28 mb-16 sm:mb-20 md:mb-24">
              <div className="text-center mb-8 sm:mb-10 md:mb-12">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-light bg-gradient-to-r from-pink-200 via-purple-200 to-pink-300 bg-clip-text text-transparent mb-4">
                  Premium Skincare Collection
                </h2>
                <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
                  Discover our curated selection of premium skincare products
                </p>
              </div>
              
              <div className="relative overflow-hidden h-32 sm:h-36 md:h-40 lg:h-44 flex items-center justify-center">
                <div className="flex animate-scroll-right space-x-8 sm:space-x-12 md:space-x-16 lg:space-x-20 min-w-max items-center">
                  {Array.from({length: 12}).map((_, i) => {
                    const skincare = [
                      'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=200&h=200&fit=crop&crop=center&auto=format&q=70',
                      'https://images.unsplash.com/photo-1594824804732-5ac87ad717c2?w=200&h=200&fit=crop&crop=face&auto=format&q=70',
                      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&h=200&fit=crop&crop=center&auto=format&q=70',
                      'https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=200&h=200&fit=crop&crop=face&auto=format&q=70',
                      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=200&h=200&fit=crop&crop=center&auto=format&q=70',
                      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=200&h=200&fit=crop&crop=face&auto=format&q=70',
                      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&crop=center&auto=format&q=70',
                      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=200&h=200&fit=crop&crop=face&auto=format&q=70',
                      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&h=200&fit=crop&crop=center&auto=format&q=70',
                      'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=200&h=200&fit=crop&crop=face&auto=format&q=70',
                      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=200&h=200&fit=crop&crop=face&auto=format&q=70',
                      'https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?w=200&h=200&fit=crop&crop=face&auto=format&q=70'
                    ];
                    return (
                      <div key={i} className="flex-shrink-0 group cursor-pointer">
                        <div className="w-28 sm:w-32 md:w-36 lg:w-40 h-28 sm:h-32 md:h-36 lg:h-40 rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-pink-100/20 to-purple-100/20 backdrop-blur-sm border border-pink-200/30 shadow-xl hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-500 hover:scale-105 hover:-translate-y-2">
                          <img 
                            src={skincare[i % skincare.length]} 
                            alt="Premium Skincare Product" 
                            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = `https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=200&h=200&fit=crop&crop=center&auto=format&q=70`;
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Elegant Bottom Section */}
          <div className="mt-28 text-center">
            <div className="inline-flex items-center gap-3 text-base font-light">
              <div className="w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full animate-pulse"></div>
              <span className="bg-gradient-to-r from-pink-300 to-purple-300 bg-clip-text text-transparent">Trusted by thousands worldwide for premium skincare solutions</span>
            </div>
          </div>
        </div>
      </main>
      </div>
    </PageTransition>
  );
}