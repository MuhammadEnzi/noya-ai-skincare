import { type ManualResponse } from '../types';

export const budgetProductResponses: ManualResponse[] = [
  {
    id: 'products_budget_basic',
    keywords: ['produk murah', 'rekomendasi produk', 'budget', 'terjangkau', 'skincare murah', 'produk bagus murah', 'hemat'],
    priority: 10,
    response: `🛍️ **REKOMENDASI PRODUK BUDGET-FRIENDLY:**

💰 **ROUTINE LENGKAP ~200K:**

🧼 **Cleanser (25-35K):**
• Wardah Perfect Bright Foam - Rp 25K
• Cetaphil Gentle Cleanser - Rp 35K
• Hada Labo Gokujyun Foam - Rp 30K

💧 **Moisturizer (15-25K):**
• Emina Bright Stuff - Rp 18K
• Nivea Soft - Rp 15K
• Wardah Hydrating Aloe - Rp 22K

☀️ **Sunscreen (35-50K):**
• Azarine Hydrasoothe SPF45 - Rp 35K
• Wardah UV Shield SPF30 - Rp 40K
• Somethinc Holyshield SPF50 - Rp 45K

⚡ **SERUM STARTER (40-60K):**
• Good Molecules Niacinamide - Rp 45K
• Somethinc Niacinamide - Rp 55K
• Avoskin Miraculous Refining - Rp 60K

Total: ~Rp 200K untuk routine lengkap! 🎯

Budget berapa dan untuk masalah kulit apa? 😊`,
    category: 'products',
    tags: ['budget', 'affordable', 'recommendations']
  },
  {
    id: 'products_local_brands',
    keywords: ['brand lokal', 'produk lokal', 'indonesia', 'brand indonesia', 'wardah', 'somethinc', 'emina', 'avoskin'],
    priority: 12,
    response: `🇮🇩 **BRAND LOKAL INDONESIA TERBAIK:**

🌟 **PREMIUM LOCAL:**
• **Somethinc** - K-beauty inspired, viral serum
• **Avoskin** - Natural ingredients, retinol expert
• **Skintific** - Trending, gentle formulas
• **Base** - Minimalist, effective

💎 **MID-RANGE:**
• **Wardah** - Halal, trusted, affordable
• **Emina** - Young, fun, budget-friendly  
• **Azarine** - Sunscreen specialist
• **Kahf** - Men's skincare pioneer

🌿 **NATURAL/ORGANIC:**
• **Sensatia Botanicals** - Luxury natural
• **Mustika Ratu** - Traditional herbs
• **Zoya Cosmetics** - Halal, natural

💪 **KEUNGGULAN PRODUK LOKAL:**
• Formulasi untuk iklim tropis Indonesia
• Harga lebih terjangkau
• Mudah ditemukan di toko
• Support ekonomi lokal
• Halal certified banyak yang

Brand mana yang mau tau lebih detail? 🤔`,
    category: 'products',
    tags: ['local', 'indonesian', 'brands']
  }
];

