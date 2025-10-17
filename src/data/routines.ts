// Skincare routine data structures and logic

export interface RoutineStep {
  id: string;
  name: string;
  category: 'cleanser' | 'toner' | 'essence' | 'serum' | 'moisturizer' | 'sunscreen' | 'treatment' | 'mask';
  description: string;
  howToUse: string;
  timing: 'AM' | 'PM' | 'BOTH';
  frequency: 'daily' | 'alternate' | 'weekly' | '2-3x-week';
  order: number; // Lower number = earlier in routine
  isOptional: boolean;
  duration: string; // e.g., "30 seconds", "2 minutes"
  tips: string[];
  waitTime?: string; // e.g., "Wait 5 minutes before next step"
  productSuggestions?: string[]; // Product IDs from our product database
}

export interface DailyRoutine {
  morning: RoutineStep[];
  evening: RoutineStep[];
}

export interface PersonalizedRoutine {
  id: string;
  userId?: string;
  name: string;
  skinType: string;
  concerns: string[];
  experience: 'beginner' | 'intermediate' | 'advanced';
  routine: DailyRoutine;
  createdAt: Date;
  lastUsed?: Date;
  notes?: string;
}

// Base routine templates based on skin type and experience level
export const routineTemplates: { [key: string]: DailyRoutine } = {
  'beginner-oily': {
    morning: [
      {
        id: 'am-cleanser-oily-beginner',
        name: 'Gentle Foaming Cleanser',
        category: 'cleanser',
        description: 'Start your day by removing overnight buildup with a gentle foaming cleanser.',
        howToUse: 'Wet face with lukewarm water. Apply small amount of cleanser, gently massage for 30 seconds, rinse thoroughly.',
        timing: 'AM',
        frequency: 'daily',
        order: 1,
        isOptional: false,
        duration: '1 minute',
        tips: [
          'Use lukewarm water, not hot',
          'Be gentle - no harsh scrubbing',
          'Pat dry with clean towel'
        ],
        waitTime: 'Pat dry, wait 1 minute',
        productSuggestions: ['cosrx-low-ph-cleanser', 'innisfree-green-tea-cleanser']
      },
      {
        id: 'am-moisturizer-oily-beginner',
        name: 'Lightweight Moisturizer',
        category: 'moisturizer',
        description: 'Hydrate your skin without adding excess oil.',
        howToUse: 'Apply pea-sized amount to damp skin. Gently pat and press into skin.',
        timing: 'AM',
        frequency: 'daily',
        order: 2,
        isOptional: false,
        duration: '30 seconds',
        tips: [
          'Apply to slightly damp skin for better absorption',
          'Focus on dry areas like cheeks',
          'Don\'t skip - oily skin needs hydration too!'
        ],
        waitTime: 'Wait 2-3 minutes',
        productSuggestions: ['cetaphil-daily-moisturizer']
      },
      {
        id: 'am-sunscreen-all',
        name: 'Broad Spectrum Sunscreen',
        category: 'sunscreen',
        description: 'Protect your skin from UV damage - the most important anti-aging step!',
        howToUse: 'Apply generous amount (1/4 teaspoon for face). Reapply every 2 hours.',
        timing: 'AM',
        frequency: 'daily',
        order: 3,
        isOptional: false,
        duration: '1 minute',
        tips: [
          'Use every day, even indoors',
          'Don\'t forget neck and ears',
          'Reapply throughout the day',
          'Wait 15 minutes before sun exposure'
        ],
        productSuggestions: ['biore-aqua-rich-sunscreen']
      }
    ],
    evening: [
      {
        id: 'pm-cleanser-oily-beginner',
        name: 'Double Cleanse (if wearing makeup)',
        category: 'cleanser',
        description: 'Remove makeup and sunscreen thoroughly, then cleanse skin.',
        howToUse: 'If wearing makeup: use cleansing oil first, then follow with your morning cleanser.',
        timing: 'PM',
        frequency: 'daily',
        order: 1,
        isOptional: false,
        duration: '2-3 minutes',
        tips: [
          'Oil cleansing removes makeup and sunscreen',
          'Follow with water-based cleanser',
          'Be thorough but gentle'
        ],
        productSuggestions: ['cosrx-low-ph-cleanser']
      },
      {
        id: 'pm-treatment-oily-beginner',
        name: 'Niacinamide Serum',
        category: 'serum',
        description: 'Control oil production and minimize pores with niacinamide.',
        howToUse: 'Apply 2-3 drops to clean skin. Gently pat until absorbed.',
        timing: 'PM',
        frequency: 'daily',
        order: 2,
        isOptional: true,
        duration: '30 seconds',
        tips: [
          'Start slow - use every other night first',
          'Apply to clean, dry skin',
          'Can cause purging initially - normal!'
        ],
        waitTime: 'Wait 5 minutes',
        productSuggestions: ['skintific-niacinamide-serum']
      },
      {
        id: 'pm-moisturizer-oily-beginner',
        name: 'Night Moisturizer',
        category: 'moisturizer',
        description: 'Repair and hydrate skin overnight.',
        howToUse: 'Apply slightly more than morning amount. Massage gently into skin.',
        timing: 'PM',
        frequency: 'daily',
        order: 3,
        isOptional: false,
        duration: '1 minute',
        tips: [
          'Can use a richer formula at night',
          'Focus on areas that get dry',
          'Let absorb before touching pillow'
        ],
        productSuggestions: ['cetaphil-daily-moisturizer']
      }
    ]
  },
  'beginner-dry': {
    morning: [
      {
        id: 'am-cleanser-dry-beginner',
        name: 'Gentle Cream Cleanser',
        category: 'cleanser',
        description: 'Cleanse without stripping natural oils from dry skin.',
        howToUse: 'Apply to dry or damp skin, massage gently, rinse with lukewarm water.',
        timing: 'AM',
        frequency: 'daily',
        order: 1,
        isOptional: false,
        duration: '1 minute',
        tips: [
          'Can skip morning cleanse if skin feels tight',
          'Use cream or lotion cleanser, not foam',
          'Lukewarm water only'
        ],
        productSuggestions: ['cetaphil-gentle-cleanser', 'aveeno-foaming-cleanser']
      },
      {
        id: 'am-hydrating-serum-dry',
        name: 'Hydrating Serum',
        category: 'serum',
        description: 'Boost hydration with hyaluronic acid.',
        howToUse: 'Apply 2-3 drops to damp skin for best absorption.',
        timing: 'AM',
        frequency: 'daily',
        order: 2,
        isOptional: true,
        duration: '30 seconds',
        tips: [
          'Apply to slightly damp skin',
          'Layer under moisturizer',
          'Great for plumping fine lines'
        ],
        waitTime: 'Wait 1-2 minutes',
        productSuggestions: ['the-ordinary-hyaluronic-acid']
      },
      {
        id: 'am-rich-moisturizer-dry',
        name: 'Rich Moisturizer',
        category: 'moisturizer',
        description: 'Lock in hydration with a nourishing moisturizer.',
        howToUse: 'Apply generous amount to face and neck while skin is still damp.',
        timing: 'AM',
        frequency: 'daily',
        order: 3,
        isOptional: false,
        duration: '1 minute',
        tips: [
          'Don\'t be afraid to use more product',
          'Apply to damp skin for better absorption',
          'Can mix with face oil for extra nourishment'
        ],
        waitTime: 'Wait 3-5 minutes',
        productSuggestions: ['aveeno-foaming-cleanser']
      },
      {
        id: 'am-sunscreen-dry',
        name: 'Moisturizing Sunscreen',
        category: 'sunscreen',
        description: 'Protect while adding extra hydration.',
        howToUse: 'Apply generous amount as final step. Choose moisturizing formulas.',
        timing: 'AM',
        frequency: 'daily',
        order: 4,
        isOptional: false,
        duration: '1 minute',
        tips: [
          'Look for hydrating sunscreens',
          'Can double as moisturizer',
          'Apply generously for proper protection'
        ],
        productSuggestions: ['biore-aqua-rich-sunscreen']
      }
    ],
    evening: [
      {
        id: 'pm-cleanser-dry-beginner',
        name: 'Gentle Cleansing',
        category: 'cleanser',
        description: 'Remove the day\'s buildup gently.',
        howToUse: 'Use same gentle cleanser as morning, or cleansing oil if wearing makeup.',
        timing: 'PM',
        frequency: 'daily',
        order: 1,
        isOptional: false,
        duration: '2 minutes',
        tips: [
          'Take your time',
          'Massage gently to improve circulation',
          'Never skip evening cleanse'
        ],
        productSuggestions: ['cetaphil-gentle-cleanser']
      },
      {
        id: 'pm-hydrating-treatment-dry',
        name: 'Hydrating Treatment',
        category: 'serum',
        description: 'Intensive overnight hydration.',
        howToUse: 'Apply hydrating serum or essence to boost overnight repair.',
        timing: 'PM',
        frequency: 'daily',
        order: 2,
        isOptional: true,
        duration: '30 seconds',
        tips: [
          'Perfect time for intensive treatments',
          'Can layer multiple hydrating products',
          'Let each layer absorb before adding next'
        ],
        waitTime: 'Wait 3-5 minutes',
        productSuggestions: ['the-ordinary-hyaluronic-acid']
      },
      {
        id: 'pm-night-moisturizer-dry',
        name: 'Night Moisturizer',
        category: 'moisturizer',
        description: 'Rich overnight repair and hydration.',
        howToUse: 'Apply generously. Can mix with face oil for extra nourishment.',
        timing: 'PM',
        frequency: 'daily',
        order: 3,
        isOptional: false,
        duration: '1 minute',
        tips: [
          'Use richer formula than day',
          'Don\'t forget neck and décolletage',
          'Can add face oil on top if needed'
        ],
        productSuggestions: ['aveeno-foaming-cleanser']
      }
    ]
  },
  'beginner-sensitive': {
    morning: [
      {
        id: 'am-gentle-cleanser-sensitive',
        name: 'Ultra Gentle Cleanser',
        category: 'cleanser',
        description: 'Minimal ingredients, maximum gentleness for sensitive skin.',
        howToUse: 'Use fragrance-free, gentle cleanser. Cool to lukewarm water only.',
        timing: 'AM',
        frequency: 'daily',
        order: 1,
        isOptional: false,
        duration: '1 minute',
        tips: [
          'Patch test new products',
          'Avoid fragrances and essential oils',
          'Cool water is best',
          'Pat dry, never rub'
        ],
        productSuggestions: ['cetaphil-gentle-cleanser', 'neutrogena-ultra-gentle-cleanser']
      },
      {
        id: 'am-gentle-moisturizer-sensitive',
        name: 'Calming Moisturizer',
        category: 'moisturizer',
        description: 'Soothe and protect sensitive skin.',
        howToUse: 'Use ceramide or hyaluronic acid based moisturizer. Apply gently.',
        timing: 'AM',
        frequency: 'daily',
        order: 2,
        isOptional: false,
        duration: '1 minute',
        tips: [
          'Look for ceramides and niacinamide',
          'Avoid alcohol and fragrances',
          'Less is more - don\'t over-apply'
        ],
        waitTime: 'Wait 3-5 minutes',
        productSuggestions: ['la-roche-posay-toleriane']
      },
      {
        id: 'am-mineral-sunscreen-sensitive',
        name: 'Mineral Sunscreen',
        category: 'sunscreen',
        description: 'Physical sunscreen is gentler for sensitive skin.',
        howToUse: 'Use zinc oxide or titanium dioxide based sunscreen.',
        timing: 'AM',
        frequency: 'daily',
        order: 3,
        isOptional: false,
        duration: '1 minute',
        tips: [
          'Mineral sunscreens are gentler',
          'May leave slight white cast initially',
          'Essential for preventing sensitivity'
        ],
        productSuggestions: ['biore-aqua-rich-sunscreen']
      }
    ],
    evening: [
      {
        id: 'pm-gentle-cleanse-sensitive',
        name: 'Gentle Evening Cleanse',
        category: 'cleanser',
        description: 'Remove the day gently to avoid irritation.',
        howToUse: 'Same gentle cleanser as morning. Take your time.',
        timing: 'PM',
        frequency: 'daily',
        order: 1,
        isOptional: false,
        duration: '2 minutes',
        tips: [
          'Be extra gentle in evening',
          'Don\'t rush the process',
          'Pat dry with soft towel'
        ],
        productSuggestions: ['cetaphil-gentle-cleanser', 'la-roche-posay-toleriane']
      },
      {
        id: 'pm-soothing-treatment-sensitive',
        name: 'Soothing Treatment',
        category: 'treatment',
        description: 'Calm and repair sensitive skin overnight.',
        howToUse: 'Use products with centella, ceramides, or niacinamide.',
        timing: 'PM',
        frequency: 'alternate',
        order: 2,
        isOptional: true,
        duration: '30 seconds',
        tips: [
          'Introduce new actives slowly',
          'Start with 2-3 times per week',
          'Watch for any irritation'
        ],
        waitTime: 'Wait 5 minutes',
        productSuggestions: ['la-roche-posay-toleriane']
      },
      {
        id: 'pm-repair-moisturizer-sensitive',
        name: 'Barrier Repair Moisturizer',
        category: 'moisturizer',
        description: 'Strengthen skin barrier overnight.',
        howToUse: 'Apply ceramide or peptide rich moisturizer generously.',
        timing: 'PM',
        frequency: 'daily',
        order: 3,
        isOptional: false,
        duration: '1 minute',
        tips: [
          'Focus on barrier repair ingredients',
          'Apply more than you think you need',
          'Consistency is key for sensitive skin'
        ],
        productSuggestions: ['la-roche-posay-toleriane']
      }
    ]
  }
};

