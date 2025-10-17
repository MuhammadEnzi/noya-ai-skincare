import { type ManualResponse } from '../types';

export const sensitiveSkincareResponses: ManualResponse[] = [
  {
    id: 'sensitive_skin_care',
    keywords: ['kulit sensitif', 'sensitive skin', 'mudah iritasi', 'kemerahan', 'perih', 'gatal-gatal'],
    priority: 13,
    response: `Kulit sensitif butuh extra gentle care! Let's heal together! 🤗💕

🌸 **TANDA-TANDA KULIT SENSITIF:**
• Mudah kemerahan/iritasi
• Perih pakai produk tertentu
• Ruam/gatal setelah skincare
• Reaksi terhadap parfum/pewangi

✅ **SKINCARE ROUTINE AMAN:**

**GENTLE CLEANSER:**
• Cetaphil Gentle Skin Cleanser
• La Roche-Posay Toleriane Caring Wash
• Avene Gentle Milk Cleanser
• **Hindari:** Foam cleanser, scrub

**SOOTHING TONER:**
• Avene Thermal Spring Water
• La Roche-Posay Thermal Water
• **Hindari:** Alkohol, essential oils

**GENTLE MOISTURIZER:**
• Cetaphil Daily Facial Moisturizer
• Aveeno Ultra-Calming Daily Moisturizer
• **Cari:** Ceramide, niacinamide

**MINERAL SUNSCREEN:**
• Zinc oxide/titanium dioxide only
• Hindari chemical sunscreen
• Fragrance-free wajib!

🚫 **INGREDIENTS TO AVOID:**
• Fragrance/parfum
• Essential oils (lavender, tea tree)
• High concentration acids (>2%)
• Retinol (start very slow)
• Denatured alcohol

💡 **TIPS EXTRA:**
• **Patch test** 48 jam minimum
• **One new product** per 2-3 minggu
• **Cool water** untuk cuci muka
• **Pat dry** jangan gosok handuk
• **Humidifier** di kamar tidur

Kondisi kulit sensitif kamu gimana? Biar bisa kasih saran yang lebih specific! 🌿`,
    category: 'problems',
    tags: ['sensitive', 'gentle', 'irritation']
  },
  {
    id: 'rosacea_care',
    keywords: ['rosacea', 'muka merah', 'kemerahan persisten', 'papule pustule', 'flushing'],
    priority: 12,
    response: `Rosacea butuh perawatan khusus dan konsistensi! Don't worry, manageable kok! 🌹

🌡️ **TENTANG ROSACEA:**
• Chronic inflammatory skin condition
• Kemerahan persisten di pipi/hidung
• Bisa ada papule (benjolan kecil)
• Triggered oleh faktor tertentu

✅ **SKINCARE ROUTINE:**

**GENTLE CLEANSING:**
• **Lukewarm water** only
• **Cream cleanser** (Cetaphil, CeraVe)
• **Pat dry** dengan handuk lembut
• **2x sehari** max

**CALMING TREATMENT:**
• **Niacinamide 5%** (anti-inflammatory)
• **Azelaic acid** (Skinoren gel)
• **Green tea extract** (soothing)
• **Centella asiatica** (calming)

**GENTLE MOISTURIZING:**
• **Barrier repair** ceramide cream
• **Hyaluronic acid** untuk hydration
• **Avoid:** fragranced products

**MINERAL SUNSCREEN:**
• **SPF 30+** daily
• **Zinc oxide** based
• **Reapply** siang hari

🚫 **TRIGGERS TO AVOID:**
• **Spicy food** 🌶️
• **Hot drinks** ☕
• **Extreme temperatures**
• **Stress** berlebihan
• **Alcohol** (minuman)
• **Harsh skincare** ingredients

🧴 **HINDARI INGREDIENTS:**
• Retinoid (terlalu irritating)
• High % acids
• Menthol/peppermint
• Witch hazel
• Essential oils

💡 **LIFESTYLE TIPS:**
• **SPF daily** (UV major trigger)
• **Cool compress** saat flare-up
• **Stress management** penting
• **Food diary** untuk track triggers

Udah konsultasi dermatologist belum? Rosacea sometimes butuh prescription treatment! 👩‍⚕️`,
    category: 'problems',
    tags: ['rosacea', 'redness', 'inflammatory']
  }
];

