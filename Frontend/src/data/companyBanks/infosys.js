import { buildCompanyBank } from './helpers';

export const infosysQuestions = buildCompanyBank({
  companyId: 'infosys',
  companyName: 'Infosys',
  patternLabel: 'SE / SP Style',
  offset: 1,
  contextNoun: 'software module',
  verbsPool: ['analytical', 'consulting', 'architecture'],
  progLang: 'Python / Pseudocode',
  techFocus: 'DBMS & Networks',
});
