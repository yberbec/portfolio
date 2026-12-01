import { signal } from '@angular/core';

export type Lang = 'en' | 'fr';

const KEY = 'lang';

/** The site language. Anything that reads it (templates, computed signals) updates when it changes. */
export const LANG = signal<Lang>(initialLang());

export function setLang(lang: Lang): void {
  LANG.set(lang);
  try { localStorage.setItem(KEY, lang); } catch { /* storage unavailable */ }
  document.documentElement.lang = lang;
}

/** Locale used for dates and relative times. */
export function locale(): string {
  return LANG() === 'fr' ? 'fr-CA' : 'en-GB';
}

function initialLang(): Lang {
  let lang: Lang = 'en';
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === 'en' || stored === 'fr') lang = stored;
    else if (navigator.language?.toLowerCase().startsWith('fr')) lang = 'fr';
  } catch { /* storage unavailable */ }
  document.documentElement.lang = lang;
  return lang;
}