export const melasmaHyperpigmentationResponses: ManualResponse[] = [
  {
    id: 'melasma_treatment',
    keywords: ['melasma', 'flek hitam', 'hiperpigmentasi', 'bercak gelap', 'pregnancy mask'],
    priority: 13,
    response: `Melasma challenging tapi definitely treatable! Butuh patience & consistency! 💪✨

🔍 **TENTANG MELASMA:**
• Hyperpigmentation hormonal
• Triggered: pregnancy, birth control, sun
• Bentuk: bercak coklat/abu-abu
• Lokasi: pipi, dahi, hidung, bibir atas

🌟 **TREATMENT ROUTINE:**

**MORNING:**
• **Gentle cleanser**
• **Vitamin C serum** (brightening)
• **Niacinamide** (melanin inhibitor)
• **Moisturizer** dengan SPF
• **Sunscreen** SPF 50+ (crucial!)

**NIGHT:**
• **Double cleansing**
• **Hydroquinone 2%** (skin lightening)
• **Tretinoin 0.025%** (cell turnover)
• **Heavy moisturizer** (prevent irritation)

**WEEKLY:**
• **Kojic acid** mask 1-2x
• **Gentle AHA** (mandelic acid)

🏆 **KEY INGREDIENTS:**

**MELANIN INHIBITORS:**
• **Hydroquinone** (gold standard)
• **Kojic acid** (natural alternative)
• **Arbutin** (gentle whitening)
• **Vitamin C** (antioxidant)

**CELL TURNOVER:**
• **Tretinoin** (prescription)
• **Retinol** (OTC alternative)
• **AHA** (gentle exfoliation)

☀️ **SUN PROTECTION (SUPER IMPORTANT!):**
• **SPF 50+** broad spectrum
• **Reapply** every 2-3 jam
• **Physical barrier** (hat, umbrella)
• **Avoid** peak sun 10am-4pm

⚠️ **CAUTION:**
• **Start slow** dengan active ingredients
• **Expect purging** first 4-6 weeks
• **Monitor irritation** carefully
• **Results** butuh 3-6 bulan

💡 **MELASMA-FRIENDLY PRODUCTS:**
• **Local:** Erha Acne Care
• **International:** Olay Regenerist, Neutrogena Rapid Tone Repair
• **Prescription:** konsultasi dokter

⚠️ **Melasma often butuh combination therapy + dermatologist guidance untuk optimal results!**

Melasma kamu udah berapa lama? Dan triggered by apa? 🤔`,
    category: 'problems',
    tags: ['melasma', 'hyperpigmentation', 'hormonal']
  }
];

