"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import PageTransition from '@/components/PageTransition';
import { motion } from 'framer-motion';

interface QuizData {
  skinType: string;
  concerns: string[];
  budget: string;
  age: string;
  currentRoutine: string;
  goals: string[];
}

export default function QuizPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [quizData, setQuizData] = useState<QuizData>({
    skinType: '',
    concerns: [],
    budget: '',
    age: '',
    currentRoutine: '',
    goals: []
  });

  const totalSteps = 6;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Save data and redirect to results
      localStorage.setItem('skinProfile', JSON.stringify(quizData));
      router.push('/quiz/results');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleMultiSelect = (field: 'concerns' | 'goals', value: string) => {
    setQuizData(prev => ({
      ...prev,
      [field]: prev[field].includes(value) 
        ? prev[field].filter(item => item !== value)
        : [...prev[field], value]
    }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-200 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                Welcome to Your Skincare Journey! ✨
              </h2>
              <p className="text-lg text-gray-300">
                Let's create your personalized skin profile in just a few steps
              </p>
            </div>
            
            <div className="backdrop-blur-xl bg-gradient-to-r from-pink-950/20 to-purple-950/20 border border-pink-300/20 rounded-3xl p-8 text-center">
              <div className="text-6xl mb-4">🌟</div>
              <h3 className="text-xl font-semibold text-gray-100 mb-4">
                What's Your Skin Type?
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { value: 'oily', label: 'Oily', emoji: '💧', desc: 'Shiny, enlarged pores' },
                  { value: 'dry', label: 'Dry', emoji: '🏜️', desc: 'Tight, flaky, rough' },
                  { value: 'combination', label: 'Combination', emoji: '🌓', desc: 'Oily T-zone, dry cheeks' },
                  { value: 'sensitive', label: 'Sensitive', emoji: '🌸', desc: 'Easily irritated, reactive' }
                ].map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setQuizData(prev => ({ ...prev, skinType: type.value }))}
                    className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 ${
                      quizData.skinType === type.value
                        ? 'border-pink-400 bg-gradient-to-r from-pink-500/20 to-purple-500/20 shadow-lg shadow-pink-500/30'
                        : 'border-pink-300/20 hover:border-pink-300/50 bg-gradient-to-r from-pink-950/10 to-purple-950/10'
                    }`}
                  >
                    <div className="text-3xl mb-2">{type.emoji}</div>
                    <h4 className="font-semibold text-gray-100">{type.label}</h4>
                    <p className="text-sm text-gray-400">{type.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-200 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                What Are Your Main Concerns? 🎯
              </h2>
              <p className="text-lg text-gray-300">
                Select all that apply (multiple selections allowed)
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { value: 'acne', label: 'Acne & Breakouts', emoji: '🔴' },
                { value: 'aging', label: 'Anti-Aging', emoji: '⏰' },
                { value: 'hyperpigmentation', label: 'Dark Spots', emoji: '🌙' },
                { value: 'redness', label: 'Redness', emoji: '🌹' },
                { value: 'pores', label: 'Large Pores', emoji: '🕳️' },
                { value: 'dullness', label: 'Dull Skin', emoji: '✨' },
                { value: 'dehydration', label: 'Dehydration', emoji: '💦' },
                { value: 'texture', label: 'Rough Texture', emoji: '🏔️' },
                { value: 'none', label: 'No Major Concerns', emoji: '😊' }
              ].map((concern) => (
                <button
                  key={concern.value}
                  onClick={() => handleMultiSelect('concerns', concern.value)}
                  className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 ${
                    quizData.concerns.includes(concern.value)
                      ? 'border-purple-400 bg-gradient-to-r from-purple-500/20 to-pink-500/20 shadow-lg shadow-purple-500/30'
                      : 'border-pink-300/20 hover:border-purple-300/50 bg-gradient-to-r from-pink-950/10 to-purple-950/10'
                  }`}
                >
                  <div className="text-3xl mb-2">{concern.emoji}</div>
                  <h4 className="font-semibold text-gray-100">{concern.label}</h4>
                </button>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold bg-gradient-holographic bg-clip-text text-transparent">
                What's Your Budget Range? 💰
              </h2>
              <p className="text-lg text-foreground-secondary">
                This helps us recommend products in your price range
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { value: 'budget', label: 'Budget Friendly', range: '$5 - $25', emoji: '🤑' },
                { value: 'mid-range', label: 'Mid-Range', range: '$25 - $60', emoji: '💎' },
                { value: 'luxury', label: 'Luxury', range: '$60 - $150', emoji: '👑' },
                { value: 'no-limit', label: 'No Budget Limit', range: '$150+', emoji: '🚀' }
              ].map((budget) => (
                <button
                  key={budget.value}
                  onClick={() => setQuizData(prev => ({ ...prev, budget: budget.value }))}
                  className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 ${
                    quizData.budget === budget.value
                      ? 'border-neon-purple bg-neon-purple/10 shadow-neon-purple'
                      : 'border-white/20 hover:border-neon-purple/50'
                  }`}
                >
                  <div className="text-3xl mb-2">{budget.emoji}</div>
                  <h4 className="font-semibold text-foreground">{budget.label}</h4>
                  <p className="text-sm text-neon-purple">{budget.range}</p>
                </button>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold bg-gradient-holographic bg-clip-text text-transparent">
                What's Your Age Range? 🎂
              </h2>
              <p className="text-lg text-foreground-secondary">
                Age helps us understand your skin's changing needs
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { value: 'teens', label: 'Teens', range: '13-19', emoji: '🧒' },
                { value: '20s', label: '20s', range: '20-29', emoji: '🎓' },
                { value: '30s', label: '30s', range: '30-39', emoji: '💼' },
                { value: '40s', label: '40s', range: '40-49', emoji: '🏡' },
                { value: '50s+', label: '50s+', range: '50+', emoji: '🌟' }
              ].map((age) => (
                <button
                  key={age.value}
                  onClick={() => setQuizData(prev => ({ ...prev, age: age.value }))}
                  className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 ${
                    quizData.age === age.value
                      ? 'border-neon-green bg-neon-green/10 shadow-neon-green'
                      : 'border-white/20 hover:border-neon-green/50'
                  }`}
                >
                  <div className="text-3xl mb-2">{age.emoji}</div>
                  <h4 className="font-semibold text-foreground">{age.label}</h4>
                  <p className="text-sm text-muted">{age.range}</p>
                </button>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold bg-gradient-holographic bg-clip-text text-transparent">
                Current Skincare Routine? 🧴
              </h2>
              <p className="text-lg text-foreground-secondary">
                Tell us about your current routine complexity
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { 
                  value: 'minimal', 
                  label: 'Minimal', 
                  desc: 'Just cleanser & moisturizer', 
                  emoji: '🧼' 
                },
                { 
                  value: 'moderate', 
                  label: 'Moderate', 
                  desc: '3-5 products, some actives', 
                  emoji: '🎯' 
                },
                { 
                  value: 'extensive', 
                  label: 'Extensive', 
                  desc: '6+ products, multiple actives', 
                  emoji: '🔬' 
                }
              ].map((routine) => (
                <button
                  key={routine.value}
                  onClick={() => setQuizData(prev => ({ ...prev, currentRoutine: routine.value }))}
                  className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 ${
                    quizData.currentRoutine === routine.value
                      ? 'border-neon-cyan bg-neon-cyan/10 shadow-neon-cyan'
                      : 'border-white/20 hover:border-neon-cyan/50'
                  }`}
                >
                  <div className="text-4xl mb-3">{routine.emoji}</div>
                  <h4 className="font-semibold text-foreground mb-2">{routine.label}</h4>
                  <p className="text-sm text-muted">{routine.desc}</p>
                </button>
              ))}
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold bg-gradient-holographic bg-clip-text text-transparent">
                Your Skincare Goals? 🎯
              </h2>
              <p className="text-lg text-foreground-secondary">
                What do you want to achieve? (Select multiple)
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { value: 'clear-skin', label: 'Clear Skin', emoji: '✨' },
                { value: 'hydration', label: 'Better Hydration', emoji: '💧' },
                { value: 'glow', label: 'Healthy Glow', emoji: '🌟' },
                { value: 'anti-aging', label: 'Prevent Aging', emoji: '⏳' },
                { value: 'even-tone', label: 'Even Skin Tone', emoji: '🎨' },
                { value: 'maintenance', label: 'Maintain Current State', emoji: '🛡️' }
              ].map((goal) => (
                <button
                  key={goal.value}
                  onClick={() => handleMultiSelect('goals', goal.value)}
                  className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 ${
                    quizData.goals.includes(goal.value)
                      ? 'border-neon-pink bg-neon-pink/10 shadow-neon-pink'
                      : 'border-white/20 hover:border-neon-pink/50'
                  }`}
                >
                  <div className="text-3xl mb-2">{goal.emoji}</div>
                  <h4 className="font-semibold text-foreground">{goal.label}</h4>
                </button>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const isStepComplete = () => {
    switch (currentStep) {
      case 1: return !!quizData.skinType;
      case 2: return quizData.concerns.length > 0;
      case 3: return !!quizData.budget;
      case 4: return !!quizData.age;
      case 5: return !!quizData.currentRoutine;
      case 6: return quizData.goals.length > 0;
      default: return false;
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-gray-100 relative overflow-hidden">
      {/* Pink-Purple Background Effects */}
      <div className="absolute inset-0">
        <div className="h-full w-full" style={{
          backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(244, 114, 182, 0.1) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(196, 181, 253, 0.1) 0%, transparent 50%)',
          backgroundSize: '100px 100px'
        }}></div>
        
        {/* Floating sparkles */}
        <div className="absolute inset-0">
          {Array.from({length: 8}).map((_, i) => (
            <div key={i} 
                 className="absolute animate-pulse"
                 style={{
                   top: `${15 + (i * 10)}%`,
                   left: `${10 + (i * 12)}%`,
                   animationDelay: `${i * 0.8}s`
                 }}>
              <div className="w-1 h-1 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full shadow-lg shadow-pink-400/50"></div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto p-6 pt-24">
        
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-400">Step {currentStep} of {totalSteps}</span>
            <span className="text-sm text-pink-300">{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-pink-500 to-purple-500 transition-all duration-500 ease-out"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Content */}
        <div className="mb-12">
          {renderStep()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center">
          <button
            onClick={handleBack}
            disabled={currentStep === 1}
            className="px-6 py-3 backdrop-blur-xl bg-gradient-to-r from-pink-950/30 to-purple-950/30 border border-pink-300/20 rounded-2xl text-gray-100 hover:border-pink-300/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ← Back
          </button>

          <div className="flex items-center space-x-2">
            {Array.from({ length: totalSteps }, (_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i + 1 === currentStep
                    ? 'bg-gradient-to-r from-pink-400 to-purple-400 shadow-lg shadow-pink-400/50'
                    : i + 1 < currentStep
                    ? 'bg-gradient-to-r from-green-400 to-emerald-400'
                    : 'bg-gray-600'
                }`}
              ></div>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={!isStepComplete()}
            className="group relative px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-2xl shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 transition-all duration-500 transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none overflow-hidden"
          >
            <span className="relative z-10">
              {currentStep === totalSteps ? '🚀 Start Journey' : 'Next →'}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-400/30 to-purple-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
      </div>
    </PageTransition>
  );
}