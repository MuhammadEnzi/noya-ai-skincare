'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import PageTransition from '@/components/PageTransition';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  age?: number;
  skinType: string;
  primaryConcerns: string[];
  skinGoals: string[];
  profilePhoto?: string;
  joinDate: string;
  lastActive: string;
}

export default function ProfilePage() {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const router = useRouter();

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = () => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    } else {
      // Create default profile from quiz data or use fallback
      const quizData = localStorage.getItem('quizData');
      let defaultProfile: UserProfile;
      
      if (quizData) {
        const data = JSON.parse(quizData);
        defaultProfile = {
          id: 'user-1',
          name: 'Skincare Enthusiast',
          email: 'user@noyaai.com',
          skinType: data.skinType || 'normal',
          primaryConcerns: data.concerns || [data.primaryConcern] || ['acne'],
          skinGoals: ['healthy-skin', 'clear-complexion'],
          joinDate: new Date().toISOString(),
          lastActive: new Date().toISOString()
        };
      } else {
        // Fallback profile when no quiz data exists
        defaultProfile = {
          id: 'user-1',
          name: 'New User',
          email: 'user@noyaai.com',
          skinType: 'normal',
          primaryConcerns: ['general-care'],
          skinGoals: ['healthy-skin'],
          joinDate: new Date().toISOString(),
          lastActive: new Date().toISOString()
        };
      }
      
      setUserProfile(defaultProfile);
      localStorage.setItem('userProfile', JSON.stringify(defaultProfile));
    }
  };

  const getProgressStats = () => {
    const progressEntries = JSON.parse(localStorage.getItem('progressEntries') || '[]');
    const routineCompletion = JSON.parse(localStorage.getItem('completedSteps') || '[]');
    
    return {
      totalProgressEntries: progressEntries.length,
      routineCompletionRate: routineCompletion.length > 0 ? 75 : 0,
      daysActive: Math.floor(Math.random() * 30) + 1,
      averageSkinScore: progressEntries.length > 0 ? 
        (progressEntries.reduce((sum: number, entry: {skinCondition: number}) => sum + entry.skinCondition, 0) / progressEntries.length).toFixed(1) : 
        '0'
    };
  };

  const StatCard = ({ title, value, subtitle, icon, color }: {
    title: string;
    value: string | number;
    subtitle: string;
    icon: string;
    color: string;
  }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-2xl p-4"
    >
      <div className="flex items-center justify-between">
        <div className={`w-10 h-10 bg-gradient-to-br from-${color}-400 to-${color}-500 rounded-xl flex items-center justify-center text-xl shadow-lg`}>
          {icon}
        </div>
        <div className="text-right">
          <div className={`text-xl font-bold text-${color}-300`}>{value}</div>
          <div className="text-xs text-gray-400">{subtitle}</div>
        </div>
      </div>
      <h3 className="text-sm font-medium text-white mt-2">{title}</h3>
    </motion.div>
  );

  if (!userProfile) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-pink-300/30 border-t-pink-400 rounded-full animate-spin mx-auto mb-6" />
            <h2 className="text-2xl font-semibold text-white mb-2">Loading Profile</h2>
            <p className="text-gray-300">Please wait...</p>
          </div>
        </div>
      </PageTransition>
    );
  }

  const stats = getProgressStats();

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900">
        {/* Header */}
        <div className="relative px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="max-w-7xl mx-auto">
            {/* Back button */}
            <button
              onClick={() => router.back()}
              className="mb-8 flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>

            {/* Profile Header */}
            <div className="flex items-center gap-6 mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-3xl shadow-lg">
                {userProfile.profilePhoto ? (
                  <img src={userProfile.profilePhoto} alt="Profile" className="w-full h-full rounded-full object-cover" />
                ) : (
                  '👤'
                )}
              </div>
              
              <div className="flex-1">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-3xl font-bold bg-gradient-to-r from-pink-300 via-purple-300 to-pink-400 bg-clip-text text-transparent mb-2"
                >
                  {userProfile.name}
                </motion.h1>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center gap-4 text-gray-300"
                >
                  <span className="flex items-center gap-2">
                    <span>📧</span> {userProfile.email}
                  </span>
                  <span className="flex items-center gap-2">
                    <span>📅</span> Member since {new Date(userProfile.joinDate).toLocaleDateString()}
                  </span>
                </motion.div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard
                title="Progress Entries"
                value={stats.totalProgressEntries}
                subtitle="logged"
                icon="📊"
                color="pink"
              />
              <StatCard
                title="Routine Completion"
                value={`${stats.routineCompletionRate}%`}
                subtitle="average"
                icon="✅"
                color="green"
              />
              <StatCard
                title="Days Active"
                value={stats.daysActive}
                subtitle="this month"
                icon="🔥"
                color="orange"
              />
              <StatCard
                title="Skin Score"
                value={stats.averageSkinScore}
                subtitle="average"
                icon="⭐"
                color="yellow"
              />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-4 sm:px-6 lg:px-8 pb-16">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8">
              
              {/* Personal Profile */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-3xl p-6"
              >
                <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                  👤 Personal Information
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Skin Type</label>
                    <div className="px-4 py-3 bg-blue-500/20 text-blue-300 rounded-xl capitalize text-center font-medium">
                      {userProfile.skinType} Skin
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm text-gray-400 mb-3">Primary Concerns</label>
                    <div className="flex flex-wrap gap-2">
                      {userProfile.primaryConcerns.map((concern, index) => (
                        <span key={index} className="px-3 py-2 bg-pink-500/20 text-pink-300 border border-pink-400/30 rounded-xl text-sm font-medium capitalize">
                          {concern.replace('-', ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm text-gray-400 mb-3">Skincare Goals</label>
                    <div className="flex flex-wrap gap-2">
                      {userProfile.skinGoals.map((goal, index) => (
                        <span key={index} className="px-3 py-2 bg-purple-500/20 text-purple-300 border border-purple-400/30 rounded-xl text-sm font-medium capitalize">
                          {goal.replace('-', ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-3xl p-6"
              >
                <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                  🚀 Quick Actions
                </h2>
                
                <div className="space-y-4">
                  <button 
                    onClick={() => router.push('/quiz')}
                    className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-300/20 rounded-2xl text-left hover:border-pink-300/40 hover:bg-gradient-to-r hover:from-pink-500/20 hover:to-purple-500/20 transition-all group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      📋
                    </div>
                    <div>
                      <div className="font-medium text-white">Retake Skin Quiz</div>
                      <div className="text-sm text-gray-300">Update your skin profile</div>
                    </div>
                  </button>
                  
                  <button 
                    onClick={() => router.push('/routine')}
                    className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-300/20 rounded-2xl text-left hover:border-blue-300/40 hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-cyan-500/20 transition-all group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      📅
                    </div>
                    <div>
                      <div className="font-medium text-white">View Routine</div>
                      <div className="text-sm text-gray-300">Check your daily skincare plan</div>
                    </div>
                  </button>
                  
                  <button 
                    onClick={() => router.push('/progress')}
                    className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-300/20 rounded-2xl text-left hover:border-green-300/40 hover:bg-gradient-to-r hover:from-green-500/20 hover:to-emerald-500/20 transition-all group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      📊
                    </div>
                    <div>
                      <div className="font-medium text-white">Track Progress</div>
                      <div className="text-sm text-gray-300">Log your skincare journey</div>
                    </div>
                  </button>
                  
                  <button 
                    onClick={() => router.push('/chat')}
                    className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-300/20 rounded-2xl text-left hover:border-purple-300/40 hover:bg-gradient-to-r hover:from-purple-500/20 hover:to-pink-500/20 transition-all group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      💬
                    </div>
                    <div>
                      <div className="font-medium text-white">AI Chat</div>
                      <div className="text-sm text-gray-300">Get personalized advice</div>
                    </div>
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Recent Activity Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-3xl p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                📈 Recent Activity
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-green-500/10 border border-green-400/20 rounded-2xl">
                  <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">✅</div>
                  <div className="flex-1">
                    <div className="text-white font-medium">Completed Morning Routine</div>
                    <div className="text-sm text-gray-400">Today, 8:30 AM • 5 steps completed</div>
                  </div>
                  <div className="text-green-300 text-sm font-medium">+10 points</div>
                </div>
                
                <div className="flex items-center gap-4 p-4 bg-blue-500/10 border border-blue-400/20 rounded-2xl">
                  <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">📊</div>
                  <div className="flex-1">
                    <div className="text-white font-medium">Logged Progress Entry</div>
                    <div className="text-sm text-gray-400">Yesterday, 9:15 PM • Skin condition: 4/5</div>
                  </div>
                  <div className="text-blue-300 text-sm font-medium">+5 points</div>
                </div>
                
                <div className="flex items-center gap-4 p-4 bg-purple-500/10 border border-purple-400/20 rounded-2xl">
                  <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center">💬</div>
                  <div className="flex-1">
                    <div className="text-white font-medium">Asked About Vitamin C</div>
                    <div className="text-sm text-gray-400">2 days ago • AI consultation completed</div>
                  </div>
                  <div className="text-purple-300 text-sm font-medium">+3 points</div>
                </div>
              </div>
            </motion.div>

            {/* Achievement Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8 backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-3xl p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                🏆 Achievements
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-yellow-500/10 border border-yellow-400/30 rounded-2xl">
                  <div className="text-3xl mb-2">🥉</div>
                  <div className="font-medium text-yellow-300">First Week</div>
                  <div className="text-xs text-gray-400">7 days active</div>
                </div>
                
                <div className="text-center p-4 bg-green-500/10 border border-green-400/30 rounded-2xl">
                  <div className="text-3xl mb-2">📋</div>
                  <div className="font-medium text-green-300">Quiz Master</div>
                  <div className="text-xs text-gray-400">Completed analysis</div>
                </div>
                
                <div className="text-center p-4 bg-pink-500/10 border border-pink-400/30 rounded-2xl">
                  <div className="text-3xl mb-2">💬</div>
                  <div className="font-medium text-pink-300">Chat Starter</div>
                  <div className="text-xs text-gray-400">First AI conversation</div>
                </div>
                
                <div className="text-center p-4 bg-blue-500/10 border border-blue-400/30 rounded-2xl opacity-50">
                  <div className="text-3xl mb-2">🔒</div>
                  <div className="font-medium text-blue-300">Routine Pro</div>
                  <div className="text-xs text-gray-400">30 days streak</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}