export const poreBlackheadResponses: ManualResponse[] = [
  {
    id: 'large_pores_treatment',
    keywords: ['pori-pori besar', 'large pores', 'pori membesar', 'komedo terbuka'],
    priority: 11,
    response: `Pori besar bisa diminimalkan appearance-nya! Genetic tapi bisa dimanage! 🎯

🔬 **TENTANG PORI-PORI:**
• **Size genetic** - gak bisa hilang permanent
• **Appear larger** kalau tersumbat
• **Oily skin** = pori lebih visible
• **Aging** = loss elasticity

✨ **ROUTINE UNTUK MINIMIZE PORES:**

**DAILY CLEANSING:**
• **Oil cleanser** first (dissolve sebum)
• **Gentle foaming** cleanser second
• **Lukewarm water** (hot water = enlarged pores)

**EXFOLIATION (2-3x/week):**
• **BHA (Salicylic acid)** - penetrate pores
• **AHA (Glycolic)** - surface exfoliation
• **Start 1x/week** gradually increase

**PORE-MINIMIZING SERUMS:**
• **Niacinamide 10%** (regulate sebum)
• **Retinol** (improve texture)
• **Vitamin C** (antioxidant protection)

**HYDRATION:**
• **Hyaluronic acid** (plump skin)
• **Lightweight moisturizer** (jangan skip!)

🌟 **WEEKLY TREATMENTS:**

**CLAY MASK:**
• **Bentonite/kaolin** clay
• **Draws out impurities**
• **10-15 minutes** only

**PORE STRIPS (occasionally):**
• **Max 1x/week**
• **Steam face** first
• **Follow with pore serum**

🏆 **PRODUCT RECOMMENDATIONS:**

**BUDGET:**
• **The Ordinary Niacinamide + Zinc**
• **Innisfree Super Volcanic Pore Clay Mask**
• **Hada Labo Shirojyun Lotion**

**MID-RANGE:**
• **Paula's Choice BHA Liquid**
• **Drunk Elephant A-Passioni Retinol**
• **Kiehl's Rare Earth Pore Refining Tonic**

💡 **PROFESSIONAL TREATMENTS:**
• **Chemical peels** (dermatologist)
• **Microneedling** (collagen stimulation)
• **Laser resurfacing** (advanced option)

⚠️ **HINDARI:**
• **Over-exfoliating** (bikin pori makin visible)
• **Harsh scrubbing** (damage skin barrier)
• **Oil-heavy products** (clog pores)

Remember: **consistent routine** > expensive single product! 

Pori besar di area mana yang paling concern? 🎯`,
    category: 'problems',
    tags: ['pores', 'blackheads', 'sebum-control']
  },
  {
    id: 'blackhead_removal',
    keywords: ['komedo hitam', 'blackhead', 'hidung komedo', 'pori tersumbat', 'strawberry nose'],
    priority: 12,
    response: `Komedo hitam stubborn banget! Tapi dengan technique yang tepat bisa diminimalkan! 🖤➡️✨

🔍 **WHAT ARE BLACKHEADS:**
• **Clogged pores** dengan oil + dead skin
• **Oxidized** (makanya hitam)
• **Most common:** hidung, dagu, dahi
• **Genetic + oily skin** prone

🎯 **EFFECTIVE BLACKHEAD ROUTINE:**

**STEP 1: GENTLE CLEANSING**
• **Oil cleanser** (dissolve sebaceous plugs)
• **Foam cleanser** (remove residue)
• **Warm water** open pores

**STEP 2: CHEMICAL EXFOLIATION**
• **BHA (Salicylic Acid)** - penetrate oil-clogged pores
• **Start 1x/week** → gradually increase
• **Leave on** (jangan rinse)

**STEP 3: CLAY MASK (2x/week)**
• **Bentonite/Charcoal** mask
• **10-15 minutes** max
• **Focus on T-zone**

**STEP 4: PORE CARE**
• **Niacinamide** regulate sebum
• **Retinol** improve cell turnover
• **Don't skip moisturizer!**

🏆 **BEST PRODUCTS FOR BLACKHEADS:**

**BHA PRODUCTS:**
• **Paula's Choice 2% BHA** (HG!)
• **COSRX BHA Blackhead Power Liquid**
• **The Ordinary Salicylic Acid 2%**

**CLAY MASKS:**
• **Innisfree Super Volcanic Pore Clay**
• **Freeman Charcoal & Black Sugar**
• **The Body Shop Himalayan Charcoal**

**OIL CLEANSERS:**
• **DHC Deep Cleansing Oil**
• **Banila Co Clean It Zero**
• **Hada Labo Cleansing Oil**

⚠️ **DON'T DO THIS:**
• **Manual extraction** without proper tools
• **Daily pore strips** (damage skin)
• **Harsh scrubbing** (inflame pores)
• **Squeeze dengan tangan** (infection risk)

💡 **PRO TIPS:**
• **Steam face** before treatment
• **Clay mask** after BHA for deep clean
• **Ice cube** after to close pores
• **Sunscreen daily** (prevent oxidation)

🎭 **PROFESSIONAL OPTIONS:**
• **Facial extraction** (monthly)
• **HydraFacial** (deep pore cleaning)
• **Chemical peels** (dermatologist)

**Timeline expectations:** 4-6 weeks consistent use untuk see significant improvement!

Blackhead area mana yang paling stubborn? Hidung, dagu, atau dahi? 🤔`,
    category: 'problems',
    tags: ['blackheads', 'clogged-pores', 'extraction']
  }
];