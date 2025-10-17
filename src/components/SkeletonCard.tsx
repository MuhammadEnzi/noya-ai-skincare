"use client";

export default function SkeletonCard() {
  return (
    <div className="group backdrop-blur-2xl bg-gradient-to-br from-pink-950/25 via-purple-950/30 to-pink-900/20 border border-gradient-to-br from-pink-300/15 to-purple-300/15 rounded-3xl p-6 sm:p-8 md:p-10 animate-pulse">
      
      {/* Icon Skeleton */}
      <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 bg-gradient-to-br from-pink-400/30 via-purple-500/30 to-pink-500/30 rounded-2xl mb-6 sm:mb-7 md:mb-8"></div>
      
      {/* Title Skeleton */}
      <div className="h-6 sm:h-6 md:h-8 bg-gradient-to-r from-pink-300/20 to-purple-300/20 rounded-lg mb-4 sm:mb-5 md:mb-6 w-3/4"></div>
      
      {/* Content Skeleton */}
      <div className="space-y-3">
        <div className="h-4 bg-gradient-to-r from-gray-300/20 to-gray-400/20 rounded w-full"></div>
        <div className="h-4 bg-gradient-to-r from-gray-300/20 to-gray-400/20 rounded w-5/6"></div>
        <div className="h-4 bg-gradient-to-r from-gray-300/20 to-gray-400/20 rounded w-4/5"></div>
      </div>
    </div>
  );
}