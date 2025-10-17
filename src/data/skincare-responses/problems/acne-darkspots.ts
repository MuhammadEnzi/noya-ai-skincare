import { type ManualResponse } from '../types';

export const acneResponses: ManualResponse[] = [
  {
    id: 'acne_general',
    keywords: ['jerawat', 'bruntusan', 'komedo putih', 'komedo hitam', 'bisul', 'benjolan di muka', 'breakout'],
    priority: 10,
    response: `🔥 **TIPS ANTI-JERAWAT:**

🧪 **INGREDIENTS YANG EFEKTIF:**
• **BHA/Salicylic Acid** - Exfoliate dalam pori
• **Niacinamide** - Kontrol minyak & peradangan  
• **Benzoyl Peroxide** - Antibacterial (spot treatment)
• **Tea Tree Oil** - Natural antibacterial

📋 **ROUTINE ANTI-JERAWAT:**
🌅 AM: Cleanser → Niacinamide → Moisturizer → SPF
🌙 PM: Cleanser → BHA (2-3x/week) → Moisturizer

❌ **JANGAN:**
• Pencet jerawat (bikin bekas & infeksi)
• Over-cleansing (malah produksi minyak berlebih)
• Pakai scrub kasar saat breakout

⚠️ **Sabar ya!** Butuh 6-12 minggu untuk hasil optimal 💪

Jerawat di area spesifik atau hormonal? Ceritain lebih detail!`,
    category: 'problems',
    tags: ['acne', 'treatment', 'ingredients']
  },
  {
    id: 'acne_hormonal',
    keywords: ['jerawat hormonal', 'jerawat saat haid', 'menstruasi', 'haid', 'pms', 'jerawat bulanan', 'jerawat di dagu'],
    priority: 15,
    response: `🌙 **JERAWAT HORMONAL SOLUTIONS:**

🎯 **KARAKTERISTIK:**
• Muncul sebelum/saat haid
• Lokasi: rahang, dagu, leher
• Jenis: cystic, dalam, sakit

💊 **TREATMENT OPTIONS:**
• **Spironolactone** (resep dokter)
• **Retinoid** (Adapalene/Tretinoin)
• **Zinc supplement** (konsultasi dulu)
• **Spearmint tea** (natural anti-androgen)

🌿 **LIFESTYLE TIPS:**
• Diet rendah gula & dairy
• Manage stress (yoga, meditasi)
• Sleep 7-8 jam
• Olahraga teratur

⚠️ **Untuk jerawat hormonal parah, konsultasi ke dokter kulit atau ginekolog ya!**

Sudah coba treatment apa aja sejauh ini?`,
    category: 'problems',
    tags: ['acne', 'hormonal', 'lifestyle']
  }
];

export const darkSpotResponses: ManualResponse[] = [
  {
    id: 'darkspots_general',
    keywords: ['flek', 'noda hitam', 'bekas jerawat', 'bercak hitam', 'kulit belang', 'melasma', 'bekas luka'],
    priority: 10,
    response: `🎯 **MENGATASI FLEK & NODA HITAM:**

✨ **INGREDIENTS YANG EFEKTIF:**
• **Vitamin C** - Brightening & antioxidant
• **Niacinamide** - Mengontrol melanin
• **Alpha Arbutin** - Gentle lightening
• **Kojic Acid** - Tyrosinase inhibitor
• **Tranexamic Acid** - Untuk melasma

📅 **TIMELINE REALISTIS:**
• 4-6 minggu: flek mulai memudar
• 8-12 minggu: hasil signifikan
• 6+ bulan: flek membandel

🧴 **ROUTINE FLEK:**
🌅 AM: Cleanser → Vitamin C → SPF 50+
🌙 PM: Cleanser → Alpha Arbutin/Niacinamide → Moisturizer

🚨 **YANG PALING PENTING:**
• **SPF EVERY DAY** - tanpa ini flek malah makin gelap!
• Sabararrr, jangan expect hasil instant
• Konsisten > produk mahal

Flek di area mana? Sudah berapa lama? 🤔`,
    category: 'problems',
    tags: ['dark-spots', 'pigmentation', 'brightening']
  }
];

