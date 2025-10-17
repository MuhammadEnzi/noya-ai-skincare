import { type ManualResponse } from './types';
import { type UserProfile } from '../../services/aiService';

export class AdvancedResponseMatcher {
  private responses: ManualResponse[];
  private synonymMap: Map<string, string[]>;

  constructor(responses: ManualResponse[]) {
    this.responses = responses;
    this.synonymMap = this.buildSynonymMap();
  }

  private buildSynonymMap(): Map<string, string[]> {
    const synonyms = new Map<string, string[]>();
    
    // Skincare synonyms mapping
    synonyms.set('jerawat', ['acne', 'breakout', 'pimple', 'komedo', 'bruntusan']);
    synonyms.set('berminyak', ['oily', 'kilang', 'shiny', 'sebum berlebih']);
    synonyms.set('kering', ['dry', 'dehidrasi', 'kencang', 'flaky']);
    synonyms.set('sensitif', ['sensitive', 'iritasi', 'kemerahan', 'perih']);
    synonyms.set('aging', ['anti-aging', 'kerutan', 'wrinkles', 'tua', 'mature']);
    synonyms.set('flek', ['dark spot', 'hiperpigmentasi', 'melasma', 'bercak']);
    synonyms.set('routine', ['skincare', 'perawatan', 'regimen', 'step']);
    synonyms.set('produk', ['product', 'brand', 'rekomendasi', 'suggestion']);
    synonyms.set('budget', ['murah', 'terjangkau', 'affordable', 'hemat']);
    
    return synonyms;
  }

  match(userMessage: string, userProfile?: UserProfile): ManualResponse | null {
    const scores = this.responses.map(response => ({
      response,
      score: this.calculateMatchScore(userMessage, response, userProfile)
    }));

    // Sort by score descending
    scores.sort((a, b) => b.score - a.score);
    
    // Return best match if score is above threshold
    const bestMatch = scores[0];
    if (bestMatch && bestMatch.score > 0.3) { // Threshold untuk match confidence
      return bestMatch.response;
    }

    return null;
  }

  private calculateMatchScore(userMessage: string, response: ManualResponse, userProfile?: UserProfile): number {
    let score = 0;
    const normalizedMessage = userMessage.toLowerCase();

    // 1. Keyword matching with fuzzy matching
    const keywordScore = this.calculateKeywordScore(normalizedMessage, response.keywords);
    score += keywordScore * 0.6; // 60% weight for keywords

    // 2. Priority bonus
    score += (response.priority / 20) * 0.2; // 20% weight for priority

    // 3. User profile matching
    if (userProfile && response.conditions) {
      const profileScore = this.calculateProfileScore(userProfile, response.conditions);
      score += profileScore * 0.2; // 20% weight for profile matching
    }

    return Math.min(score, 1); // Cap at 1.0
  }

  private calculateKeywordScore(message: string, keywords: string[]): number {
    let maxScore = 0;
    
    for (const keyword of keywords) {
      let keywordScore = 0;
      
      // Exact match
      if (message.includes(keyword.toLowerCase())) {
        keywordScore = 1.0;
      } else {
        // Fuzzy matching dengan synonyms
        const synonyms = this.synonymMap.get(keyword.toLowerCase()) || [];
        for (const synonym of synonyms) {
          if (message.includes(synonym.toLowerCase())) {
            keywordScore = Math.max(keywordScore, 0.8); // Slightly lower for synonyms
          }
        }
        
        // Partial matching
        if (keywordScore === 0) {
          keywordScore = this.calculatePartialMatch(message, keyword.toLowerCase());
        }
      }
      
      maxScore = Math.max(maxScore, keywordScore);
    }
    
    return maxScore;
  }

  private calculatePartialMatch(message: string, keyword: string): number {
    // Simple Levenshtein-like scoring for partial matches
    const words = message.split(' ');
    let bestScore = 0;
    
    for (const word of words) {
      if (word.length >= 3 && keyword.length >= 3) {
        const similarity = this.stringSimilarity(word, keyword);
        bestScore = Math.max(bestScore, similarity);
      }
    }
    
    return bestScore > 0.7 ? bestScore * 0.6 : 0; // Lower weight for partial matches
  }

  private stringSimilarity(str1: string, str2: string): number {
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;
    
    if (longer.length === 0) return 1.0;
    
    const distance = this.levenshteinDistance(longer, shorter);
    return (longer.length - distance) / longer.length;
  }

  private levenshteinDistance(str1: string, str2: string): number {
    const matrix = [];
    
    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i];
    }
    
    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j;
    }
    
    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }
    
    return matrix[str2.length][str1.length];
  }

  private calculateProfileScore(userProfile: UserProfile, conditions: NonNullable<ManualResponse['conditions']>): number {
    let score = 0;
    let totalConditions = 0;

    // Check skin type match
    if (conditions.skinType && userProfile.skinType) {
      totalConditions++;
      if (conditions.skinType.some(type => 
        type.toLowerCase() === userProfile.skinType.toLowerCase()
      )) {
        score += 1;
      }
    }

    // Check age range match
    if (conditions.ageRange && userProfile.age) {
      totalConditions++;
      const [minAge, maxAge] = conditions.ageRange;
      if (userProfile.age >= minAge && userProfile.age <= maxAge) {
        score += 1;
      }
    }

    // Check concerns match
    if (conditions.concerns && userProfile.primaryConcerns) {
      totalConditions++;
      const hasMatchingConcern = conditions.concerns.some(concern =>
        userProfile.primaryConcerns.some(userConcern =>
          userConcern.toLowerCase().includes(concern.toLowerCase()) ||
          concern.toLowerCase().includes(userConcern.toLowerCase())
        )
      );
      if (hasMatchingConcern) {
        score += 1;
      }
    }

    return totalConditions > 0 ? score / totalConditions : 0;
  }

  // Utility methods for analysis
  getResponsesByCategory(category: string): ManualResponse[] {
    return this.responses.filter(r => r.category === category);
  }

  getAllResponses(): ManualResponse[] {
    return [...this.responses];
  }

  getResponseById(id: string): ManualResponse | null {
    return this.responses.find(r => r.id === id) || null;
  }

  getResponsesByTags(tags: string[]): ManualResponse[] {
    return this.responses.filter(response =>
      response.tags?.some(tag => tags.includes(tag))
    );
  }

  // Add new response dynamically
  addResponse(response: ManualResponse): void {
    this.responses.push(response);
  }

  // Remove response
  removeResponse(id: string): boolean {
    const index = this.responses.findIndex(r => r.id === id);
    if (index !== -1) {
      this.responses.splice(index, 1);
      return true;
    }
    return false;
  }

  // Get statistics
  getMatchingStats(userMessage: string, userProfile?: UserProfile): Array<{response: ManualResponse, score: number}> {
    return this.responses.map(response => ({
      response,
      score: this.calculateMatchScore(userMessage, response, userProfile)
    })).sort((a, b) => b.score - a.score);
  }
}