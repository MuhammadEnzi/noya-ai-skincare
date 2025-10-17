'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import CompatibilityChecker from '@/components/CompatibilityChecker';
import { 
  ingredientsDatabase, 
  ingredientCategories, 
  searchIngredients, 
  getIngredientsByCategory,
  checkCompatibility,
  type Ingredient 
} from '@/data/ingredients';

export default function IngredientsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredIngredients, setFilteredIngredients] = useState<Ingredient[]>(ingredientsDatabase);
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
  const [showCompatibilityChecker, setShowCompatibilityChecker] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let results = ingredientsDatabase;

    // Apply search filter
    if (searchQuery.trim()) {
      results = searchIngredients(searchQuery);
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      results = results.filter(ingredient => ingredient.category === selectedCategory);
    }

    setFilteredIngredients(results);
  }, [searchQuery, selectedCategory]);

  const IngredientCard = ({ ingredient, index }: { ingredient: Ingredient; index: number }) => {
    const categoryInfo = ingredientCategories.find(cat => cat.id === ingredient.category);
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        onClick={() => setSelectedIngredient(ingredient)}
        className="group cursor-pointer backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-2xl p-6 hover:border-pink-300/30 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-500"
      >
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 bg-gradient-to-br from-${categoryInfo?.color}-400 to-${categoryInfo?.color}-500 rounded-2xl flex items-center justify-center text-2xl shadow-lg transition-transform group-hover:scale-110`}>
            {categoryInfo?.icon}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-white group-hover:text-pink-300 transition-colors">
                {ingredient.name}
              </h3>
              <div className="flex items-center gap-1">
                {[...Array(ingredient.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400">⭐</span>
                ))}
              </div>
            </div>
            
            <p className="text-sm text-gray-300 mb-3 line-clamp-2">
              {ingredient.description}
            </p>
            
            <div className="flex items-center gap-2">
              <span className={`px-2 py-1 bg-${categoryInfo?.color}-500/20 text-${categoryInfo?.color}-300 border border-${categoryInfo?.color}-400/30 rounded-lg text-xs font-medium`}>
                {categoryInfo?.name}
              </span>
              <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                ingredient.whenToUse === 'morning' ? 'bg-orange-500/20 text-orange-300' :
                ingredient.whenToUse === 'evening' ? 'bg-purple-500/20 text-purple-300' :
                'bg-blue-500/20 text-blue-300'
              }`}>
                {ingredient.whenToUse === 'both' ? 'AM/PM' : 
                 ingredient.whenToUse === 'morning' ? 'AM Only' : 'PM Only'}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  const IngredientDetail = ({ ingredient }: { ingredient: Ingredient }) => {
    const categoryInfo = ingredientCategories.find(cat => cat.id === ingredient.category);
    
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-3xl p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 bg-gradient-to-br from-${categoryInfo?.color}-400 to-${categoryInfo?.color}-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg`}>
              {categoryInfo?.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{ingredient.name}</h2>
              <p className="text-gray-300">{ingredient.subCategory}</p>
            </div>
          </div>
          
          <button
            onClick={() => setSelectedIngredient(null)}
            className="w-8 h-8 bg-gray-700/50 hover:bg-gray-600/50 rounded-xl flex items-center justify-center text-gray-300 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="space-y-6">
          {/* Description */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">📖 Description</h3>
            <p className="text-gray-300 leading-relaxed">{ingredient.description}</p>
          </div>

          {/* Key Info */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">ℹ️ Key Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Concentration:</span>
                  <span className="text-white">{ingredient.concentration || 'Varies'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">When to use:</span>
                  <span className="text-white capitalize">{ingredient.whenToUse}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Frequency:</span>
                  <span className="text-white">{ingredient.frequency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Rating:</span>
                  <div className="flex gap-1">
                    {[...Array(ingredient.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400">⭐</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white mb-3">🎯 Recommended For</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-gray-400 text-sm block mb-2">Skin Types:</span>
                  <div className="flex flex-wrap gap-1">
                    {ingredient.skinTypes.map((type) => (
                      <span key={type} className="px-2 py-1 bg-green-500/20 text-green-300 rounded text-xs capitalize">
                        {type}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-gray-400 text-sm block mb-2">Skin Concerns:</span>
                  <div className="flex flex-wrap gap-1">
                    {ingredient.concerns.map((concern) => (
                      <span key={concern} className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-xs capitalize">
                        {concern.replace('-', ' ')}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">✨ Benefits</h3>
            <div className="grid gap-2">
              {ingredient.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-gray-300">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Usage Tips */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">💡 Usage Tips</h3>
            <div className="grid gap-2">
              {ingredient.usageTips.map((tip, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-gray-300">{tip}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Side Effects */}
          {ingredient.sideEffects.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">⚠️ Potential Side Effects</h3>
              <div className="grid gap-2">
                {ingredient.sideEffects.map((effect, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm">
                    <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-gray-300">{effect}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Compatibility */}
          <div className="grid md:grid-cols-2 gap-6">
            {ingredient.compatibleWith.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">✅ Compatible With</h3>
                <div className="flex flex-wrap gap-2">
                  {ingredient.compatibleWith.map((compatId) => {
                    const compatIngredient = ingredientsDatabase.find(ing => ing.id === compatId);
                    return compatIngredient ? (
                      <span key={compatId} className="px-2 py-1 bg-green-500/20 text-green-300 border border-green-400/30 rounded text-xs">
                        {compatIngredient.name}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            )}

            {ingredient.incompatibleWith.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">❌ Avoid With</h3>
                <div className="flex flex-wrap gap-2">
                  {ingredient.incompatibleWith.map((incompatId) => {
                    const incompatIngredient = ingredientsDatabase.find(ing => ing.id === incompatId);
                    return incompatIngredient ? (
                      <span key={incompatId} className="px-2 py-1 bg-red-500/20 text-red-300 border border-red-400/30 rounded text-xs">
                        {incompatIngredient.name}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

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
                Ingredient Dictionary
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-gray-300 text-lg max-w-2xl mx-auto"
              >
                Discover the science behind skincare ingredients and learn how to build the perfect routine
              </motion.p>
            </div>

            {/* Search and Filters */}
            <div className="max-w-4xl mx-auto mb-12">
              {/* Search Bar */}
              <div className="relative mb-6">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search ingredients, benefits, or concerns..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-400 focus:border-pink-400 focus:outline-none transition-colors"
                />
              </div>

              {/* Category Filters */}
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-4 py-2 rounded-xl font-medium transition-all ${
                    selectedCategory === 'all'
                      ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/25'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  All Categories
                </button>
                
                {ingredientCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-xl font-medium transition-all flex items-center gap-2 ${
                      selectedCategory === category.id
                        ? `bg-${category.color}-500 text-white shadow-lg`
                        : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    <span>{category.icon}</span>
                    <span>{category.name}</span>
                  </button>
                ))}
              </div>

              {/* Compatibility Checker Button */}
              <div className="text-center mt-6">
                <button
                  onClick={() => setShowCompatibilityChecker(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all mb-4"
                >
                  🔬 Compatibility Checker
                </button>
                <div className="text-gray-400">
                  Showing {filteredIngredients.length} of {ingredientsDatabase.length} ingredients
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-4 sm:px-6 lg:px-8 pb-16">
          <div className="max-w-7xl mx-auto">
            {selectedIngredient ? (
              <IngredientDetail ingredient={selectedIngredient} />
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredIngredients.map((ingredient, index) => (
                  <IngredientCard key={ingredient.id} ingredient={ingredient} index={index} />
                ))}
              </div>
            )}

            {filteredIngredients.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-white mb-2">No ingredients found</h3>
                <p className="text-gray-400">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </div>

        {/* Compatibility Checker Modal */}
        <CompatibilityChecker
          isOpen={showCompatibilityChecker}
          onClose={() => setShowCompatibilityChecker(false)}
        />
      </div>
    </PageTransition>
  );
}