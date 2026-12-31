import { buildCompanyBank } from './helpers';

export const wiproQuestions = buildCompanyBank({
  companyId: 'wipro',
  companyName: 'Wipro',
  patternLabel: 'NLTH Style',
  offset: 2,
  contextNoun: 'project milestone',
  verbsPool: ['quality assurance', 'product', 'team collaboration'],
  progLang: 'Java / OOP',
  techFocus: 'OS & OOP',
});
