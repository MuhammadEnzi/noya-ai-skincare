"use client";

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import LoadingSpinner from '@/components/LoadingSpinner';
import ProductCard from '@/components/ProductCard';
import { getProductRecommendations, Product, skinCareProducts } from '@/data/products';
import { getAIResponseStreamingClient, type ChatMessage, type UserProfile } from '../../services/aiService';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  typing?: boolean;
  products?: Product[];
  messageType?: 'text' | 'product-recommendation';
}

function ChatPageContent() {
  const searchParams = useSearchParams();
  const fromQuizResults = searchParams.get('from') === 'quiz-results';
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize messages based on context
  useEffect(() => {
    if (fromQuizResults) {
      // Get comprehensive user data for highly personalized welcome message
      const quizData = localStorage.getItem('quizData');
      const userProfile = localStorage.getItem('userProfile');
      const progressEntries = JSON.parse(localStorage.getItem('progressEntries') || '[]');
      
      let welcomeMessage = "";
      
      if (userProfile) {
        const profile = JSON.parse(userProfile);
        const progressCount = progressEntries.length;
        
        welcomeMessage = `Hai ${profile.name}! 🎉 Selamat datang kembali di konsultasi skincare personal kamu! 
        
Aku lihat kamu punya kulit ${profile.skinType} dengan concern utama ${profile.primaryConcerns.join(', ')}. ${progressCount > 0 ? `Keren banget, kamu udah log progress sebanyak ${progressCount} kali! 📊` : ''} 

Aku siap membantu dengan:
✨ Rekomendasi produk Indonesia yang cocok
📋 Routine skincare yang tepat  
🧪 Tips ingredient yang aman
📈 Analisis progress kamu

Ada yang mau kamu tanyakan tentang skincare hari ini? 💫`;
      } else if (quizData) {
        const data = JSON.parse(quizData);
        welcomeMessage = `Hai! Selamat datang di Noya AI! 🎉 
        
Aku lihat kamu baru aja selesai quiz skincare dengan hasil kulit ${data.skinType} dan concern ${data.primaryConcern}. Perfect timing untuk mulai skincare journey yang tepat!

Sebagai AI skincare consultant Indonesia, aku bisa bantu kamu dengan:
🛍️ Produk lokal yang cocok & affordable
📅 Routine yang pas buat iklim Indonesia
💡 Tips ingredient yang aman buat pemula
🎯 Solusi spesifik concern kamu

Yuk tanya apa aja tentang skincare! Aku di sini buat bantu kamu 😊✨`;
      } else {
        welcomeMessage = `Hai! Aku Noya, AI skincare consultant Indonesia! 🇮🇩✨

Aku spesialis bantu kamu dengan:
🌿 Produk skincare Indonesia (Wardah, Somethinc, Azarine, dll)
🌴 Routine yang cocok buat iklim tropis  
💰 Rekomendasi yang ramah di kantong
📚 Edukasi ingredient yang mudah dipahami

Buat saran yang lebih personal, yuk ambil quiz skincare dulu! Atau langsung aja tanya tentang concern kulit kamu 😊

Ada yang bisa aku bantu hari ini?`;
      }
      
      setMessages([{
        id: '1',
        text: welcomeMessage,
        sender: 'ai',
        timestamp: new Date(),
      }]);
    } else {
      const defaultWelcome = `Hai! Aku Noya, AI skincare consultant Indonesia! 🇮🇩✨

Aku spesialis bantu kamu dengan:
🌿 Produk skincare Indonesia (Wardah, Somethinc, Azarine, dll)
🌴 Routine yang cocok buat iklim tropis  
💰 Rekomendasi yang ramah di kantong
📚 Edukasi ingredient yang mudah dipahami

Buat saran yang lebih personal, yuk ambil quiz skincare dulu! Atau langsung aja tanya tentang concern kulit kamu 😊

Ada yang bisa aku bantu hari ini?`;

      setMessages([{
        id: '1',
        text: defaultWelcome,
        sender: 'ai',
        timestamp: new Date(),
      }]);
    }
  }, [fromQuizResults]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Helper function to check if query should show products
  const shouldShowProducts = (query: string): boolean => {
    const productKeywords = ['product', 'recommend', 'suggest', 'cleanser', 'moisturizer', 'serum', 'sunscreen', 'toner'];
    return productKeywords.some(keyword => query.toLowerCase().includes(keyword));
  };

  // Helper function to get product recommendations based on AI context
  const getProductRecommendationFromAI = (query: string, profile?: UserProfile): Product[] => {
    const input = query.toLowerCase();
    
    if (profile) {
      if (input.includes('cleanser')) {
        return getProductRecommendations(profile.skinType, profile.primaryConcerns, 'budget', 'cleanser');
      } else if (input.includes('moisturizer')) {
        return getProductRecommendations(profile.skinType, profile.primaryConcerns, 'budget', 'moisturizer');
      } else if (input.includes('serum')) {
        return getProductRecommendations(profile.skinType, profile.primaryConcerns, 'budget', 'serum');
      } else if (input.includes('sunscreen')) {
        return getProductRecommendations(profile.skinType, profile.primaryConcerns, 'budget', 'sunscreen');
      } else {
        return getProductRecommendations(profile.skinType, profile.primaryConcerns, 'budget');
      }
    } else {
      // Fallback recommendations for users without profile
      if (input.includes('cleanser')) {
        return getProductRecommendations('normal', ['general'], 'budget', 'cleanser');
      } else if (input.includes('moisturizer')) {
        return getProductRecommendations('normal', ['general'], 'budget', 'moisturizer');
      } else {
        return getProductRecommendations('normal', ['general'], 'budget').slice(0, 4);
      }
    }
  };

  // Fallback response generator when AI service fails
  const generateFallbackResponse = (query: string, profile?: UserProfile): { text: string; products?: Product[]; messageType?: 'text' | 'product-recommendation' } => {
    const input = query.toLowerCase();
    
    if (shouldShowProducts(input)) {
      const products = getProductRecommendationFromAI(query, profile);
      return {
        text: `🛍️ Maaf, koneksi AI sedang bermasalah, tapi ini rekomendasi produk yang cocok untuk Anda:\n\n${profile ? `Berdasarkan tipe kulit ${profile.skinType} dan concern ${profile.primaryConcerns.join(', ')}, ` : ''}produk-produk ini sangat direkomendasikan!`,
        products: products,
        messageType: 'product-recommendation'
      };
    }
    
    return {
      text: "Maaf, sistem AI sedang bermasalah. Coba tanyakan tentang:\n\n• Rekomendasi produk skincare\n• Tips perawatan kulit\n• Routine skincare\n• Ingredient skincare\n\nAtau ambil quiz untuk rekomendasi personal! 😊",
      messageType: 'text'
    };
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputText;
    setInputText('');
    setIsTyping(true);

    try {
      // Get comprehensive user profile for enhanced personalization
      const quizData = localStorage.getItem('quizData');
      const userProfile = localStorage.getItem('userProfile');
      const progressEntries = localStorage.getItem('progressEntries');
      const routineCompletion = localStorage.getItem('completedSteps');
      
      let profile: UserProfile | undefined;
      if (userProfile) {
        const profileData = JSON.parse(userProfile);
        profile = {
          skinType: profileData.skinType,
          primaryConcerns: profileData.primaryConcerns,
          skinGoals: profileData.skinGoals,
          age: profileData.age
        };
      } else if (quizData) {
        const data = JSON.parse(quizData);
        profile = {
          skinType: data.skinType,
          primaryConcerns: data.concerns || [data.primaryConcern],
          skinGoals: ['healthy-skin'],
          age: data.age
        };
      }

      // Enhance profile with usage history for better personalization
      if (profile && progressEntries) {
        try {
          const entries = JSON.parse(progressEntries);
          if (entries.length > 0) {
            // Add recent skin condition trend to AI context
            const recentEntry = entries[entries.length - 1];
            profile.skinType += ` (recent condition: ${recentEntry.skinCondition}/5)`;
          }
        } catch (e) {
          console.error('Error parsing progress entries:', e);
        }
      }

      // Convert messages to ChatMessage format for AI service
      const conversationHistory: ChatMessage[] = messages.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'assistant',
        content: msg.text,
        timestamp: msg.timestamp
      }));

      // Create placeholder AI message for streaming
      const aiMessageId = (Date.now() + 1).toString();
      const placeholderMessage: Message = {
        id: aiMessageId,
        text: '',
        sender: 'ai',
        timestamp: new Date(),
        typing: true,
      };
      
      setMessages(prev => [...prev, placeholderMessage]);

      // Get streaming AI response from Replicate API
      const aiResponse = await getAIResponseStreamingClient(
        currentInput,
        (chunk: string) => {
          // Update message with streaming text
          setMessages(prev => prev.map(msg => 
            msg.id === aiMessageId 
              ? { ...msg, text: chunk, typing: false }
              : msg
          ));
        },
        conversationHistory,
        profile
      );

      if (aiResponse.success) {
        // Check if response mentions products and get recommendations
        let products: Product[] | undefined;
        if (aiResponse.recommendations && aiResponse.recommendations.length > 0) {
          // Convert AI recommendations to Product format if needed
          products = getProductRecommendationFromAI(currentInput, profile);
        } else if (shouldShowProducts(currentInput)) {
          // Fallback: show products for product-related queries
          products = getProductRecommendationFromAI(currentInput, profile);
        }

        // Final update with products and message type
        setMessages(prev => prev.map(msg => 
          msg.id === aiMessageId 
            ? { 
                ...msg, 
                text: aiResponse.message || msg.text,
                typing: false,
                products: products,
                messageType: products && products.length > 0 ? 'product-recommendation' : 'text',
              }
            : msg
        ));
      } else {
        // Fallback to mock response if streaming fails
        const fallbackResponse = generateFallbackResponse(currentInput, profile);
        setMessages(prev => prev.map(msg => 
          msg.id === aiMessageId 
            ? {
                ...msg,
                text: fallbackResponse.text,
                typing: false,
                products: fallbackResponse.products,
                messageType: fallbackResponse.messageType || 'text',
              }
            : msg
        ));
      }
    } catch (error) {
      console.error('Error getting AI response:', error);
      
      // Fallback response on error
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Maaf, saya sedang mengalami gangguan. Mari kita coba lagi! Sementara itu, jangan lupa untuk selalu membersihkan wajah dan pakai pelembab ya! 😊",
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  // Old generateAIResponse function removed - now using Replicate AI integration

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const suggestedQuestions = [
    "Recommend products for my skin",
    "Show me cleansers for my skin type",
    "I need a good moisturizer",
    "What serum should I use?",
    "Help me with acne products",
    "Anti-aging product recommendations"
  ];

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-gray-100 relative overflow-hidden">
      
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0">
          <div className="h-full w-full" style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(244, 114, 182, 0.1) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(196, 181, 253, 0.1) 0%, transparent 50%)',
            backgroundSize: '100px 100px'
          }}></div>
        </div>
        
        {/* Floating sparkles */}
        <div className="absolute inset-0">
          {Array.from({length: 8}).map((_, i) => (
            <div key={i} 
                 className="absolute animate-pulse"
                 style={{
                   top: `${15 + (i * 10)}%`,
                   left: `${10 + (i * 12)}%`,
                   animationDelay: `${i * 0.8}s`
                 }}>
              <div className="w-1 h-1 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full shadow-lg shadow-pink-400/50"></div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Chat Header */}
      <div className="relative z-10 backdrop-blur-2xl bg-gradient-to-r from-pink-950/40 via-purple-950/50 to-pink-950/40 border-b border-pink-300/20 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg shadow-pink-500/50">
                  <span className="text-2xl">✨</span>
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-pink-400/30 to-purple-400/30 rounded-full blur opacity-60 animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-200 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                  Noya AI Assistant
                </h1>
                <p className="text-sm text-gray-400">
                  <span className="inline-block w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></span>
                  Online • Ready to help with skincare
                </p>
              </div>
            </div>
            
            <button className="p-2 hover:bg-pink-900/30 rounded-lg transition-colors duration-200 text-gray-400 hover:text-pink-300">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 max-w-4xl mx-auto p-6 pb-32">
        <div className="space-y-6">
          {messages.map((message, index) => (
            <div key={message.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              {/* Regular message */}
              <div className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
                <div className={`max-w-xs lg:max-w-md xl:max-w-lg ${
                  message.sender === 'user' 
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/30' 
                    : 'backdrop-blur-xl bg-gradient-to-r from-pink-950/30 to-purple-950/30 border border-pink-300/20 text-gray-100'
                } rounded-3xl p-4 transition-all duration-300 hover:scale-105`}>
                  
                  {message.sender === 'ai' && (
                    <div className="flex items-center space-x-2 mb-3">
                      <div className="w-6 h-6 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center shadow-sm">
                        <span className="text-xs">✨</span>
                      </div>
                      <span className="text-xs text-pink-300 font-medium">Noya AI</span>
                    </div>
                  )}

                  <div className={`${message.sender === 'user' ? 'text-white' : 'text-gray-200'} leading-relaxed whitespace-pre-line`}>
                    {message.text}
                  </div>
                  
                  <p className={`text-xs mt-3 ${
                    message.sender === 'user' ? 'text-white/70' : 'text-gray-400'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>

              {/* Product recommendations */}
              {message.messageType === 'product-recommendation' && message.products && message.products.length > 0 && (
                <div className="mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {message.products.map((product) => (
                      <ProductCard 
                        key={product.id} 
                        product={product}
                        onSelect={(product) => {
                          // Handle product selection - could open modal or add to chat
                          const productMessage: Message = {
                            id: Date.now().toString(),
                            text: `Tell me more about ${product.name} by ${product.brand}`,
                            sender: 'user',
                            timestamp: new Date(),
                          };
                          setMessages(prev => [...prev, productMessage]);
                          
                          setTimeout(() => {
                            const detailResponse: Message = {
                              id: (Date.now() + 1).toString(),
                              text: `💫 **${product.name} by ${product.brand}**\n\n${product.description}\n\n**How to use:** ${product.howToUse}\n\n**Perfect for:** ${product.skinType.join(', ')} skin types\n**Addresses:** ${product.concerns.join(', ')}\n\nWould you like more product recommendations or have questions about incorporating this into your routine?`,
                              sender: 'ai',
                              timestamp: new Date(),
                            };
                            setMessages(prev => [...prev, detailResponse]);
                          }, 1000);
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          <AnimatePresence>
            {isTyping && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex justify-start"
              >
                <div className="backdrop-blur-xl bg-gradient-to-r from-pink-950/30 to-purple-950/30 border border-pink-300/20 rounded-3xl p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center">
                      <span className="text-xs">✨</span>
                    </div>
                    <LoadingSpinner size="sm" color="pink" />
                    <span className="text-xs text-gray-400">thinking about your skin...</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Questions */}
        {messages.length === 1 && (
          <div className="mt-8 animate-fade-in">
            <p className="text-sm text-gray-400 mb-4 text-center">💡 Try asking me:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInputText(question)}
                  className="text-left p-4 backdrop-blur-md bg-gradient-to-r from-pink-950/20 to-purple-950/20 border border-pink-300/15 rounded-2xl hover:border-pink-300/40 hover:bg-gradient-to-r hover:from-pink-950/30 hover:to-purple-950/30 transition-all duration-300 hover:scale-105"
                >
                  <span className="text-sm text-gray-300">{question}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Chat Input */}
      <div className="fixed bottom-0 left-0 right-0 backdrop-blur-2xl bg-gradient-to-r from-pink-950/50 via-purple-950/60 to-pink-950/50 border-t border-pink-300/20 p-6">
        <div className="max-w-4xl mx-auto">
          
          {/* Quick Product Category Buttons */}
          <div className="flex flex-wrap gap-2 mb-4 justify-center">
            {[
              { label: '🧼 Cleanser', query: 'recommend cleansers' },
              { label: '💧 Moisturizer', query: 'recommend moisturizers' },
              { label: '✨ Serum', query: 'recommend serums' },
              { label: '☀️ Sunscreen', query: 'recommend sunscreens' }
            ].map((category, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setInputText(category.query)}
                className="px-3 py-2 text-xs backdrop-blur-md bg-gradient-to-r from-pink-950/30 to-purple-950/30 border border-pink-300/20 rounded-xl text-gray-300 hover:border-pink-300/40 hover:text-pink-300 transition-all duration-200"
              >
                {category.label}
              </motion.button>
            ))}
          </div>

          <div className="flex items-end space-x-4">
            <div className="flex-1 relative">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about skincare... ✨"
                rows={1}
                className="w-full p-4 pr-16 backdrop-blur-xl bg-gradient-to-r from-pink-950/30 to-purple-950/30 border border-pink-300/20 rounded-2xl text-gray-100 placeholder-gray-400 focus:border-pink-300/50 focus:outline-none resize-none transition-all duration-200"
                style={{ minHeight: '56px', maxHeight: '120px' }}
              />
              
              {/* Character count */}
              <div className="absolute bottom-2 right-16 text-xs text-gray-500">
                {inputText.length}/500
              </div>
            </div>

            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isTyping}
              className="group relative p-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 transition-all duration-300 transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none overflow-hidden"
            >
              <span className="relative z-10 text-xl">✨</span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-500 opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
            </button>
          </div>
          
          <p className="text-xs text-gray-500 mt-3 text-center">
            Noya AI may make mistakes. Always consult with skincare professionals for serious concerns.
          </p>
        </div>
      </div>
      </div>
    </PageTransition>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <ChatPageContent />
    </Suspense>
  );
}