import { buildCompanyBank } from './helpers';

export const accentureQuestions = buildCompanyBank({
  companyId: 'accenture',
  companyName: 'Accenture',
  patternLabel: 'Cognitive & Tech',
  offset: 3,
  contextNoun: 'cloud workflow',
  verbsPool: ['digital transformation', 'agile delivery', 'security'],
  progLang: 'JavaScript / Pseudocode',
  techFocus: 'Cloud & Security',
});
