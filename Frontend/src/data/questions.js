import { allCategoryQuestions } from './categoryBanks';
import { allCompanyQuestions } from './companyBanks';

// Combined verified real question bank:
// • 600 unique category questions (6 categories × 5 core topics × 20 unique questions)
// • 600 unique company practice questions (6 companies × 5 sections × 20 unique questions)
// Total: 1,200 unique original practice questions.
export const initialQuestions = [
  ...allCategoryQuestions,
  ...allCompanyQuestions,
];
