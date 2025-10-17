export interface Ingredient {
  id: string;
  name: string;
  category: string;
  subCategory?: string;
  description: string;
  benefits: string[];
  sideEffects: string[];
  usageTips: string[];
  skinTypes: string[]; // recommended skin types
  concerns: string[]; // skin concerns it addresses
  compatibleWith: string[]; // ingredient IDs
  incompatibleWith: string[]; // ingredient IDs
  concentration?: string;
  pHRange?: string;
  whenToUse: 'morning' | 'evening' | 'both';
  frequency: string;
  rating: number; // 1-5 stars
}

export const ingredientCategories = [
  { id: 'actives', name: 'Active Ingredients', icon: '⚡', color: 'pink' },
  { id: 'moisturizers', name: 'Moisturizers', icon: '💧', color: 'blue' },
  { id: 'cleansers', name: 'Cleansers', icon: '🧼', color: 'green' },
  { id: 'antioxidants', name: 'Antioxidants', icon: '🛡️', color: 'purple' },
  { id: 'sunscreen', name: 'UV Protection', icon: '☀️', color: 'orange' },
  { id: 'exfoliants', name: 'Exfoliants', icon: '✨', color: 'yellow' },
  { id: 'soothing', name: 'Soothing', icon: '🌿', color: 'emerald' }
];