export const agingConcernResponses: ManualResponse[] = [
  {
    id: 'aging_fine_lines',
    keywords: ['kerut', 'keriput', 'anti aging', 'garis halus', 'kulit kendur', 'pencegahan penuaan', 'awet muda'],
    priority: 11,
    response: `👵 **ANTI-AGING & FINE LINES:**

🎯 **TYPES OF AGING:**
• **Dynamic lines** - dari ekspresi (crow's feet, frown lines)
• **Static lines** - dari gravity & volume loss
• **Surface texture** - dari sun damage

💉 **GOLD STANDARD INGREDIENTS:**
• **Retinoids** - Stimulate collagen, fastest results
• **Vitamin C** - Antioxidant protection
• **Peptides** - Signal collagen production  
• **Hyaluronic Acid** - Plump & hydrate
• **Sunscreen** - PREVENT further damage

📋 **ANTI-AGING ROUTINE:**
🌅 **AM:** Cleanser → Vitamin C + E → Peptide serum → Moisturizer + SPF 50
🌙 **PM:** Cleanser → Retinol (start 2x/week) → Hydrating serum → Rich night cream

⏰ **REALISTIC TIMELINE:**
• 4-6 weeks: Texture improvement
• 8-12 weeks: Fine lines soften  
• 6+ months: Significant improvement
• 1+ year: Maximum benefits

💰 **BUDGET ANTI-AGING:**
• **Retinol:** CeraVe Resurfacing Retinol Serum
• **Vitamin C:** Somethinc Glow Maker
• **Peptides:** Good Molecules Hyaluronic Acid
• **SPF:** Azarine Hydrasoothe SPF 45

🏥 **WHEN TO CONSIDER PROFESSIONAL:**
• Deep lines resistant to topicals
• Volume loss (fillers)
• Significant sun damage (laser/peels)

Concern utama di area mana? Sudah coba retinoids? 🤔`,
    category: 'problems',
    tags: ['anti-aging', 'fine-lines', 'retinol', 'prevention']
  },
  {
    id: 'aging_sagging',
    keywords: ['kendur', 'kulit kendur', 'kulit turun', 'kulit lembek', 'wajah turun', 'pipi kendur', 'elastisitas kulit'],
    priority: 11,
    response: `📉 **SKIN SAGGING & LOSS OF FIRMNESS:**

🎯 **ROOT CAUSES:**
• **Collagen breakdown** (1% per year after 25)
• **Elastin degradation** 
• **Fat pad displacement**
• **Gravity effects**
• **UV damage accumulation**

💪 **FIRMING INGREDIENTS:**
• **Retinoids** - Collagen stimulation
• **Peptides** - Signal repair & rebuilding
• **Vitamin C** - Collagen synthesis support
• **DMAE** - Firming effects
• **Caffeine** - Temporary tightening

🏋️ **FACE FITNESS ROUTINE:**
• **Facial massage** daily (5-10 menit)
• **Gua sha/jade rolling** 
• **Face yoga exercises**
• **Microcurrent devices** (NuFACE)

🧴 **FIRMING ROUTINE:**
🌅 **AM:** Vitamin C → Peptide serum → Firming moisturizer → SPF
🌙 **PM:** Retinol → Growth factor serum → Rich night cream
**Weekly:** Firming mask + massage

⚠️ **REALISTIC EXPECTATIONS:**
• **Topicals:** 10-20% improvement max
• **Prevention** easier than correction  
• **Professional treatments** for significant sagging
• **Consistency** is absolutely key

🏥 **PROFESSIONAL OPTIONS:**
• **Radiofrequency** (Thermage)
• **Ultrasound therapy** (Ultherapy)  
• **Thread lifts**
• **Surgical facelifts** (severe cases)

💡 **PREVENTION TIPS:**
• Sleep on back (prevent pillow lines)
• Neck care equally important
• Maintain stable weight
• Stay hydrated

Area concern: face, neck, atau eyes? Budget range berapa? 💭`,
    category: 'problems',
    tags: ['sagging', 'firmness', 'collagen', 'professional-treatment']
  }
];