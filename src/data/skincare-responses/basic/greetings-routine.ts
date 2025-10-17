import { type ManualResponse } from '../types';

export const greetingResponses: ManualResponse[] = [
  {
    id: 'greeting_general',
    keywords: ['hai', 'halo', 'hello', 'hi', 'selamat', 'pagi', 'siang', 'malam', 'hei'],
    priority: 10,
    response: `Hai! 👋 Senang bisa bantuin kamu dengan skincare! Saya Noya, AI konsultan skincare Indonesia yang siap kasih saran terbaik.

🌟 **Apa yang bisa saya bantuin:**
• Routine skincare sesuai jenis kulit
• Rekomendasi produk lokal & terjangkau
• Solusi masalah kulit spesifik
• Tips perawatan sehari-hari

Ceritain aja kondisi kulit kamu atau tanyakan apa yang mau diketahui! 😊`,
    category: 'basic',
    tags: ['greeting', 'introduction']
  },
  {
    id: 'greeting_skincare',
    keywords: ['hai noya', 'halo noya', 'hello noya', 'noya'],
    priority: 15,
    response: `Halo! 👋 Aku Noya, konsultan skincare kamu! 

Senang banget bisa ketemu dan bantuin kamu mencapai healthy skin goals! ✨

🎯 **Mau mulai dari mana?**
• "Routine untuk pemula" 
• "Masalah jerawat"
• "Produk budget 100rb"
• "Kulit kering/berminyak"

Let's glow together! 💫`,
    category: 'basic',
    tags: ['greeting', 'personalized']
  },
  {
    id: 'greeting_help',
    keywords: ['bantu', 'bantuin', 'tolong', 'help', 'gimana', 'bingung'],
    priority: 12,
    response: `Tenang, aku di sini untuk bantuin kamu! 🤗

🎯 **Ceritain aja:**
• Jenis kulit kamu apa?
• Masalah kulit yang lagi dialami?
• Budget yang dimiliki?
• Produk yang sudah pernah dicoba?

Semakin detail cerita kamu, semakin tepat saran yang bisa aku kasih! 💡

Atau kalo bingung mau tanya apa, coba mulai dari "routine dasar" atau "kulit saya [jenis kulit]" ya! 😊`,
    category: 'basic',
    tags: ['help', 'guidance']
  }
];

export const routineResponses: ManualResponse[] = [
  {
    id: 'routine_basic',
    keywords: ['routine', 'rutin', 'step', 'langkah', 'cara perawatan'],
    priority: 10,
    response: `✨ **ROUTINE SKINCARE DASAR:**

🌅 **PAGI (AM):**
1. Cleanser (pembersih wajah)
2. Toner (opsional)
3. Serum (Vitamin C)
4. Moisturizer
5. **SPF 30+ (WAJIB!)**

🌙 **MALAM (PM):**
1. Double cleansing (micellar + cleanser)
2. Toner
3. Treatment serum (BHA/retinol)
4. Night moisturizer

💡 **Pro Tips:**
• Start simple, konsisten lebih penting dari banyak produk
• Introduce produk baru satu per satu
• Tunggu 2-4 minggu untuk lihat hasil
• Always patch test!

Mau routine spesifik untuk jenis kulit tertentu? Ceritain jenis kulit kamu! 😊`,
    category: 'basic',
    tags: ['routine', 'basic', 'steps']
  },
  {
    id: 'routine_pemula',
    keywords: ['pemula', 'mulai', 'start', 'awal', 'newbie'],
    priority: 12,
    response: `🌱 **ROUTINE UNTUK PEMULA:**

**Minggu 1-2: Basic Trio**
• Cleanser gentle (Wardah/Cetaphil)
• Moisturizer (Nivea/Emina)  
• SPF (Azarine/Wardah)

**Minggu 3-4: Tambah Toner**
• Hydrating toner (Hada Labo/Some By Mi)

**Minggu 5+: Serum Pertama**
• Niacinamide untuk pemula (Good Molecules/Somethinc)

🎯 **Budget Pemula: ~150-200rb**

⚠️ **Yang HARUS dihindari pemula:**
• Jangan langsung pakai banyak produk
• Hindari strong actives (retinol, high % acids)
• Jangan ganti semua produk sekaligus

Slow and steady wins the race! 🐢✨`,
    category: 'basic',
    tags: ['routine', 'beginner', 'simple']
  }
];