import { type ManualResponse } from '../types';

export const skinTypeResponses: ManualResponse[] = [
  {
    id: 'skintype_oily',
    keywords: ['kulit berminyak', 'minyak berlebih', 'T-zone berminyak', 'kilap', 'wajah berminyak', 'muka berminyak', 'keluarnya minyak'],
    priority: 12,
    response: `🛢️ **KULIT BERMINYAK SOLUTIONS:**

🎯 **KARAKTERISTIK:**
• T-zone kilap dalam 2-3 jam
• Pori-pori besar & mudah komedo
• Makeup mudah luntur
• Tapi jarang kering/kusam!

📋 **ROUTINE KHUSUS OILY SKIN:**
🌅 **AM:** Foaming cleanser → BHA toner → Niacinamide → Gel moisturizer → SPF gel
🌙 **PM:** Oil cleanser → Foam cleanser → Treatment (Retinol/AHA) → Light moisturizer

🧪 **HERO INGREDIENTS:**
• **Niacinamide** (10%) - Kontrol sebum production
• **BHA/Salicylic Acid** - Unclog pores 
• **Clay mask** (2x/week) - Deep cleansing
• **Zinc** - Anti-inflammatory

💡 **COMMON MISTAKES:**
❌ Over-cleansing (malah produksi minyak berlebih)
❌ Skip moisturizer (kulit kompensasi dengan lebih berminyak)
❌ Harsh scrubbing (iritasi = more oil)

✅ **PRO TIPS:**
• Blotting paper > tissue biasa
• Gel/water-based products > cream
• Always double cleanse at night
• Clay mask on T-zone only

Sudah coba skincare apa aja? Masalah utama di area mana? 🤔`,
    category: 'basic',
    tags: ['skin-type', 'oily', 'sebum-control'],
    conditions: {
      skinType: ['oily', 'combination']
    }
  },
  {
    id: 'skintype_dry',
    keywords: ['kulit kering', 'kering banget', 'mengelupas', 'dehidrasi', 'wajah kering', 'muka kering', 'kulit pecah-pecah', 'kasar'],
    priority: 12,
    response: `🏜️ **KULIT KERING INTENSIVE CARE:**

🎯 **TANDA-TANDA:**
• Tight feeling setelah cuci muka
• Flaking/mengelupas
• Fine lines lebih terlihat
• Pori-pori hampir tidak terlihat

💧 **HYDRATION PROTOCOL:**
🌅 **AM:** Gentle cleanser → Hydrating toner → Hyaluronic acid → Rich moisturizer → SPF
🌙 **PM:** Oil cleanser → Gentle cleanser → Essence → Face oil → Night cream

🌊 **MOISTURE HEROES:**
• **Hyaluronic Acid** - Hold 1000x air
• **Ceramides** - Repair skin barrier
• **Squalane** - Lightweight oil
• **Glycerin** - Humectant power
• **Urea/Lactic Acid** - Gentle exfoliation

🛡️ **SKIN BARRIER REPAIR:**
• **Gentle cleanser** (Cetaphil/Vanicream)
• **No fragrance/essential oils**
• **Occlusive at night** (Vaseline/Aquaphor)
• **Humidifier** di kamar

❌ **HINDARI:**
• Foaming cleanser yang harsh
• Alcohol-based toner
• Over-exfoliation 
• Hot water (lukewarm only)

🆘 **EMERGENCY DRY SKIN:**
• Facial oil + moisturizer layering
• Overnight mask 2-3x/week
• Gentle chemical exfoliant 1x/week only

Kulit kering karena cuaca, genetik, atau over-treatment? 💭`,
    category: 'basic',
    tags: ['skin-type', 'dry', 'hydration', 'barrier-repair'],
    conditions: {
      skinType: ['dry', 'sensitive']
    }
  },
  {
    id: 'skintype_sensitive',
    keywords: ['kulit sensitif', 'mudah iritasi', 'kemerahan', 'perih', 'gatal', 'wajah sensitif', 'muka sensitif', 'alergi', 'bruntusan'],
    priority: 13,
    response: `🌸 **SENSITIVE SKIN GENTLE CARE:**

🚨 **RED FLAGS SENSITIF:**
• Reaksi cepat terhadap produk baru
• Redness/kemerahan mudah muncul
• Stinging/burning sensation
• Breakout setelah ganti produk

🕊️ **GENTLE ROUTINE:**
🌅 **AM:** Water only/Micellar → Gentle moisturizer → Mineral SPF
🌙 **PM:** Micellar water → Gentle cleanser → Soothing serum → Rich moisturizer

💚 **SAFE INGREDIENTS:**
• **Centella Asiatica** - Anti-inflammatory
• **Niacinamide** (5% max) - Calming
• **Ceramides** - Barrier protection
• **Allantoin** - Healing
• **Colloidal Oatmeal** - Soothing

❌ **INGREDIENT BLACKLIST:**
• Fragrance/Essential oils
• High % acids (AHA/BHA)
• Retinol (start 0.25% max)
• Denatured alcohol
• SLS dalam cleanser

🧪 **PATCH TEST PROTOCOL:**
1. Test behind ear 24-48 jam
2. Test small area wrist
3. Test small area face
4. Wait 1 week between new products

🆘 **CALMING IRRITATION:**
• Cool compress dengan air
• Gentle moisturizer only
• Skip actives sampai recover
• Consider antihistamine jika parah

🏥 **KAPAN KE DOKTER:**
• Persistent redness > 1 minggu  
• Severe burning/itching
• Blistering atau open wounds
• Suspected allergic reaction

Triggered by produk tertentu atau environment factors? 🤔`,
    category: 'basic',
    tags: ['skin-type', 'sensitive', 'gentle', 'irritation'],
    conditions: {
      skinType: ['sensitive']
    }
  },
  {
    id: 'skintype_combination',
    keywords: ['kulit kombinasi', 'T-zone berminyak', 'pipi kering', 'kombinasi', 'dahi berminyak pipi kering', 'hidung berminyak', 'campuran'],
    priority: 12,
    response: `⚖️ **COMBINATION SKIN BALANCE:**

🎭 **DUAL PERSONALITY:**
• **T-zone (dahi, hidung, dagu):** Berminyak, pori besar
• **Pipi & mata:** Normal ke kering
• Seasonal changes (summer=oily, winter=dry)

🎯 **ZONE TREATMENT APPROACH:**

📍 **T-ZONE ROUTINE:**
• BHA 2-3x/week
• Clay mask weekly
• Oil-free moisturizer
• Mattifying primer

📍 **CHEEK ROUTINE:**  
• Gentle hydrating products
• Rich moisturizer
• Skip strong actives
• Face oil jika perlu

🧴 **SMART PRODUCT CHOICES:**
🌅 **AM:** Gentle cleanser → Hydrating toner → Niacinamide (all face) → Gel moisturizer (T-zone) + Cream moisturizer (cheeks) → SPF
🌙 **PM:** Double cleanse → Treatment by zone → Appropriate moisturizer by zone

💡 **PRO ZONE TIPS:**
• **Multi-masking:** Clay mask T-zone + Hydrating mask cheeks
• **Spot treatment:** Different serums by area
• **Seasonal adjustment:** Summer=focus oil control, Winter=focus hydration
• **Makeup:** Different primers by zone

🌟 **RECOMMENDED PRODUCTS:**
• **Cleanser:** Neutrogena Ultra Gentle
• **Toner:** Hada Labo Gokujyun  
• **Serum:** The Ordinary Niacinamide
• **Moisturizer:** CeraVe PM (light) + Nivea Soft (rich)

Area mana yang paling challenging? T-zone atau cheeks? 🤔`,
    category: 'basic',
    tags: ['skin-type', 'combination', 'zone-treatment', 'balance'],
    conditions: {
      skinType: ['combination']
    }
  }
];

