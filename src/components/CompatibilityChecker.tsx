'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ingredientsDatabase, checkCompatibility, type Ingredient } from '@/data/ingredients';

interface CompatibilityCheckerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CompatibilityChecker({ isOpen, onClose }: CompatibilityCheckerProps) {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredIngredients = ingredientsDatabase.filter(ingredient =>
    ingredient.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
    !selectedIngredients.includes(ingredient.id)
  );

  const handleAddIngredient = (ingredientId: string) => {
    if (selectedIngredients.length < 5) {
      setSelectedIngredients([...selectedIngredients, ingredientId]);
      setSearchQuery('');
    }
  };

  const handleRemoveIngredient = (ingredientId: string) => {
    setSelectedIngredients(selectedIngredients.filter(id => id !== ingredientId));
  };

  const getCompatibilityResults = () => {
    const results: Array<{
      ingredient1: Ingredient;
      ingredient2: Ingredient;
      compatibility: 'compatible' | 'incompatible' | 'neutral' | 'unknown';
    }> = [];

    for (let i = 0; i < selectedIngredients.length; i++) {
      for (let j = i + 1; j < selectedIngredients.length; j++) {
        const ingredient1 = ingredientsDatabase.find(ing => ing.id === selectedIngredients[i]);
        const ingredient2 = ingredientsDatabase.find(ing => ing.id === selectedIngredients[j]);
        
        if (ingredient1 && ingredient2) {
          const compatibility = checkCompatibility(ingredient1.id, ingredient2.id);
          results.push({ ingredient1, ingredient2, compatibility });
        }
      }
    }

    return results;
  };

  const compatibilityResults = getCompatibilityResults();
  const hasIncompatible = compatibilityResults.some(result => result.compatibility === 'incompatible');

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
          >
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-2xl backdrop-blur-xl bg-gradient-to-br from-gray-900/95 to-purple-900/95 border border-white/20 rounded-3xl p-6 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  🔬 Compatibility Checker
                </h2>
                <button
                  onClick={onClose}
                  className="w-8 h-8 bg-gray-700/50 hover:bg-gray-600/50 rounded-xl flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                {/* Instructions */}
                <div className="bg-blue-500/10 border border-blue-400/30 rounded-2xl p-4">
                  <p className="text-blue-300 text-sm">
                    💡 Add ingredients to check their compatibility. Red combinations should be avoided, 
                    while green ones work well together.
                  </p>
                </div>

                {/* Selected Ingredients */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">
                    Selected Ingredients ({selectedIngredients.length}/5)
                  </h3>
                  
                  {selectedIngredients.length === 0 ? (
                    <div className="text-center py-8 text-gray-400">
                      No ingredients selected yet. Add some below to check compatibility.
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {selectedIngredients.map((ingredientId) => {
                        const ingredient = ingredientsDatabase.find(ing => ing.id === ingredientId);
                        return ingredient ? (
                          <motion.div
                            key={ingredientId}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex items-center gap-2 bg-pink-500/20 text-pink-300 px-3 py-2 rounded-xl border border-pink-400/30"
                          >
                            <span>{ingredient.name}</span>
                            <button
                              onClick={() => handleRemoveIngredient(ingredientId)}
                              className="text-pink-400 hover:text-pink-300 transition-colors"
                            >
                              ✕
                            </button>
                          </motion.div>
                        ) : null;
                      })}
                    </div>
                  )}
                </div>

                {/* Add Ingredient */}
                {selectedIngredients.length < 5 && (
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Add Ingredient</h3>
                    
                    <div className="relative mb-4">
                      <input
                        type="text"
                        placeholder="Search for an ingredient..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-pink-400 focus:outline-none"
                      />
                    </div>

                    {searchQuery && (
                      <div className="max-h-40 overflow-y-auto space-y-2">
                        {filteredIngredients.slice(0, 5).map((ingredient) => (
                          <button
                            key={ingredient.id}
                            onClick={() => handleAddIngredient(ingredient.id)}
                            className="w-full text-left px-4 py-3 bg-gray-700/30 hover:bg-gray-600/50 rounded-xl text-white transition-colors flex items-center gap-3"
                          >
                            <span className="font-medium">{ingredient.name}</span>
                            <span className="text-xs text-gray-400">{ingredient.category}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Compatibility Results */}
                {selectedIngredients.length > 1 && (
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                      📊 Compatibility Results
                      {hasIncompatible && (
                        <span className="px-2 py-1 bg-red-500/20 text-red-300 text-xs rounded-lg">
                          ⚠️ Conflicts Found
                        </span>
                      )}
                    </h3>

                    <div className="space-y-3">
                      {compatibilityResults.map((result, index) => (
                        <motion.div
                          key={`${result.ingredient1.id}-${result.ingredient2.id}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className={`p-4 rounded-2xl border ${
                            result.compatibility === 'compatible' ? 'bg-green-500/10 border-green-400/30' :
                            result.compatibility === 'incompatible' ? 'bg-red-500/10 border-red-400/30' :
                            'bg-gray-500/10 border-gray-400/30'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className={`text-2xl ${
                                result.compatibility === 'compatible' ? '✅' :
                                result.compatibility === 'incompatible' ? '❌' : '⚪'
                              }`}>
                                {result.compatibility === 'compatible' ? '✅' :
                                 result.compatibility === 'incompatible' ? '❌' : '⚪'}
                              </span>
                              <div>
                                <div className="font-medium text-white">
                                  {result.ingredient1.name} + {result.ingredient2.name}
                                </div>
                                <div className={`text-sm ${
                                  result.compatibility === 'compatible' ? 'text-green-300' :
                                  result.compatibility === 'incompatible' ? 'text-red-300' :
                                  'text-gray-400'
                                }`}>
                                  {result.compatibility === 'compatible' ? 'Safe to use together' :
                                   result.compatibility === 'incompatible' ? 'Should not be used together' :
                                   'No known interactions'}
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Overall Recommendation */}
                    <div className={`mt-6 p-4 rounded-2xl ${
                      hasIncompatible ? 'bg-red-500/10 border border-red-400/30' : 'bg-green-500/10 border border-green-400/30'
                    }`}>
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">
                          {hasIncompatible ? '⚠️' : '✅'}
                        </span>
                        <div>
                          <div className={`font-semibold ${hasIncompatible ? 'text-red-300' : 'text-green-300'}`}>
                            {hasIncompatible ? 'Compatibility Issues Found' : 'All Ingredients Compatible'}
                          </div>
                          <div className={`text-sm mt-1 ${hasIncompatible ? 'text-red-200' : 'text-green-200'}`}>
                            {hasIncompatible 
                              ? 'Some ingredients conflict. Consider separating them into different routines (AM/PM) or using on alternate days.'
                              : 'These ingredients work well together and can be used in the same routine.'
                            }
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => setSelectedIngredients([])}
                    className="flex-1 py-3 bg-gray-700/50 text-gray-300 rounded-xl font-medium hover:bg-gray-600/50 transition-colors"
                  >
                    Clear All
                  </button>
                  <button
                    onClick={onClose}
                    className="flex-1 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-pink-500/25 transition-all"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}