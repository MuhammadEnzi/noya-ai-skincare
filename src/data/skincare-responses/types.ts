import { UserProfile } from '../../services/aiService';

export interface ManualResponse {
  id: string;
  keywords: string[];
  priority: number; // Higher number = higher priority
  response: string;
  category: 'basic' | 'problems' | 'products' | 'advanced';
  tags?: string[];
  conditions?: {
    skinType?: string[];
    ageRange?: [number, number];
    concerns?: string[];
  };
}

export interface ResponseCategory {
  name: string;
  description: string;
  responses: ManualResponse[];
}

export interface ResponseMatcher {
  match(userMessage: string, userProfile?: UserProfile): ManualResponse | null;
  getResponsesByCategory(category: string): ManualResponse[];
  getAllResponses(): ManualResponse[];
}