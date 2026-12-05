import { computed } from '@angular/core';
import { LANG } from '../i18n/lang';
import * as en from './portfolio.data';
import * as fr from './portfolio.data.fr';

const pick = (m: typeof en | typeof fr) => ({
  about: m.ABOUT_PARAGRAPHS,
  languagesNote: m.LANGUAGES_NOTE,
  caseStudies: m.CASE_STUDIES,
  personalProjects: m.PERSONAL_PROJECTS,
  experience: m.EXPERIENCE,
  skills: m.SKILLS,
  education: m.EDUCATION
});

const EN = pick(en);
const FR = pick(fr);

export type Content = typeof EN;

/** Portfolio content (case studies, experience, skills…) in the current language. */
export const CONTENT = computed<Content>(() => (LANG() === 'fr' ? FR : EN));