// Generate personalized routine based on quiz data
export const generatePersonalizedRoutine = (
  skinType: string,
  concerns: string[],
  experience: string,
  budget?: string
): PersonalizedRoutine => {
  const templateKey = `${experience}-${skinType}`;
  let baseTemplate = routineTemplates[templateKey];
  
  // Fallback chain for missing templates
  if (!baseTemplate) {
    baseTemplate = routineTemplates[`beginner-${skinType}`] || 
                   routineTemplates['beginner-oily'];
  }
  
  // Safety check
  if (!baseTemplate || !baseTemplate.morning || !baseTemplate.evening) {
    console.error('No valid routine template found, using default');
    baseTemplate = routineTemplates['beginner-oily'];
  }
  
  // Clone the template
  const routine: DailyRoutine = {
    morning: [...baseTemplate.morning],
    evening: [...baseTemplate.evening]
  };

  // Customize based on concerns
  if (concerns.includes('acne')) {
    // Add BHA treatment for acne
    routine.evening.splice(1, 0, {
      id: 'pm-bha-treatment-acne',
      name: 'BHA Treatment',
      category: 'treatment',
      description: 'Salicylic acid to unclog pores and prevent breakouts.',
      howToUse: 'Apply thin layer to clean skin. Start 2-3x per week.',
      timing: 'PM',
      frequency: '2-3x-week',
      order: 1.5,
      isOptional: true,
      duration: '30 seconds',
      tips: [
        'Start slowly - 2x per week',
        'Can cause initial purging',
        'Always follow with moisturizer',
        'Use sunscreen during day'
      ],
      waitTime: 'Wait 10 minutes',
      productSuggestions: ['cosrx-low-ph-cleanser']
    });
  }

  if (concerns.includes('anti-aging') && experience !== 'beginner') {
    // Add retinol for anti-aging (intermediate/advanced only)
    routine.evening.push({
      id: 'pm-retinol-antiaging',
      name: 'Retinol Treatment',
      category: 'treatment',
      description: 'Stimulate cell turnover and collagen production.',
      howToUse: 'Apply pea-sized amount after cleansing. Start 1x per week.',
      timing: 'PM',
      frequency: 'alternate',
      order: 1.7,
      isOptional: true,
      duration: '30 seconds',
      tips: [
        'Start once per week only',
        'Never use with other actives',
        'Expect some irritation initially',
        'Mandatory sunscreen use'
      ],
      waitTime: 'Wait 15 minutes',
      productSuggestions: []
    });
  }

  return {
    id: `routine-${Date.now()}`,
    name: `${skinType} Skin Routine`,
    skinType,
    concerns,
    experience: experience as 'beginner' | 'intermediate' | 'advanced',
    routine,
    createdAt: new Date()
  };
};