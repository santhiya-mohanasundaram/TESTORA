import { buildCompanyBank } from './helpers';

export const tcsQuestions = buildCompanyBank({
  companyId: 'tcs',
  companyName: 'TCS',
  patternLabel: 'NQT Style',
  offset: 0,
  contextNoun: 'sprint task',
  verbsPool: ['engineering', 'software delivery', 'client review'],
  progLang: 'C / Java',
  techFocus: 'Core CS',
});
