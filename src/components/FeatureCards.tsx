"use client";
import Link from 'next/link';

const features = [
  {
    icon: "🧴",
    title: "AI Product Recommendations",
    description: "Advanced AI algorithms analyze thousands of Indonesian skincare products to curate personalized recommendations based on your unique skin profile.",
    link: "/products"
  },
  {
    icon: "📋",
    title: "Skincare Quiz Analysis", 
    description: "Take our comprehensive skin analysis quiz to discover your skin type, concerns, and get personalized skincare guidance from our AI.",
    link: "/quiz"
  },
  {
    icon: "📅",
    title: "Daily Routine Planner",
    description: "Get personalized morning and evening skincare routines with step-by-step guidance, timing, and progress tracking for optimal results.",
    link: "/routine"
  },
  {
    icon: "📊",
    title: "Progress Dashboard",
    description: "Track your skincare journey with photo progress, streak counters, goal setting, and analytics to see your skin transformation over time.",
    link: "/progress"
  },
  {
    icon: "🧪",
    title: "Ingredient Dictionary",
    description: "Comprehensive database of skincare ingredients with detailed profiles, benefits, side effects, and compatibility information.",
    link: "/ingredients"
  },
  {
    icon: "👤",
    title: "Profile & History",
    description: "Manage your personal profile, view your skincare journey history, track achievements, and access all your data in one place.",
    link: "/profile"
  }
];

export default function FeatureCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10 mt-16 sm:mt-20 md:mt-24 px-4 sm:px-0">
      {features.map((feature, index) => (
        <Link 
          key={index}
          href={feature.link}
          className="group block backdrop-blur-2xl bg-gradient-to-br from-pink-950/25 via-purple-950/30 to-pink-900/20 border border-gradient-to-br from-pink-300/15 to-purple-300/15 rounded-3xl p-6 sm:p-8 md:p-10 hover:border-pink-200/25 transition-all duration-500 hover:bg-gradient-to-br hover:from-pink-900/35 hover:to-purple-900/35 hover:scale-105 transform cursor-pointer"
        >
          <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 bg-gradient-to-br from-pink-400 via-purple-500 to-pink-500 rounded-2xl mb-6 sm:mb-7 md:mb-8 flex items-center justify-center shadow-lg group-hover:shadow-pink-500/25 transition-all duration-500">
            <span className="text-2xl sm:text-2xl md:text-3xl">{feature.icon}</span>
          </div>
          <h3 className="text-xl sm:text-xl md:text-2xl font-medium text-white mb-4 sm:mb-5 md:mb-6 tracking-wide group-hover:text-pink-200 transition-colors duration-300">
            {feature.title}
          </h3>
          <p className="text-gray-200 text-sm sm:text-base leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity duration-300">
            {feature.description}
          </p>
        </Link>
      ))}
    </div>
  );
}