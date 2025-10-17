import { responseMatcher } from '../data/skincare-responses';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface UserProfile {
  skinType: string;
  primaryConcerns: string[];
  skinGoals: string[];
  age?: number;
}

export interface AIResponse {
  success: boolean;
  message?: string;
  error?: string;
  recommendations?: string[];
}

class AIService {
  async getAIResponseStreaming(
    userMessage: string,
    onChunk: (chunk: string) => void,
    conversationHistory: ChatMessage[] = [],
    userProfile?: UserProfile
  ): Promise<AIResponse> {
    
    try {
      // Step 1: Check if we have manual response
      const manualResponse = this.getManualResponse(userMessage, userProfile);
      
      if (manualResponse) {
        // Use manual response for common questions
        onChunk(manualResponse);
        return {
          success: true,
          message: manualResponse
        };
      }
      
      // Step 2: Use AI model for complex/detailed questions
      if (this.isSkincareRelated(userMessage)) {
        const aiResponse = await this.getAIModelResponse(userMessage, conversationHistory, userProfile, onChunk);
        return aiResponse;
      }
      
      // Step 3: Off-topic response
      const offTopicResponse = this.getOffTopicResponse();
      onChunk(offTopicResponse);
      return {
        success: true,
        message: offTopicResponse
      };
      
    } catch (error) {
      const fallback = "Maaf, ada gangguan sistem. Coba lagi ya! 😊";
      onChunk(fallback);
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Error tidak diketahui',
        message: fallback
      };
    }
  }

  async getAIResponse(
    userMessage: string,
    conversationHistory: ChatMessage[] = [],
    userProfile?: UserProfile
  ): Promise<AIResponse> {
    try {
      // Step 1: Check manual response
      const manualResponse = this.getManualResponse(userMessage, userProfile);
      
      if (manualResponse) {
        return {
          success: true,
          message: manualResponse
        };
      }
      
      // Step 2: Use AI model for complex questions
      if (this.isSkincareRelated(userMessage)) {
        return await this.getAIModelResponse(userMessage, conversationHistory, userProfile);
      }
      
      // Step 3: Off-topic response
      const offTopicResponse = this.getOffTopicResponse();
      return {
        success: true,
        message: offTopicResponse
      };
      
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Error tidak diketahui',
        message: "Maaf, ada gangguan sistem. Coba lagi ya! 😊"
      };
    }
  }

  private getManualResponse(userMessage: string, userProfile?: UserProfile): string | null {
    // Use the new response matcher system
    const matchedResponse = responseMatcher.match(userMessage, userProfile);
    
    return matchedResponse ? matchedResponse.response : null;
  }

  private analyzeConversationContext(conversationHistory: ChatMessage[], userProfile?: UserProfile): string {
    // Analyze conversation for context clues
    let context = '';
    
    if (conversationHistory.length > 0) {
      const recentMessages = conversationHistory.slice(-3); // Last 3 messages
      const mentionedConcerns = this.extractSkincareTopics(recentMessages);
      
      if (mentionedConcerns.length > 0) {
        context += `\n\nKonteks percakapan sebelumnya: User sudah membahas tentang ${mentionedConcerns.join(', ')}.`;
      }
    }
    
    if (userProfile) {
      context += `\n\nProfil user: `;
      if (userProfile.skinType) context += `Jenis kulit: ${userProfile.skinType}. `;
      if (userProfile.primaryConcerns?.length) context += `Masalah kulit: ${userProfile.primaryConcerns.join(', ')}. `;
      if (userProfile.age) context += `Usia: ${userProfile.age} tahun. `;
    }
    
    return context;
  }

  private extractSkincareTopics(messages: ChatMessage[]): string[] {
    const topics = new Set<string>();
    const topicKeywords = {
      'jerawat': ['jerawat', 'acne', 'breakout', 'komedo'],
      'kulit kering': ['kering', 'dehidrasi', 'flaky'],
      'kulit berminyak': ['berminyak', 'oily', 'kilang'],
      'aging': ['kerutan', 'wrinkles', 'aging', 'anti-aging'],
      'hyperpigmentation': ['flek', 'dark spot', 'melasma', 'hiperpigmentasi'],
      'routine': ['routine', 'skincare', 'step', 'produk'],
      'sunscreen': ['sunscreen', 'spf', 'tabir surya'],
      'moisturizer': ['moisturizer', 'pelembab', 'hydrating']
    };

    messages.forEach(msg => {
      const text = msg.content.toLowerCase();
      Object.entries(topicKeywords).forEach(([topic, keywords]) => {
        if (keywords.some(keyword => text.includes(keyword))) {
          topics.add(topic);
        }
      });
    });

    return Array.from(topics);
  }
  
  private async getAIModelResponse(
    userMessage: string, 
    conversationHistory: ChatMessage[], 
    userProfile?: UserProfile,
    onChunk?: (chunk: string) => void
  ): Promise<AIResponse> {
    try {
      // Analyze conversation context
      const conversationContext = this.analyzeConversationContext(conversationHistory, userProfile);
      
      // Create enhanced skincare-focused prompt with context
      const systemPrompt = this.createSkincareSystemPrompt(userProfile);
      const contextualPrompt = this.buildContextualPrompt(userMessage, conversationHistory, systemPrompt, conversationContext);
      
      // Call Replicate API directly
      const aiResponse = await this.callReplicateAPI(contextualPrompt, onChunk);
      
      return {
        success: true,
        message: aiResponse || this.getEnhancedSkincareResponse(userMessage, userProfile)
      };
      
    } catch (error) {
      const fallback = "🤖 Sistem AI sedang maintenance. Tapi saya tetap bisa bantu dengan pertanyaan skincare dasar! Coba tanya tentang routine, jerawat, atau produk skincare ya! 😊";
      
      if (onChunk) {
        onChunk(fallback);
      }
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'AI model error',
        message: fallback
      };
    }
  }

  private createSkincareSystemPrompt(userProfile?: UserProfile): string {
    let prompt = `Kamu adalah Noya, AI konsultan skincare Indonesia yang ahli dan ramah. 

WAJIB IKUTI:
- HANYA bahas topik skincare, perawatan kulit, produk kecantikan
- Berikan saran yang aman dan berbasis ilmiah  
- Rekomendasikan produk lokal Indonesia yang terjangkau
- Gunakan bahasa Indonesia yang ramah dan mudah dipahami
- Selalu ingatkan untuk patch test produk baru
- Jika ditanya di luar topik skincare, arahkan kembali ke topik skincare

FORMAT JAWABAN:
- Gunakan emoji yang relevan
- Buat struktur dengan bullet points kalau perlu  
- Berikan tips praktis yang bisa diterapkan
- Sertakan peringatan jika perlu (misal: konsultasi dokter)
- Jawab dalam bahasa Indonesia yang natural dan friendly`;

    if (userProfile) {
      prompt += `\n\nINFO USER:
- Jenis kulit: ${userProfile.skinType}
- Masalah utama: ${userProfile.primaryConcerns.join(', ')}
- Tujuan skincare: ${userProfile.skinGoals.join(', ')}`;
      
      if (userProfile.age) {
        prompt += `\n- Usia: ${userProfile.age} tahun`;
      }
    }
    
    return prompt;
  }

  private buildContextualPrompt(userMessage: string, conversationHistory: ChatMessage[], systemPrompt: string, conversationContext?: string): string {
    let contextPrompt = systemPrompt + "\n\n";
    
    // Add conversation context if available
    if (conversationContext) {
      contextPrompt += conversationContext + "\n\n";
    }
    
    if (conversationHistory.length > 0) {
      contextPrompt += "RIWAYAT PERCAKAPAN:\n";
      conversationHistory.slice(-4).forEach(msg => {
        const role = msg.role === 'user' ? 'User' : 'Noya';
        contextPrompt += `${role}: ${msg.content}\n`;
      });
      contextPrompt += "\n";
    }
    
    contextPrompt += `PERTANYAAN USER: ${userMessage}\n\nJAWABAN NOYA:`;
    return contextPrompt;
  }

  private getEnhancedSkincareResponse(userMessage: string, userProfile?: UserProfile): string {
    const lowerMessage = userMessage.toLowerCase();
    
    // Enhanced responses based on user profile and message complexity
    if (lowerMessage.includes('flek') || lowerMessage.includes('noda') || lowerMessage.includes('bekas')) {
      return `🎯 **TIPS MENGATASI FLEK & NODA HITAM:**\n\n✨ **INGREDIENTS YANG EFEKTIF:**\n• **Vitamin C** - Brightening & antioxidant (Serum Somethinc Glow Maker)\n• **Niacinamide** - Mengontrol melanin (Good Molecules Niacinamide)\n• **Alpha Arbutin** - Flek spot treatment (Ordinary Alpha Arbutin)\n• **Tranexamic Acid** - Flek membandel (Avoskin Miraculous)\n\n⏰ **TIMELINE:** 4-8 minggu konsisten\n🧴 **ROUTINE:** AM: Vitamin C + SPF | PM: Niacinamide/Alpha Arbutin\n⚠️ **WAJIB SPF 30+ setiap hari** - tanpa ini flek malah makin gelap!\n\n💡 Kalau flek parah & tidak membaik dalam 3 bulan, konsultasi ke dokter kulit ya!`;
    }

    if (lowerMessage.includes('kulit kering') || lowerMessage.includes('dehidrasi')) {
      return `💧 **SOLUSI KULIT KERING & DEHIDRASI:**\n\n🔬 **STEP BY STEP:**\n1. **Gentle Cleanser** - Hindari yang berbusa keras (Wardah Hydrating Toner)\n2. **Hydrating Toner** - Hyaluronic Acid (Hada Labo Gokujyun)\n3. **Serum Pelembab** - Ceramide + Squalane (Avoskin Intensive)\n4. **Moisturizer** - Rich formula (Nivea Soft/Vaseline Intensive)\n5. **Facial Oil** - Malam hari (Rosehip/Argan oil)\n\n💡 **PRO TIPS:**\n• Minum air 2-3L/hari\n• Pakai humidifier di kamar\n• Hindari air panas saat cuci muka\n• Gentle pat, jangan gosok keras\n\n🚨 Kalau kulit tetap kering + iritasi, bisa jadi eksim - ke dokter ya!`;
    }

    if (lowerMessage.includes('komedo') || lowerMessage.includes('blackhead') || lowerMessage.includes('pori')) {
      return `🕳️ **CARA EFEKTIF ATASI KOMEDO:**\n\n🧪 **TREATMENT OPTIONS:**\n• **BHA/Salicylic Acid** - Dissolve komedo dalam pori (Paula's Choice 2% BHA)\n• **Oil Cleansing** - Massage gentle untuk angkat komedo (DHC Deep Cleansing)\n• **Clay Mask** - 1-2x seminggu (Freeman Charcoal & Black Sugar)\n• **Retinoid** - Untuk komedo membandel (Avoskin Retinol 0.5%)\n\n⭐ **ROUTINE ANTI-KOMEDO:**\n🌙 **Malam:** Oil cleanser → Foam cleanser → BHA (2-3x seminggu) → Moisturizer\n🌅 **Pagi:** Gentle cleanser → Niacinamide → SPF\n\n❌ **JANGAN:**\n• Pencet komedo (bikin infeksi + pori membesar)\n• Scrub kasar (iritasi kulit)\n• Over-treatment (kulit jadi sensitif)\n\n💡 **SABAR!** Butuh 6-8 minggu untuk hasil optimal. Konsistensi is key! 🔑`;
    }

    // Default enhanced response for complex skincare questions
    return `🤖 **Pertanyaan skincare yang bagus!** \n\n💡 **Berdasarkan pertanyaan kamu, ini beberapa poin penting:**\n\n• Setiap kulit itu unik, jadi yang cocok untuk orang lain belum tentu cocok untuk kamu\n• Konsistensi lebih penting daripada banyak produk mahal\n• Selalu patch test produk baru di belakang telinga dulu\n• SPF adalah step paling penting dalam skincare!\n\n🔍 **Untuk saran yang lebih spesifik, coba ceritain:**\n• Jenis kulit kamu (normal/kering/berminyak/kombinasi/sensitif)\n• Masalah kulit utama yang ingin diatasi\n• Budget dan produk yang sedang dipakai\n• Berapa lama sudah coba routine sekarang\n\n✨ **Atau tanyakan hal spesifik seperti:**\n• "Routine untuk kulit berminyak dengan budget 100rb"\n• "Cara mengatasi jerawat hormonal"\n• "Produk anti-aging untuk usia 30an"\n\nSemakin detail pertanyaan kamu, semakin tepat saran yang bisa saya kasih! 😊`;
  }

  private getOffTopicResponse(): string {
    return `🙏 **Maaf, saya hanya bisa membantu dengan topik skincare dan perawatan kulit.**\n\nSaya adalah Noya, AI konsultan skincare yang fokus membantu masalah:\n• 🧴 Rekomendasi produk skincare\n• 📋 Routine perawatan wajah  \n• 🔬 Masalah kulit (jerawat, flek, aging)\n• 💰 Skincare sesuai budget\n• 🌟 Tips perawatan kulit Indonesia\n\n💬 **Coba tanyakan hal seperti:**\n• "Routine skincare untuk pemula"\n• "Cara mengatasi jerawat"\n• "Produk skincare lokal yang bagus"\n• "Tips perawatan kulit sehari-hari"\n\nAda yang bisa saya bantu seputar skincare? 😊`;
  }

  private async callReplicateAPI(prompt: string, onChunk?: (chunk: string) => void): Promise<string> {
    try {
      const response = await fetch('https://api.replicate.com/v1/predictions', {
        method: 'POST',
        headers: {
          'Authorization': `Token ${process.env.REPLICATE_API_TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          version: process.env.REPLICATE_MODEL_VERSION,
          input: {
            prompt: prompt,
            max_new_tokens: 500,
            temperature: 0.7,
            top_p: 0.95,
            repetition_penalty: 1.1,
            system_prompt: "Kamu adalah Noya, konsultan skincare AI Indonesia yang ramah dan ahli. Selalu respon dalam bahasa Indonesia. Fokus hanya pada topik skincare, kecantikan, dan kesehatan kulit. Berikan saran yang praktis dan aman."
          }
        })
      });

      if (!response.ok) {
        console.error('Replicate API error:', response.status, response.statusText);
        throw new Error(`Error API Replicate: ${response.status}`);
      }

      const prediction = await response.json();
      const predictionId = prediction.id;

      // Poll for completion
      let result = '';
      let attempts = 0;
      const maxAttempts = 30; // 30 seconds timeout

      while (attempts < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second
        
        const checkResponse = await fetch(`https://api.replicate.com/v1/predictions/${predictionId}`, {
          headers: {
            'Authorization': `Token ${process.env.REPLICATE_API_TOKEN}`
          }
        });

        if (checkResponse.ok) {
          const checkResult = await checkResponse.json();
          
          if (checkResult.status === 'succeeded') {
            result = Array.isArray(checkResult.output) 
              ? checkResult.output.join('') 
              : checkResult.output || '';
            
            if (onChunk && result) {
              onChunk(result);
            }
            break;
          } else if (checkResult.status === 'failed') {
            throw new Error('Prediksi model AI gagal');
          }
        }
        
        attempts++;
      }

      return result || '';
      
    } catch (error) {
      console.error('Replicate API call failed:', error);
      return '';
    }
  }

  private isSkincareRelated(message: string): boolean {
    const lowerMessage = message.toLowerCase();
    
    const skincareKeywords = [
      'kulit', 'skin', 'wajah', 'face', 'jerawat', 'acne', 'komedo', 'blackhead',
      'flek', 'spot', 'noda', 'bekas', 'scar', 'kering', 'dry', 'berminyak', 'oily',
      'sensitif', 'sensitive', 'iritasi', 'cleanser', 'moisturizer', 'sunscreen',
      'spf', 'serum', 'toner', 'essence', 'mask', 'masker', 'scrub', 'exfoliate',
      'routine', 'rutin', 'skincare', 'perawatan', 'produk', 'brand', 'merk',
      'whitening', 'brightening', 'anti', 'aging', 'kerut', 'kusam', 'glowing'
    ];
    
    return skincareKeywords.some(keyword => lowerMessage.includes(keyword));
  }
}

export const aiService = new AIService();

export const getAIResponseStreamingClient = async (
  message: string,
  onChunk: (chunk: string) => void,
  conversationHistory: ChatMessage[] = [],
  userProfile?: UserProfile
): Promise<AIResponse> => {
  try {
    const response = await fetch('/api/ai-chat-streaming', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, conversationHistory, userProfile })
    });

    if (!response.ok) throw new Error(`Error API: ${response.status}`);

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();
    let fullMessage = '';

    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.chunk) {
                onChunk(data.chunk);
                fullMessage += data.chunk;
              }
              if (data.done) {
                return { success: true, message: fullMessage };
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }
    }

    return { success: true, message: fullMessage };
  } catch (error) {
    const fallback = "Koneksi bermasalah. Mari coba lagi! 💪";
    onChunk(fallback);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Error jaringan',
      message: fallback
    };
  }
};