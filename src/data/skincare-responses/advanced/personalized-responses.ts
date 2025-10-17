import { type ManualResponse } from '../types';

export const personalizedGreetingResponses: ManualResponse[] = [
  {
    id: 'new_user_welcome',
    keywords: ['pertama kali', 'baru', 'first time', 'belum pernah', 'pemula banget'],
    priority: 20,
    response: `Selamat datang di Noya! 🌟 Excited banget bisa bantuin skincare journey kamu yang baru dimulai!

🎯 **Let's get to know your skin better:**

Untuk kasih saran yang paling tepat, ceritain ke aku:

**📋 Quick Skin Assessment:**
1. **Jenis kulit:** Normal / Kering / Berminyak / Kombinasi / Sensitif?
2. **Masalah utama:** Jerawat / Flek hitam / Pori besar / Kusam / Lainnya?
3. **Usia:** Teens / 20an / 30an / 40+ ?
4. **Budget range:** <100rb / 100-300rb / 300-500rb / >500rb?
5. **Experience:** Belum pernah skincare / Pernah coba beberapa produk?

**💡 Atau kalau mau simple, coba ketik:**
• "Kulit saya [jenis kulit] dan [masalah utama]"
• "Routine untuk [usia] tahun budget [jumlah]"
• "Pemula banget, mulai dari mana?"

Semakin detail info yang kamu kasih, semakin personal advice yang bisa aku berikan! 😊✨`,
    category: 'basic',
    tags: ['new-user', 'assessment', 'personalized'],
    conditions: {
      concerns: ['beginner']
    }
  },
  {
    id: 'returning_user_check_in',
    keywords: ['update', 'progress', 'hasil', 'perkembangan', 'routine udah jalan', 'gimana ya'],
    priority: 18,
    response: `Hai again! 👋 Senang banget bisa check-in sama kamu!

📈 **Let's track your skincare progress:**

**🔍 Update Check:**
• **Routine sekarang:** Pakai produk apa aja dan berapa lama?
• **Progress:** Ada improvement yang kamu notice?
• **Challenges:** Ada kendala atau side effects?
• **Goals:** Target skincare yang mau dicapai selanjutnya?

**💫 Popular check-in topics:**
• "Routine udah 2 minggu, hasilnya..."
• "Produk X cocok, tapi masih ada..."
• "Mau upgrade routine, next step apa?"
• "Budget naik, boleh coba produk..."

**🎯 Quick Help:**
• **Troubleshooting:** "Kenapa jerawat tambah banyak?"
• **Upgrading:** "Mau tambah serum, yang mana?"
• **Seasonal:** "Musim hujan, adjust routine gimana?"

Ceritain aja perkembangan skincare kamu! Aku siap bantu optimize routine untuk hasil yang lebih maksimal! 🌟`,
    category: 'basic',
    tags: ['returning-user', 'progress-tracking', 'optimization']
  }
];

export const contextAwareResponses: ManualResponse[] = [
  {
    id: 'routine_builder_start',
    keywords: ['mau mulai routine', 'bikin routine', 'routine baru', 'mulai skincare', 'build routine'],
    priority: 19,
    response: `Perfect timing! Mari kita build routine yang pas banget untuk kamu! 🎯✨

**🏗️ Routine Builder - Step 1:**

Sebelum kita mulai, aku perlu tau beberapa hal:

**💭 Tell me about yourself:**
1. **Skin type:** Setelah bangun tidur, kulit kamu terasa gimana? (berminyak/kencang/normal)
2. **Main concern:** Apa 1-2 masalah kulit yang paling ingin diatasi?
3. **Lifestyle:** Seberapa sibuk? (Simple routine / Ada waktu buat multi-step?)
4. **Budget preference:** Mau investasi berapa per bulan untuk skincare?

**🎪 Quick Options:**
• "Routine simple 3 step untuk pemula"
• "Korean skincare 7-10 step"
• "Budget-friendly routine"
• "Routine untuk kulit [jenis] dengan [masalah]"

**⏱️ Time Investment:**
• **Basic (5 menit):** Cleanser + Moisturizer + Sunscreen
• **Standard (10 menit):** + Toner + Serum
• **Comprehensive (15+ menit):** + Multiple serums + Treatments

Pilih yang mana? Atau ceritain preferensi kamu biar aku buatkan routine yang perfect! 🌟`,
    category: 'basic',
    tags: ['routine-builder', 'personalization', 'step-by-step']
  },
  {
    id: 'problem_solver_acne',
    keywords: ['jerawat parah', 'jerawat banyak', 'breakout terus', 'jerawat gak sembuh', 'acne severe'],
    priority: 17,
    response: `I hear you! Jerawat yang persistent bisa frustrating banget 😔 Tapi jangan worry, ada banyak cara untuk tackle this! 💪

**🔍 Let's analyze your acne pattern:**

**📊 Acne Assessment:**
1. **Type:** Whitehead / Blackhead / Papule (merah) / Cystic (besar dalam)?
2. **Location:** T-zone / Pipi / Jawline / Dahi / All over?
3. **Timing:** Hormonal (sebelum menstruasi) / Random / Stress-triggered?
4. **Duration:** Berapa lama udah mengalami? Makin parah atau stabil?
5. **Current routine:** Pakai produk anti-acne apa sekarang?

**🎯 Instant Help Based on Type:**
• **"Jerawat hormonal"** → Spironolactone, retinoid, gentle routine
• **"Jerawat komedo"** → BHA, clay mask, oil cleansing
• **"Jerawat meradang"** → Benzoyl peroxide, niacinamide, anti-inflammatory
• **"Jerawat cystic"** → Dermatologist, oral medication consideration

**⚡ Quick Actions:**
• **Emergency:** "Jerawat mau event besok, gimana?"
• **Routine:** "Routine anti-acne lengkap"
• **Products:** "Produk lokal untuk jerawat"
• **Lifestyle:** "Diet dan lifestyle untuk acne"

Ceritain detail kondisi jerawat kamu biar bisa kasih solusi yang paling tepat! 🎯`,
    category: 'problems',
    tags: ['acne-analysis', 'problem-solving', 'assessment']
  },
  {
    id: 'product_recommendation_smart',
    keywords: ['rekomendasi produk', 'produk bagus', 'mau coba produk', 'suggest produk', 'produk terbaik'],
    priority: 16,
    response: `Siap bantu cariin produk yang perfect untuk kamu! 🛍️✨

**🎯 Smart Product Finder:**

Biar rekomendasinya on-point, kasih tau aku:

**🔍 Product Criteria:**
1. **Category:** Cleanser / Toner / Serum / Moisturizer / Sunscreen / Treatment?
2. **Skin type & concern:** Untuk jenis kulit dan masalah apa?
3. **Budget range:** Berapa budget yang comfortable?
4. **Brand preference:** Local / K-beauty / International / No preference?
5. **Ingredients:** Ada yang specifically mau cari atau avoid?

**⚡ Quick Recommendations:**
• **"Produk holy grail under 100rb"**
• **"Serum untuk [concern] budget [amount]"**
• **"Routine lengkap kulit [type] 200rb"**
• **"Produk viral yang worth it"**
• **"Dupe produk mahal yang bagus"**

**🏆 Popular Categories:**
• **Beginner-friendly:** Gentle, basic, affordable
• **K-beauty favorites:** Trending, innovative formulas
• **Local heroes:** Wardah, Somethinc, Avoskin, etc.
• **Luxury dupes:** High-end performance, affordable price

**💡 Pro tip:** Makin specific request kamu, makin targeted rekomendasinya! 

What are you looking for today? 🤔`,
    category: 'products',
    tags: ['product-finder', 'recommendations', 'personalized-shopping']
  }
];

