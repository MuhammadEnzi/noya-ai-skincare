// Product database with real skincare products and detailed information

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'cleanser' | 'toner' | 'serum' | 'moisturizer' | 'sunscreen' | 'treatment' | 'mask';
  skinType: string[];
  concerns: string[];
  priceRange: 'budget' | 'mid-range' | 'premium';
  price: {
    min: number;
    max: number;
    currency: 'IDR';
  };
  keyIngredients: string[];
  benefits: string[];
  description: string;
  howToUse: string;
  rating: number;
  reviews: number;
  availability: 'available' | 'limited' | 'out-of-stock';
  shopLinks: {
    shopee?: string;
    tokopedia?: string;
    blibli?: string;
    sociolla?: string;
  };
  image?: string;
}

export const skinCareProducts: Product[] = [
  // CLEANSERS
  {
    id: 'cetaphil-gentle-cleanser',
    name: 'Gentle Skin Cleanser',
    brand: 'Cetaphil',
    category: 'cleanser',
    skinType: ['sensitive', 'dry', 'normal'],
    concerns: ['sensitivity', 'dryness'],
    priceRange: 'budget',
    price: { min: 85000, max: 120000, currency: 'IDR' },
    keyIngredients: ['Glycerin', 'Cetyl Alcohol', 'Stearyl Alcohol'],
    benefits: ['Gentle cleansing', 'Maintains skin barrier', 'Non-comedogenic'],
    description: 'A gentle, non-foaming cleanser that removes dirt and makeup without stripping skin.',
    howToUse: 'Apply to damp skin, massage gently, rinse with lukewarm water.',
    rating: 4.5,
    reviews: 2847,
    availability: 'available',
    shopLinks: {
      shopee: 'https://shopee.co.id/search?keyword=cetaphil%20gentle%20cleanser',
      tokopedia: 'https://www.tokopedia.com/search?st=product&q=cetaphil%20gentle%20cleanser'
    }
  },
  {
    id: 'cosrx-low-ph-cleanser',
    name: 'Low pH Good Morning Gel Cleanser',
    brand: 'COSRX',
    category: 'cleanser',
    skinType: ['oily', 'combination', 'acne-prone'],
    concerns: ['acne', 'excess oil', 'blackheads'],
    priceRange: 'budget',
    price: { min: 95000, max: 135000, currency: 'IDR' },
    keyIngredients: ['Tea Tree Oil', 'BHA (Betaine Salicylate)', 'Saccharomyces Ferment'],
    benefits: ['Controls oil', 'Gentle exfoliation', 'Maintains pH balance'],
    description: 'A mildly acidic cleanser that controls oil while maintaining skin barrier.',
    howToUse: 'Dispense small amount, lather with water, massage face, rinse thoroughly.',
    rating: 4.3,
    reviews: 1923,
    availability: 'available',
    shopLinks: {
      shopee: 'https://shopee.co.id/search?keyword=cosrx%20low%20ph%20cleanser',
      sociolla: 'https://www.sociolla.com/search?q=cosrx%20low%20ph%20cleanser'
    }
  },
  {
    id: 'neutrogena-ultra-gentle-cleanser',
    name: 'Ultra Gentle Daily Cleanser',
    brand: 'Neutrogena',
    category: 'cleanser',
    skinType: ['sensitive', 'normal', 'dry'],
    concerns: ['sensitivity', 'dryness', 'irritation'],
    priceRange: 'budget',
    price: { min: 78000, max: 98000, currency: 'IDR' },
    keyIngredients: ['Glycerin', 'Cocamidopropyl Betaine', 'Sodium Cocoyl Isethionate'],
    benefits: ['Ultra gentle', 'Fragrance-free', 'Soap-free formula'],
    description: 'A dermatologist-recommended gentle cleanser for sensitive skin.',
    howToUse: 'Apply to wet skin, massage gently, rinse with water.',
    rating: 4.2,
    reviews: 1456,
    availability: 'available',
    shopLinks: {
      shopee: 'https://shopee.co.id/search?keyword=neutrogena%20ultra%20gentle',
      tokopedia: 'https://www.tokopedia.com/search?st=product&q=neutrogena%20gentle%20cleanser'
    }
  },
  {
    id: 'aveeno-foaming-cleanser',
    name: 'Daily Moisturizing Foaming Cleanser',
    brand: 'Aveeno',
    category: 'cleanser',
    skinType: ['dry', 'normal', 'sensitive'],
    concerns: ['dryness', 'tight skin', 'flakiness'],
    priceRange: 'mid-range',
    price: { min: 145000, max: 175000, currency: 'IDR' },
    keyIngredients: ['Oat Extract', 'Glycerin', 'Niacinamide'],
    benefits: ['Moisturizing while cleansing', 'Soothes dry skin', 'Non-comedogenic'],
    description: 'A moisturizing foaming cleanser with oat extract for dry, sensitive skin.',
    howToUse: 'Pump foam onto wet face, massage gently, rinse thoroughly.',
    rating: 4.4,
    reviews: 987,
    availability: 'available',
    shopLinks: {
      sociolla: 'https://www.sociolla.com/search?q=aveeno%20foaming%20cleanser',
      blibli: 'https://www.blibli.com/search?s=aveeno%20cleanser'
    }
  },
  {
    id: 'la-roche-posay-toleriane',
    name: 'Toleriane Caring Wash',
    brand: 'La Roche-Posay',
    category: 'cleanser',
    skinType: ['sensitive', 'normal', 'dry'],
    concerns: ['sensitivity', 'irritation', 'redness'],
    priceRange: 'premium',
    price: { min: 285000, max: 320000, currency: 'IDR' },
    keyIngredients: ['Thermal Spring Water', 'Glycerin', 'Niacinamide'],
    benefits: ['Dermatologist tested', 'Reduces sensitivity', 'Allergy tested'],
    description: 'A premium gentle cleanser formulated for sensitive and reactive skin.',
    howToUse: 'Apply to damp skin morning and evening, rinse with lukewarm water.',
    rating: 4.6,
    reviews: 723,
    availability: 'available',
    shopLinks: {
      sociolla: 'https://www.sociolla.com/search?q=la%20roche%20posay%20toleriane',
      blibli: 'https://www.blibli.com/search?s=la%20roche%20posay%20cleanser'
    }
  },
  {
    id: 'innisfree-green-tea-cleanser',
    name: 'Green Tea Foam Cleanser',
    brand: 'Innisfree',
    category: 'cleanser',
    skinType: ['oily', 'combination', 'normal'],
    concerns: ['excess oil', 'enlarged pores', 'environmental damage'],
    priceRange: 'budget',
    price: { min: 89000, max: 115000, currency: 'IDR' },
    keyIngredients: ['Green Tea Extract', 'Amino Acids', 'Glycerin'],
    benefits: ['Antioxidant protection', 'Oil control', 'Refreshing'],
    description: 'A refreshing foam cleanser with Jeju green tea for oily and combination skin.',
    howToUse: 'Lather small amount with water, massage on face, rinse clean.',
    rating: 4.1,
    reviews: 1634,
    availability: 'available',
    shopLinks: {
      shopee: 'https://shopee.co.id/search?keyword=innisfree%20green%20tea%20cleanser',
      sociolla: 'https://www.sociolla.com/search?q=innisfree%20green%20tea%20cleanser'
    }
  },

  // TONERS
  {
    id: 'pixi-glow-tonic',
    name: 'Glow Tonic',
    brand: 'Pixi',
    category: 'toner',
    skinType: ['normal', 'combination', 'oily'],
    concerns: ['dull skin', 'uneven texture', 'large pores'],
    priceRange: 'mid-range',
    price: { min: 180000, max: 220000, currency: 'IDR' },
    keyIngredients: ['Glycolic Acid (5%)', 'Aloe Vera', 'Ginseng'],
    benefits: ['Gentle exfoliation', 'Brightening', 'Smooths texture'],
    description: 'An exfoliating toner with glycolic acid that reveals brighter, smoother skin.',
    howToUse: 'Apply to cotton pad or hands, gently pat onto clean face. Start 2-3x/week.',
    rating: 4.2,
    reviews: 856,
    availability: 'available',
    shopLinks: {
      sociolla: 'https://www.sociolla.com/search?q=pixi%20glow%20tonic',
      blibli: 'https://www.blibli.com/search?s=pixi%20glow%20tonic'
    }
  },

  // SERUMS
  {
    id: 'skintific-niacinamide-serum',
    name: '10% Niacinamide + Zinc PCA Serum',
    brand: 'Skintific',
    category: 'serum',
    skinType: ['oily', 'combination', 'acne-prone'],
    concerns: ['acne', 'enlarged pores', 'excess oil', 'acne scars'],
    priceRange: 'budget',
    price: { min: 89000, max: 110000, currency: 'IDR' },
    keyIngredients: ['Niacinamide (10%)', 'Zinc PCA', 'Hyaluronic Acid'],
    benefits: ['Reduces oil production', 'Minimizes pores', 'Fades acne marks'],
    description: 'High-concentration niacinamide serum for oil control and pore refinement.',
    howToUse: 'Apply 2-3 drops to clean face, morning or evening. Follow with moisturizer.',
    rating: 4.6,
    reviews: 3421,
    availability: 'available',
    shopLinks: {
      shopee: 'https://shopee.co.id/search?keyword=skintific%20niacinamide',
      tokopedia: 'https://www.tokopedia.com/search?st=product&q=skintific%20niacinamide'
    }
  },
  {
    id: 'the-ordinary-hyaluronic-acid',
    name: 'Hyaluronic Acid 2% + B5',
    brand: 'The Ordinary',
    category: 'serum',
    skinType: ['dry', 'normal', 'sensitive'],
    concerns: ['dehydration', 'fine lines', 'dryness'],
    priceRange: 'budget',
    price: { min: 110000, max: 145000, currency: 'IDR' },
    keyIngredients: ['Hyaluronic Acid', 'Vitamin B5', 'Sodium Hyaluronate'],
    benefits: ['Intense hydration', 'Plumps skin', 'Reduces fine lines'],
    description: 'A multi-molecular hyaluronic acid serum for intense hydration.',
    howToUse: 'Apply to damp skin, follow with moisturizer. Use AM and PM.',
    rating: 4.4,
    reviews: 2156,
    availability: 'available',
    shopLinks: {
      sociolla: 'https://www.sociolla.com/search?q=the%20ordinary%20hyaluronic%20acid',
      blibli: 'https://www.blibli.com/search?s=the%20ordinary%20hyaluronic'
    }
  },

  // MOISTURIZERS
  {
    id: 'cetaphil-daily-moisturizer',
    name: 'Daily Oil-Free Facial Moisturizer',
    brand: 'Cetaphil',
    category: 'moisturizer',
    skinType: ['oily', 'combination', 'normal'],
    concerns: ['dehydration', 'oil control'],
    priceRange: 'budget',
    price: { min: 95000, max: 125000, currency: 'IDR' },
    keyIngredients: ['Glycerin', 'Dimethicone', 'Glyceryl Stearate'],
    benefits: ['Oil-free hydration', 'Non-comedogenic', 'Lightweight'],
    description: 'A lightweight, oil-free moisturizer that hydrates without clogging pores.',
    howToUse: 'Apply to clean face and neck morning and evening.',
    rating: 4.3,
    reviews: 1847,
    availability: 'available',
    shopLinks: {
      shopee: 'https://shopee.co.id/search?keyword=cetaphil%20daily%20moisturizer',
      tokopedia: 'https://www.tokopedia.com/search?st=product&q=cetaphil%20moisturizer'
    }
  },

  // SUNSCREENS
  {
    id: 'biore-aqua-rich-sunscreen',
    name: 'Aqua Rich Watery Essence SPF50+',
    brand: 'Biore',
    category: 'sunscreen',
    skinType: ['all'],
    concerns: ['sun protection', 'anti-aging'],
    priceRange: 'budget',
    price: { min: 75000, max: 95000, currency: 'IDR' },
    keyIngredients: ['Zinc Oxide', 'Octinoxate', 'Hyaluronic Acid'],
    benefits: ['Broad spectrum protection', 'Lightweight', 'Water-resistant'],
    description: 'A lightweight, watery sunscreen that absorbs quickly without white cast.',
    howToUse: 'Apply generously 15 minutes before sun exposure. Reapply every 2 hours.',
    rating: 4.5,
    reviews: 4521,
    availability: 'available',
    shopLinks: {
      shopee: 'https://shopee.co.id/search?keyword=biore%20aqua%20rich',
      tokopedia: 'https://www.tokopedia.com/search?st=product&q=biore%20aqua%20rich'
    }
  },

  // PREMIUM OPTIONS
  {
    id: 'sk2-facial-treatment-essence',
    name: 'Facial Treatment Essence',
    brand: 'SK-II',
    category: 'treatment',
    skinType: ['all'],
    concerns: ['anti-aging', 'dull skin', 'fine lines'],
    priceRange: 'premium',
    price: { min: 1800000, max: 2200000, currency: 'IDR' },
    keyIngredients: ['Pitera (90%)', 'Galactomyces Ferment Filtrate'],
    benefits: ['Cell renewal', 'Brightening', 'Anti-aging'],
    description: 'The legendary essence with Pitera for radiant, youthful-looking skin.',
    howToUse: 'Apply to cotton pad, gently pat all over face after cleansing.',
    rating: 4.7,
    reviews: 892,
    availability: 'available',
    shopLinks: {
      sociolla: 'https://www.sociolla.com/search?q=sk-ii%20facial%20treatment%20essence',
      blibli: 'https://www.blibli.com/search?s=sk-ii%20essence'
    }
  }
];

