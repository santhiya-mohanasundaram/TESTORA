import { buildCompanyBank } from './helpers';

export const capgeminiQuestions = buildCompanyBank({
  companyId: 'capgemini',
  companyName: 'Capgemini',
  patternLabel: 'Exceller Style',
  offset: 5,
  contextNoun: 'backend pipeline',
  verbsPool: ['systems design', 'documentation', 'technical review'],
  progLang: 'C++ / Pseudocode',
  techFocus: 'Architecture & OS',
});
