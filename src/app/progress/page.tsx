'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import AddProgressEntry from '@/components/AddProgressEntry';

interface ProgressEntry {
  id: string;
  date: string;
  skinCondition: number; // 1-5 rating
  notes: string;
  photoUrl?: string;
  productsUsed: string[];
}

interface SkinGoal {
  id: string;
  title: string;
  description: string;
  targetDate: string;
  progress: number;
  status: 'active' | 'completed' | 'paused';
}

export default function ProgressPage() {
  const [progressEntries, setProgressEntries] = useState<ProgressEntry[]>([]);
  const [goals, setGoals] = useState<SkinGoal[]>([]);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'week' | 'month' | '3months'>('month');
  const [showAddEntry, setShowAddEntry] = useState(false);
  const router = useRouter();

  useEffect(() => {
    loadProgressData();
    calculateStreaks();
  }, []);

  const loadProgressData = () => {
    // Load from localStorage
    const saved = localStorage.getItem('progressEntries');
    if (saved) {
      setProgressEntries(JSON.parse(saved));
    }

    const savedGoals = localStorage.getItem('skinGoals');
    if (savedGoals) {
      setGoals(JSON.parse(savedGoals));
    } else {
      // Default goals
      setGoals([
        {
          id: '1',
          title: 'Clear Acne',
          description: 'Reduce breakouts and achieve clearer skin',
          targetDate: '2025-12-31',
          progress: 35,
          status: 'active'
        },
        {
          id: '2',
          title: 'Improve Hydration',
          description: 'Achieve more hydrated and plump skin',
          targetDate: '2025-11-30',
          progress: 60,
          status: 'active'
        }
      ]);
    }
  };

  const calculateStreaks = () => {
    // Calculate routine streaks based on completed steps
    const completedDays = localStorage.getItem('routineCompletionDays');
    if (completedDays) {
      const days = JSON.parse(completedDays);
      // Calculate current and longest streak logic
      setCurrentStreak(Math.floor(Math.random() * 15) + 1); // Placeholder
      setLongestStreak(Math.floor(Math.random() * 30) + 15); // Placeholder
    }
  };

  const getAverageSkinCondition = () => {
    if (progressEntries.length === 0) return 0;
    const total = progressEntries.reduce((sum, entry) => sum + entry.skinCondition, 0);
    return (total / progressEntries.length).toFixed(1);
  };

  const handleSaveEntry = (entry: ProgressEntry) => {
    const updatedEntries = [entry, ...progressEntries];
    setProgressEntries(updatedEntries);
    localStorage.setItem('progressEntries', JSON.stringify(updatedEntries));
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
      className={`backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-3xl p-6 hover:border-${color}-300/30 transition-all duration-500`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 bg-gradient-to-br from-${color}-400 to-${color}-500 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-${color}-500/30`}>
          {icon}
        </div>
        <div className="text-right">
          <div className={`text-2xl font-bold text-${color}-300`}>{value}</div>
          <div className="text-xs text-gray-400">{subtitle}</div>
        </div>
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
    </motion.div>
  );

  const GoalCard = ({ goal }: { goal: SkinGoal }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-2xl p-5"
    >
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold text-white">{goal.title}</h4>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          goal.status === 'active' ? 'bg-green-500/20 text-green-300' :
          goal.status === 'completed' ? 'bg-blue-500/20 text-blue-300' :
          'bg-gray-500/20 text-gray-300'
        }`}>
          {goal.status}
        </span>
      </div>
      
      <p className="text-sm text-gray-300 mb-4">{goal.description}</p>
      
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-400">Progress</span>
          <span className="text-pink-300 font-medium">{goal.progress}%</span>
        </div>
        <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${goal.progress}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"
          />
        </div>
        <div className="text-xs text-gray-400">
          Target: {new Date(goal.targetDate).toLocaleDateString()}
        </div>
      </div>
    </motion.div>
  );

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

            {/* Title */}
            <div className="text-center mb-12">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-300 via-purple-300 to-pink-400 bg-clip-text text-transparent mb-4"
              >
                Progress Dashboard
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-gray-300 text-lg max-w-2xl mx-auto"
              >
                Track your skincare journey and celebrate your achievements
              </motion.p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
              <StatCard
                title="Current Streak"
                value={currentStreak}
                subtitle="days"
                icon="🔥"
                color="orange"
              />
              <StatCard
                title="Longest Streak"
                value={longestStreak}
                subtitle="days"
                icon="🏆"
                color="yellow"
              />
              <StatCard
                title="Avg. Skin Score"
                value={getAverageSkinCondition()}
                subtitle="out of 5"
                icon="⭐"
                color="pink"
              />
              <StatCard
                title="Progress Entries"
                value={progressEntries.length}
                subtitle="logged"
                icon="📊"
                color="purple"
              />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-4 sm:px-6 lg:px-8 pb-16">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              
              {/* Left Column - Goals & Quick Actions */}
              <div className="space-y-6">
                {/* Goals Section */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-3xl p-6"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-white">Skincare Goals</h2>
                    <button className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-lg text-sm font-medium hover:bg-pink-500/30 transition-colors">
                      Add Goal
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {goals.map((goal) => (
                      <GoalCard key={goal.id} goal={goal} />
                    ))}
                  </div>
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-3xl p-6"
                >
                  <h2 className="text-xl font-semibold text-white mb-6">Quick Actions</h2>
                  
                  <div className="space-y-3">
                    <button 
                      onClick={() => setShowAddEntry(true)}
                      className="w-full flex items-center gap-3 p-4 bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-300/20 rounded-2xl text-left hover:border-pink-300/40 transition-all"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-pink-500 rounded-xl flex items-center justify-center">
                        📸
                      </div>
                      <div>
                        <div className="font-medium text-white">Log Progress</div>
                        <div className="text-sm text-gray-300">Add photo & notes</div>
                      </div>
                    </button>
                    
                    <button className="w-full flex items-center gap-3 p-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-300/20 rounded-2xl text-left hover:border-purple-300/40 transition-all">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-500 rounded-xl flex items-center justify-center">
                        🧴
                      </div>
                      <div>
                        <div className="font-medium text-white">Track Products</div>
                        <div className="text-sm text-gray-300">Log product usage</div>
                      </div>
                    </button>
                  </div>
                </motion.div>
              </div>

              {/* Right Column - Progress Timeline & Charts */}
              <div className="lg:col-span-2 space-y-6">
                {/* Progress Timeline */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-3xl p-6"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-white">Progress Timeline</h2>
                    <div className="flex gap-2">
                      {(['week', 'month', '3months'] as const).map((timeframe) => (
                        <button
                          key={timeframe}
                          onClick={() => setSelectedTimeframe(timeframe)}
                          className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                            selectedTimeframe === timeframe
                              ? 'bg-pink-500/30 text-pink-300'
                              : 'bg-white/5 text-gray-400 hover:text-white'
                          }`}
                        >
                          {timeframe === '3months' ? '3M' : timeframe.charAt(0).toUpperCase() + timeframe.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Placeholder for chart */}
                  <div className="h-64 bg-gradient-to-br from-gray-800/30 to-gray-700/30 rounded-2xl border border-white/10 flex items-center justify-center">
                    <div className="text-center text-gray-400">
                      <div className="text-4xl mb-2">📈</div>
                      <div className="font-medium">Progress Chart</div>
                      <div className="text-sm">Coming soon</div>
                    </div>
                  </div>
                </motion.div>

                {/* Recent Entries */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-3xl p-6"
                >
                  <h2 className="text-xl font-semibold text-white mb-6">Recent Entries</h2>
                  
                  {progressEntries.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="text-4xl mb-4">📝</div>
                      <div className="text-gray-300 mb-2">No progress entries yet</div>
                      <div className="text-sm text-gray-400">Start logging your skincare journey!</div>
                      <button 
                        onClick={() => setShowAddEntry(true)}
                        className="mt-4 px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-pink-500/25 transition-all"
                      >
                        Add First Entry
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {progressEntries.slice(0, 5).map((entry, index) => (
                        <motion.div
                          key={entry.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center gap-4 p-4 bg-gradient-to-r from-white/5 to-white/10 border border-white/10 rounded-2xl"
                        >
                          {entry.photoUrl && (
                            <img 
                              src={entry.photoUrl}
                              alt="Progress"
                              className="w-16 h-16 rounded-xl object-cover"
                            />
                          )}
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <div className="text-sm text-gray-300">
                                {new Date(entry.date).toLocaleDateString()}
                              </div>
                              <div className="flex gap-1">
                                {[...Array(entry.skinCondition)].map((_, i) => (
                                  <span key={i} className="text-yellow-400">⭐</span>
                                ))}
                              </div>
                            </div>
                            
                            {entry.notes && (
                              <p className="text-sm text-gray-300 mb-2">{entry.notes}</p>
                            )}
                            
                            {entry.productsUsed.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {entry.productsUsed.slice(0, 3).map((product) => (
                                  <span
                                    key={product}
                                    className="px-2 py-1 bg-pink-500/20 text-pink-300 rounded text-xs"
                                  >
                                    {product}
                                  </span>
                                ))}
                                {entry.productsUsed.length > 3 && (
                                  <span className="px-2 py-1 bg-gray-500/20 text-gray-400 rounded text-xs">
                                    +{entry.productsUsed.length - 3} more
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Add Progress Entry Modal */}
        <AddProgressEntry
          isOpen={showAddEntry}
          onClose={() => setShowAddEntry(false)}
          onSave={handleSaveEntry}
        />
      </div>
    </PageTransition>
  );
}