export const ageSpecificResponses: ManualResponse[] = [
  {
    id: 'skincare_teens',
    keywords: ['remaja', '13 tahun', '14 tahun', '15 tahun', '16 tahun', '17 tahun', 'SMA', 'sekolah', 'anak sekolah', 'umur belasan'],
    priority: 14,
    response: `🧒 **SKINCARE UNTUK REMAJA (13-17 tahun):**

🎯 **FOKUS UTAMA TEENS:**
• Basic routine establishment  
• Acne prevention & treatment
• Sun protection habits
• Gentle products only

📱 **SIMPLE TEEN ROUTINE:**
🌅 **AM:** Gentle cleanser → Moisturizer → SPF 30+
🌙 **PM:** Cleanser → Spot treatment (jika jerawat) → Moisturizer

✅ **TEEN-SAFE INGREDIENTS:**
• **Niacinamide** (5-10%) - Safe & effective
• **BHA** (0.5-1%) - Gentle acne treatment
• **Benzoyl Peroxide** (2.5%) - Spot treatment
• **Hyaluronic Acid** - Hydration boost

❌ **AVOID SAAT REMAJA:**
• Retinoids (terlalu kuat)
• High % acids  
• Complex multi-step routine
• Expensive products (coba budget dulu)

💰 **BUDGET REMAJA (~100-150K):**
• **Cleanser:** Wardah Perfect Bright (25K)
• **Moisturizer:** Emina Bright Stuff (18K) 
• **SPF:** Azarine Hydrasoothe (35K)
• **Treatment:** Somethinc Niacinamide (55K)

👥 **PEER PRESSURE REALITY:**
• Jangan ikut trend skincare viral tanpa research
• Slow introduction produk baru
• Konsisten > kompleks
• Skin goals realistis untuk usia

📚 **EDUCATION PENTING:**
• Sunscreen EVERY DAY (prevent aging nanti)
• Jangan pencet jerawat
• Patch test new products
• Hormonal acne is NORMAL

Parents involved dalam skincare routine? Need budget recommendations? 🎒`,
    category: 'basic',
    tags: ['age', 'teens', 'beginner', 'budget', 'acne'],
    conditions: {
      ageRange: [13, 17]
    }
  },
  {
    id: 'skincare_20s',
    keywords: ['20an', '20 tahun', '25 tahun', 'kuliah', 'kerja baru', 'usia 20', 'umur 20an', 'fresh graduate', 'mahasiswa'],
    priority: 13,
    response: `🎓 **SKINCARE ERA 20-AN:**

🌟 **MILESTONE USIA 20an:**
• **Early 20s:** Focus acne & prevention
• **Mid 20s:** Mulai anti-aging gentle  
• **Late 20s:** Establish strong routine

🎯 **SKINCARE GOALS BY AGE:**

**📍 20-23 TAHUN:**
• Acne treatment & prevention
• Sun protection consistent
• Basic hydration
• Gentle exfoliation

**📍 24-26 TAHUN:** 
• First retinoid introduction
• Antioxidant serums
• Eye cream mulai
• Address specific concerns

**📍 27-29 TAHUN:**
• Preventative anti-aging
• Stronger actives
• Professional treatments consideration
• Investment pieces

💼 **LIFESTYLE FACTORS 20an:**
• **Stress kuliah/kerja** = hormonal acne
• **Budget constraints** = smart product choices  
• **Social life** = makeup-friendly routine
• **Inconsistent schedule** = simple routine wins

🧴 **SMART 20s ROUTINE:**
🌅 **AM:** Cleanser → Vitamin C → Moisturizer → SPF 50
🌙 **PM:** Double cleanse → Retinol (2-3x/week) → Moisturizer

💡 **INVESTMENT PRIORITIES:**
1. **SUNSCREEN** (paling penting!)
2. **Gentle retinoid** (Adapalene/Retinol 0.25%)
3. **Good cleanser & moisturizer**
4. **Vitamin C serum**

💰 **BUDGET 20s (~300-500K):**
• Focus 4-5 produk berkualitas
• Drugstore gems + 1-2 investment pieces
• Sample dulu before buying full size

Lagi struggle dengan jerawat hormonal atau mulai concern anti-aging? 🤔`,
    category: 'basic',
    tags: ['age', '20s', 'prevention', 'budget-smart', 'lifestyle'],
    conditions: {
      ageRange: [20, 29]
    }
  },
  {
    id: 'skincare_30s',
    keywords: ['30an', '30 tahun', '35 tahun', 'anti aging', 'kerut', 'garis halus', 'usia 30', 'umur 30an', 'keriput'],
    priority: 13,
    response: `👑 **SKINCARE POWER ERA 30-AN:**

🎯 **REAL TALK 30s:**
• Metabolism melambat = slower skin renewal
• Collagen production menurun 1% per tahun
• Environmental damage mulai tampak
• Hormonal changes (especially women)

⚡ **ACTIVE INGREDIENTS ERA:**
• **Retinoids** - The gold standard aging prevention
• **Peptides** - Collagen boosting
• **Vitamin C** - Antioxidant protection  
• **AHA** - Surface renewal
• **Sunscreen** - NON-NEGOTIABLE

📋 **COMPREHENSIVE 30s ROUTINE:**
🌅 **AM:** 
Cleanser → Vitamin C 15-20% → Peptide serum → Rich moisturizer → SPF 50+

🌙 **PM (Alternate nights):**
Night 1: Cleanser → Retinol/Tretinoin → Moisturizer
Night 2: Cleanser → AHA/BHA → Hydrating serum → Night cream
Night 3: Gentle recovery (moisturizer only)

💅 **TARGETED TREATMENTS:**
• **Eye cream** with caffeine + peptides
• **Neck cream** (jangan lupakan leher!)  
• **Weekly masks** (hydrating + exfoliating)
• **Face massage** tools (gua sha/jade roller)

🏥 **CONSIDER PROFESSIONAL:**
• **Chemical peels** quarterly
• **Microdermabrasion** 
• **LED therapy**
• **Consultation dermatologist** untuk tretinoin

💰 **INVESTMENT MENTALITY:**
• Quality over quantity
• Research-backed ingredients
• Professional-grade products worth it
• Prevention cheaper than correction

🚫 **AVOID 30s MISTAKES:**
• Starting anti-aging too aggressively
• Neglecting neck & hands
• Inconsistent sunscreen
• Sleeping in makeup (EVER!)

Current biggest concern: fine lines, dark spots, atau texture? 🎯`,
    category: 'basic',
    tags: ['age', '30s', 'anti-aging', 'investment', 'professional'],
    conditions: {
      ageRange: [30, 39]
    }
  }
];