export const ingredientsDatabase: Ingredient[] = [
  // ACTIVE INGREDIENTS
  {
    id: 'retinol',
    name: 'Retinol',
    category: 'actives',
    subCategory: 'Anti-aging',
    description: 'A vitamin A derivative that promotes cell turnover and collagen production, reducing fine lines and improving skin texture.',
    benefits: [
      'Reduces fine lines and wrinkles',
      'Improves skin texture and tone',
      'Unclogs pores',
      'Stimulates collagen production',
      'Fades dark spots and hyperpigmentation'
    ],
    sideEffects: [
      'Initial dryness and peeling',
      'Increased sun sensitivity',
      'Possible irritation and redness',
      'May cause purging in first few weeks'
    ],
    usageTips: [
      'Start with lower concentrations (0.25-0.5%)',
      'Use only in evening routine',
      'Always follow with sunscreen during day',
      'Introduce gradually - start 2x per week',
      'Avoid mixing with vitamin C or AHA/BHA'
    ],
    skinTypes: ['oily', 'combination', 'normal'],
    concerns: ['aging', 'acne', 'hyperpigmentation', 'texture'],
    compatibleWith: ['hyaluronic-acid', 'niacinamide', 'ceramides'],
    incompatibleWith: ['vitamin-c', 'aha', 'bha', 'benzoyl-peroxide'],
    concentration: '0.25% - 1%',
    whenToUse: 'evening',
    frequency: '2-3 times per week initially',
    rating: 5
  },
  {
    id: 'niacinamide',
    name: 'Niacinamide',
    category: 'actives',
    subCategory: 'Multi-purpose',
    description: 'Vitamin B3 that regulates oil production, minimizes pores, and reduces inflammation.',
    benefits: [
      'Controls oil production',
      'Minimizes appearance of pores',
      'Reduces redness and inflammation',
      'Strengthens skin barrier',
      'Improves uneven skin tone'
    ],
    sideEffects: [
      'Rare allergic reactions',
      'Possible flushing at high concentrations'
    ],
    usageTips: [
      'Can be used morning and evening',
      'Start with 5% concentration',
      'Layer under moisturizer',
      'Compatible with most ingredients',
      'Great for sensitive skin'
    ],
    skinTypes: ['oily', 'combination', 'sensitive', 'acne-prone'],
    concerns: ['oiliness', 'large-pores', 'redness', 'acne'],
    compatibleWith: ['retinol', 'vitamin-c', 'hyaluronic-acid', 'aha', 'bha'],
    incompatibleWith: [],
    concentration: '2% - 10%',
    whenToUse: 'both',
    frequency: 'Daily',
    rating: 5
  },
  {
    id: 'vitamin-c',
    name: 'Vitamin C (L-Ascorbic Acid)',
    category: 'antioxidants',
    subCategory: 'Brightening',
    description: 'Powerful antioxidant that brightens skin, stimulates collagen, and protects against environmental damage.',
    benefits: [
      'Brightens and evens skin tone',
      'Stimulates collagen production',
      'Protects against free radical damage',
      'Fades dark spots and hyperpigmentation',
      'Gives skin a healthy glow'
    ],
    sideEffects: [
      'Possible irritation for sensitive skin',
      'Can cause stinging sensation',
      'May oxidize and turn orange/brown'
    ],
    usageTips: [
      'Use in morning routine for antioxidant protection',
      'Store in cool, dark place',
      'Start with lower concentrations (10-15%)',
      'Always follow with sunscreen',
      'Look for stabilized forms if sensitive'
    ],
    skinTypes: ['normal', 'oily', 'combination'],
    concerns: ['dullness', 'hyperpigmentation', 'aging', 'uneven-tone'],
    compatibleWith: ['hyaluronic-acid', 'niacinamide', 'ceramides'],
    incompatibleWith: ['retinol', 'aha', 'bha'],
    concentration: '10% - 20%',
    whenToUse: 'morning',
    frequency: 'Daily',
    rating: 4
  },
  {
    id: 'hyaluronic-acid',
    name: 'Hyaluronic Acid',
    category: 'moisturizers',
    subCategory: 'Hydrating',
    description: 'Powerful humectant that can hold up to 1000 times its weight in water, providing intense hydration.',
    benefits: [
      'Intense hydration without heaviness',
      'Plumps fine lines temporarily',
      'Suitable for all skin types',
      'Helps maintain skin barrier',
      'Non-comedogenic'
    ],
    sideEffects: [
      'May feel sticky if over-applied',
      'Can draw moisture from skin in very dry climates'
    ],
    usageTips: [
      'Apply to damp skin for best results',
      'Layer under moisturizer',
      'Use different molecular weights for deeper penetration',
      'Can be used morning and evening',
      'Perfect for dehydrated skin'
    ],
    skinTypes: ['all'],
    concerns: ['dryness', 'dehydration', 'fine-lines'],
    compatibleWith: ['retinol', 'niacinamide', 'vitamin-c', 'aha', 'bha'],
    incompatibleWith: [],
    concentration: '0.5% - 2%',
    whenToUse: 'both',
    frequency: 'Daily',
    rating: 5
  },
  {
    id: 'aha',
    name: 'Alpha Hydroxy Acids (AHA)',
    category: 'exfoliants',
    subCategory: 'Chemical Exfoliant',
    description: 'Water-soluble acids that exfoliate the surface of skin, improving texture and radiance.',
    benefits: [
      'Removes dead skin cells',
      'Improves skin texture and smoothness',
      'Reduces appearance of fine lines',
      'Brightens complexion',
      'Helps other products penetrate better'
    ],
    sideEffects: [
      'Increased sun sensitivity',
      'Initial dryness and peeling',
      'Possible irritation and stinging',
      'Over-exfoliation if used too frequently'
    ],
    usageTips: [
      'Start slowly - 1-2 times per week',
      'Use in evening routine only',
      'Always use sunscreen the next day',
      'Avoid mixing with other acids initially',
      'Glycolic acid is strongest, lactic acid is gentler'
    ],
    skinTypes: ['normal', 'oily', 'combination'],
    concerns: ['texture', 'dullness', 'fine-lines', 'hyperpigmentation'],
    compatibleWith: ['hyaluronic-acid', 'niacinamide'],
    incompatibleWith: ['retinol', 'vitamin-c', 'bha'],
    concentration: '5% - 30%',
    whenToUse: 'evening',
    frequency: '1-3 times per week',
    rating: 4
  },
  {
    id: 'bha',
    name: 'Beta Hydroxy Acid (BHA)',
    category: 'exfoliants',
    subCategory: 'Chemical Exfoliant',
    description: 'Oil-soluble acid (salicylic acid) that penetrates pores to unclog them and reduce acne.',
    benefits: [
      'Unclogs pores deeply',
      'Reduces blackheads and whiteheads',
      'Controls oil production',
      'Anti-inflammatory properties',
      'Improves overall skin texture'
    ],
    sideEffects: [
      'Initial purging of existing acne',
      'Dryness and peeling',
      'Increased sun sensitivity',
      'Possible irritation for sensitive skin'
    ],
    usageTips: [
      'Start with 0.5-1% concentration',
      'Use 2-3 times per week initially',
      'Best used in evening',
      'Perfect for oily and acne-prone skin',
      'Always follow with moisturizer'
    ],
    skinTypes: ['oily', 'acne-prone', 'combination'],
    concerns: ['acne', 'blackheads', 'clogged-pores', 'oiliness'],
    compatibleWith: ['hyaluronic-acid', 'niacinamide'],
    incompatibleWith: ['retinol', 'vitamin-c', 'aha'],
    concentration: '0.5% - 2%',
    whenToUse: 'evening',
    frequency: '2-4 times per week',
    rating: 4
  },
  {
    id: 'ceramides',
    name: 'Ceramides',
    category: 'moisturizers',
    subCategory: 'Barrier Repair',
    description: 'Naturally occurring lipids that help restore and maintain the skin barrier function.',
    benefits: [
      'Strengthens skin barrier',
      'Locks in moisture',
      'Reduces water loss',
      'Soothes irritated skin',
      'Suitable for sensitive skin'
    ],
    sideEffects: ['Very rare allergic reactions'],
    usageTips: [
      'Use in both morning and evening',
      'Great for compromised skin barriers',
      'Combines well with other ingredients',
      'Essential for dry and sensitive skin',
      'Look for products with multiple ceramide types'
    ],
    skinTypes: ['dry', 'sensitive', 'mature'],
    concerns: ['dryness', 'sensitivity', 'compromised-barrier'],
    compatibleWith: ['retinol', 'niacinamide', 'hyaluronic-acid', 'vitamin-c'],
    incompatibleWith: [],
    concentration: '1% - 5%',
    whenToUse: 'both',
    frequency: 'Daily',
    rating: 5
  },
  {
    id: 'peptides',
    name: 'Peptides',
    category: 'actives',
    subCategory: 'Anti-aging',
    description: 'Short chains of amino acids that signal skin to produce more collagen and elastin.',
    benefits: [
      'Stimulates collagen production',
      'Improves skin firmness',
      'Reduces appearance of wrinkles',
      'Helps skin repair itself',
      'Gentle anti-aging option'
    ],
    sideEffects: ['Rare allergic reactions'],
    usageTips: [
      'Can be used morning and evening',
      'Gentle enough for daily use',
      'Works well with other anti-aging ingredients',
      'Results visible after 6-8 weeks of consistent use',
      'Great alternative to retinol for sensitive skin'
    ],
    skinTypes: ['all'],
    concerns: ['aging', 'fine-lines', 'loss-of-firmness'],
    compatibleWith: ['retinol', 'vitamin-c', 'niacinamide', 'hyaluronic-acid'],
    incompatibleWith: [],
    concentration: '2% - 10%',
    whenToUse: 'both',
    frequency: 'Daily',
    rating: 4
  },
  {
    id: 'zinc-oxide',
    name: 'Zinc Oxide',
    category: 'sunscreen',
    subCategory: 'Mineral Sunscreen',
    description: 'Mineral sunscreen ingredient that provides broad-spectrum protection and is gentle on sensitive skin.',
    benefits: [
      'Broad-spectrum UV protection',
      'Gentle for sensitive skin',
      'Immediate protection upon application',
      'Anti-inflammatory properties',
      'Non-comedogenic'
    ],
    sideEffects: [
      'Can leave white cast on darker skin tones',
      'May feel heavy or thick'
    ],
    usageTips: [
      'Use as final step in morning routine',
      'Reapply every 2 hours',
      'Look for micronized versions for less white cast',
      'Great for acne-prone and sensitive skin',
      'Can be tinted to match skin tone'
    ],
    skinTypes: ['sensitive', 'acne-prone', 'all'],
    concerns: ['sun-protection', 'sensitivity'],
    compatibleWith: ['all-ingredients'],
    incompatibleWith: [],
    concentration: '10% - 25%',
    whenToUse: 'morning',
    frequency: 'Daily',
    rating: 5
  },
  {
    id: 'benzoyl-peroxide',
    name: 'Benzoyl Peroxide',
    category: 'actives',
    subCategory: 'Acne Treatment',
    description: 'Antimicrobial ingredient that kills acne-causing bacteria and helps unclog pores.',
    benefits: [
      'Kills acne-causing bacteria',
      'Unclogs pores',
      'Reduces inflammatory acne',
      'Available over-the-counter',
      'Fast-acting acne treatment'
    ],
    sideEffects: [
      'Dryness and peeling',
      'Bleaching of fabrics and hair',
      'Possible allergic reactions',
      'Increased sun sensitivity'
    ],
    usageTips: [
      'Start with 2.5% concentration',
      'Use once daily initially',
      'Apply to clean, dry skin',
      'Avoid contact with hair and clothing',
      'Always use sunscreen during treatment'
    ],
    skinTypes: ['oily', 'acne-prone'],
    concerns: ['acne', 'bacterial-infections'],
    compatibleWith: ['hyaluronic-acid', 'niacinamide'],
    incompatibleWith: ['retinol', 'vitamin-c', 'aha', 'bha'],
    concentration: '2.5% - 10%',
    whenToUse: 'evening',
    frequency: 'Once daily',
    rating: 4
  }
];

