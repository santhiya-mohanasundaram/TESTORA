import { buildCompanyBank } from './helpers';

export const cognizantQuestions = buildCompanyBank({
  companyId: 'cognizant',
  companyName: 'Cognizant',
  patternLabel: 'GenC Style',
  offset: 4,
  contextNoun: 'database service',
  verbsPool: ['enterprise', 'testing', 'client communication'],
  progLang: 'Java / SQL',
  techFocus: 'SQL & Web',
});
