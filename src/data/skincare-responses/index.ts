import { type ManualResponse, type ResponseMatcher } from './types';
import { type UserProfile } from '../../services/aiService';
import { AdvancedResponseMatcher } from './advanced-matcher';

// Import all response categories
import { greetingResponses, routineResponses } from './basic/greetings-routine';
import { skinTypeResponses, ageSpecificResponses } from './basic/skin-types-age';
import { retinoidResponses, exfoliationResponses } from './basic/ingredients-guide';
import { seasonalResponses, lifestyleResponses } from './basic/seasonal-lifestyle';
import { commonQuestionResponses } from './basic/common-questions';
import { acneResponses, darkSpotResponses, agingConcernResponses } from './problems/acne-darkspots';
import { sensitiveSkincareResponses, melasmaHyperpigmentationResponses, poreBlackheadResponses } from './problems/sensitive-specialized';
import { budgetProductResponses, specificProductResponses } from './products/budget-local';
import { tipsAndTricksResponses } from './advanced/tips-tricks';
import { personalizedGreetingResponses, contextAwareResponses, followUpResponses } from './advanced/personalized-responses';

// Combine all responses
const allResponses: ManualResponse[] = [
  ...greetingResponses,
  ...personalizedGreetingResponses,
  ...routineResponses,
  ...skinTypeResponses,
  ...ageSpecificResponses,
  ...retinoidResponses,
  ...exfoliationResponses,
  ...seasonalResponses,
  ...lifestyleResponses,
  ...commonQuestionResponses,
  ...contextAwareResponses,
  ...followUpResponses,
  ...acneResponses,
  ...darkSpotResponses,
  ...agingConcernResponses,
  ...sensitiveSkincareResponses,
  ...melasmaHyperpigmentationResponses,
  ...poreBlackheadResponses,
  ...budgetProductResponses,
  ...specificProductResponses,
  ...tipsAndTricksResponses
];

// Use advanced matcher instead of simple implementation
const responseMatcher: ResponseMatcher = new AdvancedResponseMatcher(allResponses);

// Export singleton instance
export { responseMatcher };

// Export types and classes for external use
export * from './types';
export type { ResponseMatcher };
export { AdvancedResponseMatcher };
export { allResponses };