export const getIngredientsByCategory = (category: string) => {
  return ingredientsDatabase.filter(ingredient => ingredient.category === category);
};

export const searchIngredients = (query: string) => {
  const lowercaseQuery = query.toLowerCase();
  return ingredientsDatabase.filter(ingredient =>
    ingredient.name.toLowerCase().includes(lowercaseQuery) ||
    ingredient.description.toLowerCase().includes(lowercaseQuery) ||
    ingredient.benefits.some(benefit => benefit.toLowerCase().includes(lowercaseQuery)) ||
    ingredient.concerns.some(concern => concern.toLowerCase().includes(lowercaseQuery))
  );
};

export const checkCompatibility = (ingredient1Id: string, ingredient2Id: string) => {
  const ingredient1 = ingredientsDatabase.find(ing => ing.id === ingredient1Id);
  const ingredient2 = ingredientsDatabase.find(ing => ing.id === ingredient2Id);
  
  if (!ingredient1 || !ingredient2) return 'unknown';
  
  if (ingredient1.incompatibleWith.includes(ingredient2Id) || 
      ingredient2.incompatibleWith.includes(ingredient1Id)) {
    return 'incompatible';
  }
  
  if (ingredient1.compatibleWith.includes(ingredient2Id) || 
      ingredient2.compatibleWith.includes(ingredient1Id)) {
    return 'compatible';
  }
  
  return 'neutral';
};

export const getIngredientsForSkinType = (skinType: string) => {
  return ingredientsDatabase.filter(ingredient => 
    ingredient.skinTypes.includes(skinType) || ingredient.skinTypes.includes('all')
  );
};

export const getIngredientsForConcern = (concern: string) => {
  return ingredientsDatabase.filter(ingredient => 
    ingredient.concerns.includes(concern)
  );
};