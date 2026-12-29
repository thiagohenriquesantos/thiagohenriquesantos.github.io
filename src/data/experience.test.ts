import { describe, expect, it } from 'vitest';
import { educationAndLanguages, experienceEntries } from './experience';
import { resumeCopy } from './resume';
import { copy } from '../content';

describe('professional experience data', () => {
  it('contains the five verified roles in reverse chronological order in both locales', () => {
    const companies = ['XP Inc.', 'D4Sign', 'Vindi', 'Banco Original', 'Integral Trust'];
    expect(experienceEntries.en.map(({ company }) => company)).toEqual(companies);
    expect(experienceEntries.pt.map(({ company }) => company)).toEqual(companies);
    expect(experienceEntries.en.map(({ role }) => role)).toEqual([
      'Software Engineer', 'Full Stack Developer', 'Full Stack Developer', 'Full Stack Developer – Data Analytics', 'Frontend Developer',
    ]);
    expect(experienceEntries.en.every(({ contributions }) => contributions.length > 0)).toBe(true);
  });

  it('keeps verified impact and applied AI details in the matching entries', () => {
    expect(experienceEntries.en[0].impact).toContain('approximately 80%');
    expect(experienceEntries.pt[0].impact).toContain('aproximadamente 80%');
    expect(experienceEntries.en[1].contributions.join(' ')).toContain('ChatGPT APIs');
    expect(experienceEntries.pt[1].contributions.join(' ')).toContain('APIs da ChatGPT');
  });

  it('contains the supplied education and language details in both locales', () => {
    expect(educationAndLanguages.en.education.map(({ institution }) => institution)).toEqual([
      'UNIVAG University', 'Faculdade Afirmativo', 'Le Wagon',
    ]);
    expect(educationAndLanguages.en.languages).toEqual([['Portuguese', 'Native'], ['English', 'Advanced']]);
    expect(educationAndLanguages.pt.languages).toEqual([['Português', 'Nativo'], ['Inglês', 'Avançado']]);
  });

  it('lists Python with the other backend technologies in both portfolio languages', () => {
    for (const locale of ['en', 'pt'] as const) {
      const backendProfile = copy[locale].technicalGroups.find(([group]) => group === 'Backend')?.[1];
      const backendResume = resumeCopy[locale].categories.find(([group]) => group === 'Backend')?.[1];
      expect(backendProfile).toContain('Python');
      expect(backendResume).toContain('Python');
    }
  });
});