export const followUpResponses: ManualResponse[] = [
  {
    id: 'follow_up_routine_success',
    keywords: ['routine berhasil', 'kulit membaik', 'hasil bagus', 'progress positif', 'skincare working'],
    priority: 15,
    response: `OMG yes! 🎉 So happy to hear your skincare journey is going well! 

**🌟 Amazing progress! Let's keep the momentum:**

**🚀 Next Level Upgrades:**
Since your current routine is working, here are some enhancement options:

1. **Add targeted treatments:**
   • **Anti-aging:** Retinol, peptides, vitamin C
   • **Brightening:** Arbutin, kojic acid, alpha arbutin
   • **Texture:** AHA/BHA for smoother skin
   • **Hydration boost:** Hyaluronic acid, ceramides

2. **Seasonal adjustments:**
   • **Hot weather:** Lighter textures, more SPF
   • **AC rooms:** Extra hydration, humidifier
   • **Stress periods:** Calming ingredients, simplified routine

3. **Advanced techniques:**
   • **Layering serums:** How to combine actives safely
   • **Weekly treatments:** Masks, exfoliation schedule
   • **Professional treatments:** When to consider facials

**💭 Questions for you:**
• What specific results do you want to improve further?
• Any new concerns that have come up?
• Ready to try more advanced ingredients?
• Want to maintain current routine or upgrade?

Keep up the great work! Consistency is key! ✨`,
    category: 'basic',
    tags: ['success-follow-up', 'routine-upgrade', 'maintenance']
  },
  {
    id: 'follow_up_routine_issues',
    keywords: ['routine gak cocok', 'breakout makin parah', 'iritasi', 'kulit makin buruk', 'side effects'],
    priority: 17,
    response: `Oh no! 😔 I'm sorry to hear you're experiencing issues. Let's troubleshoot this together! 💪

**🔍 Problem Diagnosis:**

First, let's figure out what's going wrong:

**📋 Troubleshooting Checklist:**
1. **Timeline:** Kapan mulai notice issues? Setelah produk mana?
2. **Symptoms:** Jerawat baru / Kemerahan / Gatal / Kering / Berminyak berlebihan?
3. **Products:** Produk apa aja yang baru ditambahkan recently?
4. **Frequency:** Pakai produk berapa sering? Daily/alternate days?
5. **Other factors:** Stress, diet changes, hormonal changes?

**⚡ Quick Solutions:**

**If BREAKOUTS:**
• **Purging vs Breaking out:** Purging = same areas, 4-6 weeks. Breaking out = new areas, immediate
• **Action:** Reduce frequency, simplify routine, check comedogenic ingredients

**If IRRITATION:**
• **Over-exfoliation signs:** Redness, burning, tight feeling
• **Action:** Stop actives, focus on repair (ceramides, soothing ingredients)

**If DRYNESS:**
• **Barrier damage:** Too many actives, harsh cleansing
• **Action:** Add gentle moisturizer, reduce cleansing frequency

**🆘 Emergency Protocol:**
• Stop all new products
• Go back to basic: gentle cleanser + simple moisturizer + sunscreen
• Wait 1-2 weeks for skin to calm down

Tell me exactly what you're experiencing and we'll fix this! 🌿`,
    category: 'basic',
    tags: ['troubleshooting', 'problem-solving', 'routine-adjustment']
  }
];