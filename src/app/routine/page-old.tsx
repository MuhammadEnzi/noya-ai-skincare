'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import { generatePersonalizedRoutine, PersonalizedRoutine, RoutineStep } from '@/data/routines';

export default function RoutinePage() {
  const [routine, setRoutine] = useState<PersonalizedRoutine | null>(null);
  const [activeTab, setActiveTab] = useState<'morning' | 'evening'>('morning');
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const router = useRouter();

  useEffect(() => {
    generateRoutineFromQuiz();
  }, []);

  const generateRoutineFromQuiz = () => {
    setIsGenerating(true);
    
    // Get quiz data from localStorage
    const quizData = localStorage.getItem('quizData');
    if (quizData) {
      try {
        const data = JSON.parse(quizData);
        const personalizedRoutine = generatePersonalizedRoutine(
          data.skinType,
          data.concerns || [data.primaryConcern],
          data.experience || 'beginner',
          data.budget
        );
        setRoutine(personalizedRoutine);
        
        // Save routine to localStorage
        localStorage.setItem('currentRoutine', JSON.stringify(personalizedRoutine));
      } catch (error) {
        console.error('Error parsing quiz data:', error);
        // Generate default routine
        const defaultRoutine = generatePersonalizedRoutine('oily', ['general'], 'beginner');
        setRoutine(defaultRoutine);
      }
    } else {
      // No quiz data - show default beginner routine
      const defaultRoutine = generatePersonalizedRoutine('oily', ['general'], 'beginner');
      setRoutine(defaultRoutine);
    }
    
    setTimeout(() => setIsGenerating(false), 1000);
  };

  const toggleStepCompletion = (stepId: string) => {
    setCompletedSteps(prev => 
      prev.includes(stepId) 
        ? prev.filter(id => id !== stepId)
        : [...prev, stepId]
    );
  };

  const currentRoutine = routine?.routine[activeTab] || [];
  const completionPercentage = currentRoutine.length > 0 
    ? Math.round((completedSteps.filter(id => currentRoutine.some(step => step.id === id)).length / currentRoutine.length) * 100)
    : 0;

  const renderStep = (step: RoutineStep, index: number) => {
    const isCompleted = completedSteps.includes(step.id);
    
    return (
      <motion.div
        key={step.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className={`backdrop-blur-xl bg-gradient-to-r from-pink-950/20 to-purple-950/20 border rounded-2xl p-6 transition-all duration-300 ${
          isCompleted 
            ? 'border-green-400/40 bg-green-500/10' 
            : 'border-pink-300/20 hover:border-pink-300/40'
        }`}
      >
        <div className="flex items-start gap-4">
          {/* Step Number & Checkbox */}
          <div className="flex flex-col items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              isCompleted 
                ? 'bg-green-500 text-white' 
                : 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
            }`}>
              {isCompleted ? '✓' : step.order}
            </div>
            
            <button
              onClick={() => toggleStepCompletion(step.id)}
              className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${
                isCompleted
                  ? 'border-green-400 bg-green-400 text-white'
                  : 'border-gray-400 hover:border-pink-400'
              }`}
            >
              {isCompleted && <span className="text-xs">✓</span>}
            </button>
          </div>

          {/* Step Content */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-lg font-bold text-gray-100">{step.name}</h3>
              <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                step.isOptional 
                  ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-400/30'
                  : 'bg-green-500/20 text-green-300 border border-green-400/30'
              }`}>
                {step.isOptional ? 'Optional' : 'Essential'}
              </span>
              <span className="px-2 py-1 bg-blue-500/20 text-blue-300 border border-blue-400/30 rounded-lg text-xs">
                {step.duration}
              </span>
            </div>

            <p className="text-gray-300 mb-3">{step.description}</p>

            <div className="bg-gray-800/30 rounded-lg p-4 mb-3">
              <h4 className="text-sm font-medium text-pink-300 mb-2">How to use:</h4>
              <p className="text-sm text-gray-300">{step.howToUse}</p>
            </div>

            {step.tips.length > 0 && (
              <div className="mb-3">
                <h4 className="text-sm font-medium text-purple-300 mb-2">💡 Pro Tips:</h4>
                <ul className="space-y-1">
                  {step.tips.map((tip, idx) => (
                    <li key={idx} className="text-sm text-gray-400 flex items-start gap-2">
                      <span className="w-1 h-1 bg-purple-400 rounded-full mt-2 flex-shrink-0"></span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {step.waitTime && (
              <div className="bg-orange-500/10 border border-orange-400/30 rounded-lg p-3 mb-3">
                <p className="text-sm text-orange-300">
                  ⏱️ <strong>Timing:</strong> {step.waitTime}
                </p>
              </div>
            )}

            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Frequency: <strong className="text-gray-300">{step.frequency}</strong></span>
              <span>•</span>
              <span>Category: <strong className="text-gray-300">{step.category}</strong></span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  if (isGenerating) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-gray-100 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full animate-spin mb-4 mx-auto"></div>
            <h2 className="text-xl font-bold text-gray-100 mb-2">Creating Your Personalized Routine ✨</h2>
            <p className="text-gray-400">Analyzing your skin profile and generating the perfect routine...</p>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (!routine) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-gray-100 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-100 mb-4">No Routine Found</h2>
            <p className="text-gray-400 mb-6">Take our quiz first to generate your personalized routine!</p>
            <button
              onClick={() => router.push('/quiz')}
              className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-lg hover:from-pink-600 hover:to-purple-600 transition-all"
            >
              Take Quiz
            </button>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-gray-100 relative overflow-hidden">
        
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="h-full w-full" style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(244, 114, 182, 0.1) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(196, 181, 253, 0.1) 0%, transparent 50%)',
            backgroundSize: '100px 100px'
          }}></div>
        </div>

        {/* Header */}
        <div className="relative z-10 backdrop-blur-2xl bg-gradient-to-r from-pink-950/40 via-purple-950/50 to-pink-950/40 border-b border-pink-300/20 p-6">
          <div className="max-w-6xl mx-auto">
            <button
              onClick={() => router.back()}
              className="mb-4 text-pink-300 hover:text-pink-200 transition-colors flex items-center gap-2"
            >
              ← Back
            </button>
            
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-200 via-purple-300 to-pink-300 bg-clip-text text-transparent mb-2">
                  {routine.name}
                </h1>
                <p className="text-gray-400">
                  Personalized for {routine.skinType} skin • {routine.experience} level
                </p>
              </div>
              
              <div className="text-right">
                <div className="text-2xl font-bold text-pink-300">{completionPercentage}%</div>
                <div className="text-sm text-gray-400">Complete</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="relative z-10 backdrop-blur-xl bg-black/20 border-b border-pink-300/10">
          <div className="max-w-6xl mx-auto">
            <div className="flex">
              {(['morning', 'evening'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-4 px-6 text-center font-medium transition-all duration-300 ${
                    activeTab === tab
                      ? 'text-pink-300 border-b-2 border-pink-400 bg-pink-500/10'
                      : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/20'
                  }`}
                >
                  {tab === 'morning' ? '🌅 Morning Routine' : '🌙 Evening Routine'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Routine Content */}
        <div className="relative z-10 max-w-6xl mx-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Progress Bar */}
              <div className="bg-gray-800/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">
                    {activeTab === 'morning' ? 'Morning' : 'Evening'} Routine Progress
                  </span>
                  <span className="text-sm text-pink-300">{completionPercentage}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${completionPercentage}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"
                  />
                </div>
              </div>

              {/* Routine Steps */}
              <div className="grid gap-6">
                {currentRoutine.map((step, index) => renderStep(step, index))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6">
                <button
                  onClick={() => setCompletedSteps([])}
                  className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg transition-colors"
                >
                  Reset Progress
                </button>
                
                <button
                  onClick={() => router.push('/chat')}
                  className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-lg hover:from-pink-600 hover:to-purple-600 transition-all"
                >
                  Ask Noya AI About Routine
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  );
}