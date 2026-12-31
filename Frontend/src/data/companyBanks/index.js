import { tcsQuestions } from './tcs';
import { infosysQuestions } from './infosys';
import { wiproQuestions } from './wipro';
import { accentureQuestions } from './accenture';
import { cognizantQuestions } from './cognizant';
import { capgeminiQuestions } from './capgemini';

export const COMPANY_SECTIONS = [
  { id: 'quant', name: 'Quantitative Aptitude', description: 'Percentages, profit & loss, LCM/HCF, simple interest, and speed-distance drills.' },
  { id: 'reasoning', name: 'Logical Reasoning', description: 'Number series, coding-decoding, direction sense, and calendar reasoning.' },
  { id: 'verbal', name: 'Verbal Ability', description: 'Synonyms, subject-verb agreement, prepositions, and workplace clarity.' },
  { id: 'programming', name: 'Programming Questions', description: 'Output prediction, bug spotting, data structures, and SQL fundamentals.' },
  { id: 'technical', name: 'Technical MCQs', description: 'OS, computer networks, DBMS, cloud, cybersecurity, and software engineering.' },
];

export const companyQuestionBanks = {
  tcs: tcsQuestions,
  infosys: infosysQuestions,
  wipro: wiproQuestions,
  accenture: accentureQuestions,
  cognizant: cognizantQuestions,
  capgemini: capgeminiQuestions,
};

export const allCompanyQuestions = [
  ...tcsQuestions,
  ...infosysQuestions,
  ...wiproQuestions,
  ...accentureQuestions,
  ...cognizantQuestions,
  ...capgeminiQuestions,
];