// Product recommendation algorithm
export const getProductRecommendations = (
  skinType: string,
  concerns: string[],
  budget: string,
  category?: string
): Product[] => {
  let filtered = skinCareProducts;

  console.log('🔍 Filter Debug:', { skinType, concerns, budget, category });
  console.log('📦 Total products before filter:', filtered.length);

  // Filter by category if specified
  if (category) {
    filtered = filtered.filter(product => product.category === category);
    console.log(`📋 After category filter (${category}):`, filtered.length);
  }

  // Filter by skin type
  filtered = filtered.filter(product => 
    product.skinType.includes(skinType) || product.skinType.includes('all')
  );
  console.log(`👤 After skin type filter (${skinType}):`, filtered.length);

  // Filter by concerns (with fallback for 'general')
  if (!concerns.includes('general')) {
    const beforeConcern = filtered.length;
    filtered = filtered.filter(product =>
      concerns.some(concern => product.concerns.includes(concern))
    );
    console.log(`💭 After concern filter (${concerns.join(', ')}): ${filtered.length} (was ${beforeConcern})`);
  } else {
    console.log('💭 Skipping concern filter (general)');
  }

  // Filter by budget - Make it more selective
  const budgetFilter: { [key: string]: string[] } = {
    'budget': ['budget'], // Only budget products
    'mid-range': ['mid-range'], // Only mid-range products  
    'premium': ['premium'], // Only premium products
    'budget-friendly': ['budget'], // Alias for budget
    'affordable': ['budget'], // Another alias
  };
  
  if (budgetFilter[budget]) {
    const beforeBudget = filtered.length;
    filtered = filtered.filter(product => 
      budgetFilter[budget].includes(product.priceRange)
    );
    console.log(`💰 After budget filter (${budget}): ${filtered.length} (was ${beforeBudget})`);
  }

  // Sort by rating and reviews
  const sorted = filtered.sort((a, b) => {
    if (b.rating !== a.rating) return b.rating - a.rating;
    return b.reviews - a.reviews;
  }).slice(0, 6);

  console.log('✨ Final products:', sorted.map(p => `${p.name} (${p.priceRange})`));
  
  return sorted;
};