export const specificProductResponses: ManualResponse[] = [
  {
    id: 'cleanser_recommendations',
    keywords: ['cleanser', 'pembersih wajah', 'sabun muka', 'facial wash', 'cuci muka', 'pembersih'],
    priority: 10,
    response: `🧼 **CLEANSER RECOMMENDATIONS BY SKIN TYPE:**

🛢️ **OILY SKIN:**
• **Wardah Perfect Bright** (25K) - Foaming, gentle
• **CeraVe Foaming Facial Cleanser** (150K) - Ceramides 
• **Neutrogena Ultra Gentle** (80K) - Daily use
• **Hada Labo Gokujyun Foam** (30K) - Hydrating foam

🏜️ **DRY/SENSITIVE SKIN:**
• **Cetaphil Gentle Skin Cleanser** (150K) - Non-foaming
• **Vanicream Gentle Facial Cleanser** (200K) - Fragrance-free
• **Avène Extremely Gentle Cleanser** (300K) - Thermal water
• **Simple Kind to Skin Refreshing Wash** (50K) - Budget pick

🎭 **COMBINATION SKIN:**
• **Neutrogena Ultra Gentle Daily Cleanser** (80K)
• **La Roche Posay Toleriane Caring Wash** (250K)  
• **Emina Bright Stuff Face Wash** (15K) - Budget
• **Himalaya Purifying Neem** (25K) - Natural

💄 **MAKEUP REMOVAL (First Cleanse):**
• **Micellar Water:** Garnier, Bioderma, Simple
• **Cleansing Oil:** DHC, Hada Labo, Fancl
• **Cleansing Balm:** Heimish, Banila Co Clean It Zero

📋 **CLEANSING RULES:**
• **2x daily max** (over-cleansing = more oil)
• **Lukewarm water** only
• **30-60 seconds** massage
• **Pat dry** gently with clean towel
• **Follow with appropriate routine**

❌ **AVOID IN CLEANSERS:**
• **SLS** for sensitive skin
• **High fragrance** 
• **Scrubbing beads** (harsh micro-tears)
• **High pH** (disrupts acid mantle)

Jenis kulit apa? Budget range berapa? Need double cleansing routine? 🧴`,
    category: 'products',
    tags: ['cleanser', 'recommendations', 'skin-type-specific']
  },
  {
    id: 'moisturizer_recommendations', 
    keywords: ['moisturizer', 'pelembab', 'krim wajah', 'lotion wajah', 'krim pelembab', 'pelembab wajah'],
    priority: 10,
    response: `💧 **MOISTURIZER GUIDE BY SKIN TYPE:**

🛢️ **OILY/ACNE-PRONE:**
• **Emina Bright Stuff Moisturizer** (18K) - Gel texture
• **Wardah Hydrating Aloe Gel** (22K) - Lightweight  
• **CeraVe PM Facial Moisturizing Lotion** (200K) - Ceramides + Niacinamide
• **Neutrogena Oil-Free Moisture Gel** (150K)

🏜️ **DRY SKIN:**
• **Nivea Soft** (15K) - Budget hero
• **CeraVe Daily Moisturizing Lotion** (200K) - Ceramides
• **Aveeno Daily Moisturizing Face Cream** (180K)  
• **Avoskin Intensive Nourishing** (85K) - Local brand

🌸 **SENSITIVE SKIN:**
• **Vanicream Facial Moisturizer** (250K) - Fragrance-free
• **La Roche Posay Toleriane Double Repair** (350K)
• **Avène Tolerance Extreme Emulsion** (400K)
• **Simple Kind to Skin Hydrating** (60K) - Budget

🌙 **NIGHT MOISTURIZERS:**
• **Olay Regenerist Night Recovery Cream** (200K)
• **Pond's Age Miracle** (50K) - Budget anti-aging
• **The Body Shop Vitamin E Night Cream** (300K)
• **Wardah Renew You Night Cream** (40K) - Local

⚡ **SPECIAL FUNCTION:**
• **With SPF:** Wardah UV Shield Day Cream
• **Anti-Aging:** Olay Total Effects, Pond's Age Miracle  
• **Acne-Fighting:** Neutrogena Oil-Free Acne Moisturizer
• **Whitening:** Pond's White Beauty, Wardah White Secret

💡 **MOISTURIZER TIPS:**
• **Apply on damp skin** for better absorption
• **Upward motions** to prevent sagging
• **Don't forget neck** and décolletage  
• **Different day/night** formulas OK
• **Layer if needed** (serum + moisturizer)

🕐 **WHEN TO MOISTURIZE:**
• **Within 3 minutes** after cleansing
• **AM:** Light, with/before SPF
• **PM:** Richer formula OK
• **After treatments** (serums, actives)

Main concerns: hydration, anti-aging, atau oil control? 💭`,
    category: 'products', 
    tags: ['moisturizer', 'hydration', 'skin-type-specific']
  },
  {
    id: 'sunscreen_recommendations',
    keywords: ['sunscreen', 'spf', 'tabir surya', 'pelindung matahari', 'sunblock', 'krim tabir surya'],
    priority: 15,
    response: `☀️ **SUNSCREEN - SKINCARE PALING PENTING:**

🎯 **SPF REQUIREMENTS:**
• **Daily minimum:** SPF 30
• **Beach/outdoor:** SPF 50+  
• **Reapply:** Every 2 hours
• **Amount:** 1/4 tsp untuk wajah (generous!)

🧪 **SUNSCREEN TYPES:**

**⚪ MINERAL (Physical):**
• **Zinc Oxide, Titanium Dioxide**
• **Pros:** Gentle, immediate protection
• **Cons:** White cast, heavier texture
• **Good for:** Sensitive, acne-prone skin

**🧴 CHEMICAL:**  
• **Avobenzone, Octinoxate, Oxybenzone**
• **Pros:** No white cast, lightweight
• **Cons:** Can irritate sensitive skin
• **Good for:** Daily wear, under makeup

🏆 **TOP SUNSCREEN PICKS:**

**💰 BUDGET (30-50K):**
• **Wardah UV Shield SPF 30** (40K) - Local favorite
• **Azarine Hydrasoothe SPF 45** (35K) - No white cast
• **Nivea Sun Face SPF 50** (50K) - Reliable drugstore

**💎 MID-RANGE (60-150K):**
• **Somethinc Holyshield SPF 50** (65K) - Viral local
• **La Roche Posay Anthelios Ultra Cover** (350K) - Gold standard
• **Biore Aqua Rich Watery Essence SPF 50** (100K) - Japanese

**👑 PREMIUM (200K+):**
• **EltaMD UV Clear SPF 46** (600K) - Dermatologist favorite
• **SkinCeuticals Physical Fusion UV Defense** (900K) - Tinted
• **Supergoop! Unseen Sunscreen SPF 40** (800K) - Invisible

🎨 **SPECIAL FEATURES:**
• **Tinted:** La Roche Posay, EltaMD  
• **Matte finish:** Biore, Somethinc
• **Dewy finish:** Azarine, Wardah
• **Sensitive skin:** Mineral sunscreens
• **Under makeup:** Primer-like formulas

📋 **APPLICATION TIPS:**
• **Apply 15-30 minutes** before sun exposure
• **Don't rub vigorously** - pat and spread
• **Reapply over makeup** with powder SPF/spray
• **Year-round use** - even cloudy days
• **Remove properly** with cleanser

❌ **SUNSCREEN MISTAKES:**
• Too little product (most common!)
• Skipping cloudy days
• Not reapplying  
• Missing spots (ears, neck, hands)
• Expired sunscreen

Daily activities mostly indoor atau outdoor? Skin tone light/medium/dark? 🌞`,
    category: 'products',
    tags: ['sunscreen', 'spf', 'protection', 'daily-essential']
  }
];