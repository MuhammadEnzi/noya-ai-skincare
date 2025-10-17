import { type ManualResponse } from '../types';

export const commonQuestionResponses: ManualResponse[] = [
  {
    id: 'skincare_basics',
    keywords: ['skincare itu apa', 'dasar skincare', 'basic skincare', 'skincare pemula', 'cara merawat kulit'],
    priority: 12,
    response: `Skincare itu seni merawat kulit supaya sehat dan glowing! ✨

🎯 **Dasar-dasar Skincare:**

**🌅 PAGI:**
1. **Cleanser** - bersihkan wajah dari minyak malam
2. **Toner** - seimbangkan pH kulit  
3. **Serum** - nutrisi concentrated (Vit C bagus pagi)
4. **Moisturizer** - jaga kelembaban
5. **Sunscreen** - wajib! SPF 30+ minimal

**🌙 MALAM:**
1. **Double cleansing** - makeup remover + cleanser
2. **Toner** - persiapan kulit
3. **Treatment** - serum/retinol/acid
4. **Moisturizer** - repair overnight

💡 **Tips Pemula:**
• Mulai simple: cleanser, moisturizer, sunscreen
• Tambah produk satu-satu tiap 2 minggu
• Patch test dulu sebelum pakai
• Konsisten adalah kunci!

Mau tau detail routine untuk jenis kulit kamu? 😊`,
    category: 'basic',
    tags: ['basics', 'routine', 'beginner']
  },
  {
    id: 'budget_skincare',
    keywords: ['skincare murah', 'budget skincare', 'skincare 100rb', 'skincare mahasiswa', 'produk terjangkau'],
    priority: 11,
    response: `Skincare gak harus mahal kok! Budget 100-200rb udah bisa routine lengkap! 💰✨

🏆 **Rekomendasi Budget-Friendly:**

**CLEANSER (20-40rb):**
• Senka Perfect Whip - gentle foam
• Hada Labo Gokujyun Face Wash
• Wardah Perfect Bright Micellar

**MOISTURIZER (25-50rb):**
• Wardah Hydrating Aloe Vera Gel
• Emina Bright Stuff Moisturizer  
• Hada Labo Shirojyun Lotion

**SUNSCREEN (35-60rb):**
• Wardah UV Shield SPF 30
• Emina Sun Protection SPF 30
• Azarine Hydrasoothe Sunscreen

**TREATMENT (40-80rb):**
• Somethinc Niacinamide + Zinc
• The Originote Vitamin C
• Avoskin Miraculous Retinol

💡 **Total budget routine lengkap: 150-250rb** (bisa dipake 2-3 bulan!)

Mau detail routine sesuai jenis kulit kamu? 🤗`,
    category: 'basic',
    tags: ['budget', 'affordable', 'recommendations']
  },
  {
    id: 'skin_type_question',
    keywords: ['jenis kulit', 'cara tau jenis kulit', 'kulit saya apa', 'skin type', 'kulit normal kering berminyak'],
    priority: 13,
    response: `Mengetahui jenis kulit itu penting banget buat pilih produk yang tepat! 🔍

🧐 **Cara Tes Jenis Kulit (Simple Method):**

**1. Cuci muka dengan cleanser gentle**
**2. Tunggu 1 jam tanpa pakai apa-apa**
**3. Perhatikan kondisi kulit:**

🌟 **NORMAL:** 
• Tidak terasa kencang/berminyak
• Pori-pori kecil
• Jarang breakout

💧 **KERING:**
• Terasa kencang/tertarik
• Kulit terlihat kusam
• Jarang berminyak

🛢️ **BERMINYAK:**
• Muka kilang dalam 1 jam
• Pori-pori besar
• Mudah jerawatan

🌗 **KOMBINASI:**
• T-zone (dahi-hidung-dagu) berminyak
• Pipi normal/kering

🔥 **SENSITIF:**
• Mudah kemerahan/iritasi
• Perih pakai produk tertentu

Udah tau jenis kulit kamu? Ceritain ke aku biar bisa kasih routine yang pas! 😊`,
    category: 'basic',
    tags: ['skin-type', 'identification', 'guide']
  },
  {
    id: 'routine_frequency',
    keywords: ['berapa kali skincare', 'skincare sehari berapa kali', 'frekuensi skincare', 'morning evening routine'],
    priority: 10,
    response: `Great question! Frekuensi skincare yang tepat bikin hasil optimal! ⏰

🌅 **ROUTINE PAGI (Daily):**
• Cleanser - setiap hari
• Toner - setiap hari  
• Serum Vitamin C - setiap hari
• Moisturizer - setiap hari
• Sunscreen - WAJIB setiap hari!

🌙 **ROUTINE MALAM (Daily):**
• Double cleansing - setiap hari
• Toner - setiap hari
• Treatment serum - tergantung jenis
• Moisturizer - setiap hari

💊 **TREATMENT FREQUENCY:**
• **Niacinamide** - daily, pagi/malam
• **Vitamin C** - daily, pagi only
• **Retinol** - 2-3x seminggu malam
• **AHA/BHA** - 1-2x seminggu malam
• **Face mask** - 1-2x seminggu

⚠️ **Jangan berlebihan!**
• Over-skincare bisa bikin iritasi
• Kulit butuh waktu adapt (2-4 minggu)
• Less is more, konsistensi > banyak produk

Mau routine schedule detail untuk jenis kulit kamu? 😊`,
    category: 'basic',
    tags: ['frequency', 'schedule', 'routine']
  },
  {
    id: 'product_order',
    keywords: ['urutan skincare', 'order skincare', 'sequence skincare', 'skincare dulu atau sunscreen dulu'],
    priority: 11,
    response: `Urutan skincare itu penting banget! Salah urutan bisa bikin produk gak efektif! 📝

🌅 **URUTAN PAGI:**
1. **Cleanser** - bersihkan sisa malam
2. **Toner** - persiapan kulit
3. **Serum** - dari tekstur tipis ke kental
4. **Eye cream** (optional)
5. **Moisturizer** - seal semua nutrients
6. **Sunscreen** - proteksi terakhir

🌙 **URUTAN MALAM:**
1. **Makeup remover** - kalo pakai makeup
2. **Cleanser** - deep clean
3. **Toner** - refresh & prep
4. **Treatment** - retinol/acid/serum
5. **Eye cream** (optional)
6. **Moisturizer** - overnight repair

💡 **Golden Rule:**
• **Thin to thick** - tekstur tipis dulu
• **pH sensitive** - acid dulu sebelum moisturizer
• **Wait time** - tunggu 5-10 menit antar layer
• **Sunscreen** - selalu yang terakhir pagi

❌ **Jangan mixing:**
• Vitamin C + Retinol (beda waktu)
• AHA/BHA + Retinol (over-exfoliation)

Butuh urutan detail untuk produk spesifik kamu? 🤗`,
    category: 'basic',
    tags: ['order', 'sequence', 'layering']
  }
];