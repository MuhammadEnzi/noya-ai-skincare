'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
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

interface SkinAnalysis {
  primaryType: string;
  characteristics: string[];
  concerns: string[];
  recommendations: {
    routine: string[];
    ingredients: string[];
    products: string[];
  };
  tips: string[];
}

export default function QuizResultsPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [analysis, setAnalysis] = useState<SkinAnalysis | null>(null);

  useEffect(() => {
    setMounted(true);
    
    // Get quiz data from localStorage
    const savedData = localStorage.getItem('skinProfile');
    if (savedData) {
      const data = JSON.parse(savedData);
      setQuizData(data);
      generateAnalysis(data);
    } else {
      // Redirect to quiz if no data
      router.push('/quiz');
    }
  }, [router]);

  const generateAnalysis = (data: QuizData): void => {
    // Generate personalized analysis based on quiz responses
    const skinTypeAnalysis = {
      oily: {
        characteristics: ['Excess sebum production', 'Enlarged pores', 'Shine in T-zone', 'Prone to blackheads'],
        routine: ['Gentle foaming cleanser twice daily', 'Oil-free moisturizer', 'Salicylic acid treatment', 'Clay mask weekly'],
        ingredients: ['Salicylic Acid (BHA)', 'Niacinamide', 'Retinol', 'Hyaluronic Acid'],
        tips: ['Don\'t skip moisturizer', 'Use oil-free products', 'Avoid over-cleansing', 'Blot excess oil with tissues']
      },
      dry: {
        characteristics: ['Tight feeling skin', 'Flaky patches', 'Fine lines', 'Lack of natural oils'],
        routine: ['Creamy gentle cleanser', 'Rich moisturizer', 'Facial oil at night', 'Weekly hydrating mask'],
        ingredients: ['Hyaluronic Acid', 'Ceramides', 'Glycerin', 'Squalane'],
        tips: ['Use lukewarm water', 'Apply moisturizer on damp skin', 'Use a humidifier', 'Avoid alcohol-based products']
      },
      combination: {
        characteristics: ['Oily T-zone', 'Dry or normal cheeks', 'Mixed texture', 'Variable pore size'],
        routine: ['Gentle cleanser', 'Different products for different areas', 'Light moisturizer', 'Targeted treatments'],
        ingredients: ['Niacinamide', 'Hyaluronic Acid', 'Gentle BHA', 'Lightweight oils'],
        tips: ['Multi-zone approach', 'Use different products on different areas', 'Don\'t over-treat oily zones', 'Focus on balance']
      },
      sensitive: {
        characteristics: ['Easily irritated', 'Redness prone', 'Stinging reactions', 'Thin skin barrier'],
        routine: ['Gentle cream cleanser', 'Fragrance-free moisturizer', 'Minimal active ingredients', 'Physical sunscreen'],
        ingredients: ['Centella Asiatica', 'Ceramides', 'Zinc Oxide', 'Allantoin'],
        tips: ['Patch test everything', 'Introduce products slowly', 'Avoid fragrances', 'Use gentle physical sunscreen']
      }
    };

    const currentType = skinTypeAnalysis[data.skinType as keyof typeof skinTypeAnalysis];
    
    // Generate product recommendations based on budget
    const productsByBudget = {
      'under-50': [
        'CeraVe Foaming Facial Cleanser',
        'The Ordinary Niacinamide 10% + Zinc 1%',
        'Neutrogena Hydro Boost Water Gel',
        'EltaMD UV Clear Broad-Spectrum SPF 46'
      ],
      '50-100': [
        'Paula\'s Choice CLEAR Pore Normalizing Cleanser',
        'The INKEY List Hyaluronic Acid Serum',
        'Clinique Dramatically Different Moisturizing Gel',
        'La Roche-Posay Anthelios Melt-in Milk Sunscreen'
      ],
      '100-200': [
        'SkinCeuticals LHA Cleanser',
        'Skinceuticals CE Ferulic Vitamin C Serum',
        'Drunk Elephant Protini Polypeptide Cream',
        'EltaMD UV Physical Broad-Spectrum SPF 41'
      ],
      'luxury': [
        'Tatcha The Rice Wash Soft Cream Cleanser',
        'SK-II Facial Treatment Essence',
        'La Mer Moisturizing Cream',
        'Supergoop! Unseen Sunscreen SPF 40'
      ]
    };

    const analysis: SkinAnalysis = {
      primaryType: data.skinType,
      characteristics: currentType.characteristics,
      concerns: data.concerns,
      recommendations: {
        routine: currentType.routine,
        ingredients: currentType.ingredients,
        products: productsByBudget[data.budget as keyof typeof productsByBudget] || productsByBudget['under-50']
      },
      tips: currentType.tips
    };

    setAnalysis(analysis);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-400"></div>
      </div>
    );
  }

  if (!quizData || !analysis) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300 mb-4">No quiz data found</p>
          <Link href="/quiz" className="text-pink-400 hover:text-pink-300">Take the quiz first →</Link>
        </div>
      </div>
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
        
        {/* Floating sparkles */}
        <div className="absolute inset-0">
          {Array.from({length: 10}).map((_, i) => (
            <div key={i} 
                 className="absolute animate-pulse"
                 style={{
                   top: `${10 + (i * 9)}%`,
                   left: `${5 + (i * 10)}%`,
                   animationDelay: `${i * 0.7}s`
                 }}>
              <div className="w-1 h-1 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full shadow-lg shadow-pink-400/50"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-pink-200/20 backdrop-blur-xl bg-gradient-to-r from-pink-950/30 via-purple-950/30 to-pink-950/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <span className="text-white font-bold">N</span>
              </div>
              <span className="text-sm text-gray-400">Noya AI Results</span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link href="/chat" className="text-sm text-pink-300 hover:text-pink-200">
              Chat with AI →
            </Link>
          </div>
        </div>
      </header>

      {/* Results Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-16">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
            <span className="text-3xl">✨</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-pink-200 via-purple-300 to-pink-300 bg-clip-text text-transparent mb-4">
            Your Personalized Skincare Analysis
          </h1>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Based on your quiz responses, here's your comprehensive skincare profile and recommendations
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Skin Type Analysis */}
          <div className="backdrop-blur-xl bg-gradient-to-r from-pink-950/20 to-purple-950/20 border border-pink-300/20 rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-pink-300 mb-6 flex items-center">
              <span className="mr-3">🔍</span>
              Your Skin Type: {analysis.primaryType.charAt(0).toUpperCase() + analysis.primaryType.slice(1)}
            </h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-200 mb-2">Key Characteristics:</h3>
                <ul className="space-y-2">
                  {analysis.characteristics.map((char, index) => (
                    <li key={index} className="flex items-center text-gray-300">
                      <span className="w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mr-3"></span>
                      {char}
                    </li>
                  ))}
                </ul>
              </div>
              
              {analysis.concerns.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-200 mb-2">Your Concerns:</h3>
                  <div className="flex flex-wrap gap-2">
                    {analysis.concerns.map((concern, index) => (
                      <span key={index} className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-300/20 rounded-full text-sm text-gray-300">
                        {concern}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Tips */}
          <div className="backdrop-blur-xl bg-gradient-to-r from-purple-950/20 to-pink-950/20 border border-purple-300/20 rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-purple-300 mb-6 flex items-center">
              <span className="mr-3">💡</span>
              Expert Tips
            </h2>
            
            <div className="space-y-4">
              {analysis.tips.map((tip, index) => (
                <div key={index} className="flex items-start">
                  <span className="text-purple-400 mr-3 mt-1">•</span>
                  <p className="text-gray-300">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommended Routine */}
        <div className="backdrop-blur-xl bg-gradient-to-r from-pink-950/15 to-purple-950/15 border border-pink-300/15 rounded-3xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-100 mb-8 text-center flex items-center justify-center">
            <span className="mr-3">🌟</span>
            Your Personalized Routine
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Daily Routine */}
            <div>
              <h3 className="text-xl font-semibold text-pink-300 mb-4">📅 Daily Steps</h3>
              <div className="space-y-3">
                {analysis.recommendations.routine.map((step, index) => (
                  <div key={index} className="flex items-center p-3 bg-gradient-to-r from-pink-950/20 to-purple-950/20 rounded-lg">
                    <span className="text-pink-400 font-bold mr-3">{index + 1}</span>
                    <span className="text-gray-300">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Ingredients */}
            <div>
              <h3 className="text-xl font-semibold text-purple-300 mb-4">🧪 Key Ingredients</h3>
              <div className="space-y-3">
                {analysis.recommendations.ingredients.map((ingredient, index) => (
                  <div key={index} className="p-3 bg-gradient-to-r from-purple-950/20 to-pink-950/20 rounded-lg">
                    <span className="text-gray-200 font-medium">{ingredient}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Recommendations */}
            <div>
              <h3 className="text-xl font-semibold text-pink-300 mb-4">🛍️ Recommended Products</h3>
              <div className="space-y-3">
                {analysis.recommendations.products.map((product, index) => (
                  <div key={index} className="p-3 bg-gradient-to-r from-pink-950/20 to-purple-950/20 rounded-lg">
                    <span className="text-gray-300 text-sm">{product}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="text-center space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
          <Link 
            href="/chat?from=quiz-results" 
            className="inline-block px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl hover:scale-105 transition-all duration-300 shadow-lg shadow-pink-500/30"
          >
            Discuss Results with Noya AI 💬
          </Link>
          
          <Link 
            href="/quiz" 
            className="inline-block px-8 py-4 backdrop-blur-xl bg-gradient-to-r from-pink-950/30 to-purple-950/30 border border-pink-300/20 text-gray-100 rounded-2xl hover:border-pink-300/40 transition-all duration-300"
          >
            Retake Quiz 🔄
          </Link>
          
          <button
            onClick={() => window.print()}
            className="inline-block px-8 py-4 backdrop-blur-xl bg-gradient-to-r from-purple-950/30 to-pink-950/30 border border-purple-300/20 text-gray-100 rounded-2xl hover:border-purple-300/40 transition-all duration-300"
          >
            Save Results 📄
          </button>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 max-w-2xl mx-auto">
            These recommendations are based on general skincare principles. For persistent skin concerns or medical conditions, 
            please consult with a dermatologist or qualified skincare professional.
          </p>
        </div>
      </main>
      </div>
    </PageTransition>
  );
}