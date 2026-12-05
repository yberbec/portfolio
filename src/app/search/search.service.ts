import { Injectable } from '@angular/core';
import { EMAIL } from '../data/portfolio.data';
import { CONTENT, Content } from '../data/content';
import { LANG, Lang } from '../i18n/lang';
import { UI, Ui } from '../i18n/ui';

export interface SearchEntry {
  /** Section label shown above the title, e.g. "Education". */
  section: string;
  title: string;
  /** Router path to open. */
  path: string[];
  fragment?: string;
  /** Extra words that should match but aren't in the visible text. */
  keywords?: string;
  text: string;
}

export interface Segment { text: string; hit: boolean; }

export interface SearchResult {
  entry: SearchEntry;
  score: number;
  titleSegments: Segment[];
  snippet: Segment[];
}

/** Lowercase and strip accents so "ecole" matches "École", "montreal" matches "Montréal". */
function fold(value: string): string {
  return value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

function buildIndex(ui: Ui, c: Content): SearchEntry[] {
  const page = (key: string, path: string[], keywords: string, text: string): SearchEntry =>
    ({ section: 'Page', title: ui.meta.titles[key], path, keywords, text });
  const blurb = (path: string) => ui.home.pages.find(p => p.path === path)?.blurb ?? '';
  // Keywords list both languages so either one finds the page.
  const entries: SearchEntry[] = [
    page('home', ['/'], 'home start dev room welcome accueil bienvenue bureau', ui.home.intro),
    page('work', ['/work'], 'projects portfolio case studies built projets etudes de cas realisations', blurb('/work') + ' ' + c.caseStudies.map(s => s.title).join(', ') + ', ' + c.personalProjects.map(p => p.title).join(', ') + '.'),
    page('experience', ['/experience'], 'jobs career journey worked employment history emplois carriere parcours', blurb('/experience') + ' ' + c.experience.map(e => `${e.role}, ${e.company} (${e.dates})`).join('; ') + '.'),
    page('about', ['/about'], 'about me bio profile who a propos profil', c.about.join(' ')),
    page('skills', ['/skills'], 'skills toolbox stack technologies tech competences outils', c.skills.map(s => `${s.label}: ${s.items}`).join('. ')),
    page('education', ['/education'], 'education degrees school university studies diploma certifications credentials learning equivalence mifi wes formation diplomes universite', c.education.map(e => `${e.title}, ${e.detail} (${e.dates})${e.recognition ? ', ' + e.recognition.join(', ') : ''}`).join('. ') + '. ' + c.languagesNote),
    page('shipping', ['/shipping'], 'shipping github git commits merges pull requests releases activity contributions open source activite depots', ui.shipping.lead),
    page('music', ['/music'], 'music listening now playing songs spotify record player musique ecoute', blurb('/music')),
    page('contact', ['/contact'], 'contact email hire reach linkedin github talk courriel embauche', `${ui.contact.lead} ${EMAIL}`.trim())
  ];

  for (const s of c.caseStudies) {
    entries.push({
      section: 'Case study',
      title: s.title,
      path: ['/work', s.id],
      keywords: s.client + ' project projet',
      text: [s.summary, s.context, ...s.contribution, s.outcome, ui.caseStudy.tech + ': ' + s.technologies.join(', ')].join(' ')
    });
  }
  for (const p of c.personalProjects) {
    entries.push({ section: 'Project', title: p.title, path: ['/work'], fragment: p.id, keywords: 'personal side project projet personnel ' + p.repo, text: p.description + ' ' + p.technologies.join(', ') });
  }

  for (const e of c.experience) {
    entries.push({ section: 'Experience', title: `${e.role} @ ${e.company}`, path: ['/experience'], fragment: e.id, keywords: e.location, text: `${e.dates}, ${e.location}. ${e.description} ${e.technologies.join(', ')}` });
  }
  for (const g of c.skills) {
    entries.push({ section: 'Skills', title: titleCase(g.label), path: ['/skills'], fragment: g.id, text: g.items });
  }
  for (const item of c.education) {
    entries.push({ section: item.kind, title: item.title, path: ['/education'], fragment: item.id, keywords: item.kind === 'Education' ? 'education degree university equivalence mifi wes formation diplome universite' : 'certification certificate', text: `${item.detail}. ${item.dates}.${item.recognition ? ' ' + item.recognition.join('. ') + '.' : ''}` });
  }
  return entries;
}

function titleCase(label: string): string {
  return label.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
}

/** Split `value` into highlighted / plain segments for every occurrence of any term. */
function highlight(value: string, terms: string[]): Segment[] {
  const folded = fold(value);
  const marks = new Array<boolean>(value.length).fill(false);
  for (const term of terms) {
    let at = folded.indexOf(term);
    while (at !== -1) {
      for (let i = at; i < at + term.length; i++) marks[i] = true;
      at = folded.indexOf(term, at + term.length);
    }
  }
  const segments: Segment[] = [];
  for (let i = 0; i < value.length; i++) {
    const last = segments[segments.length - 1];
    if (last && last.hit === marks[i]) last.text += value[i];
    else segments.push({ text: value[i], hit: marks[i] });
  }
  return segments;
}

/** A ~170-character window of `text` around the first term hit. */
function snippet(text: string, terms: string[]): Segment[] {
  const folded = fold(text);
  const first = Math.min(...terms.map(t => folded.indexOf(t)).filter(i => i >= 0));
  const max = 170;
  if (!Number.isFinite(first) || text.length <= max) return highlight(text.length <= max ? text : text.slice(0, max) + '…', terms);
  let start = Math.max(0, first - 50);
  if (start > 0) start = text.indexOf(' ', start) + 1 || start;
  const end = Math.min(text.length, start + max);
  return highlight((start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : ''), terms);
}

interface IndexedEntry { entry: SearchEntry; title: string; meta: string; text: string; }

@Injectable({ providedIn: 'root' })
export class SearchService {
  /** One index per language, built the first time it is needed. */
  private readonly indexes = new Map<Lang, IndexedEntry[]>();

  private index(): IndexedEntry[] {
    const lang = LANG();
    let index = this.indexes.get(lang);
    if (!index) {
      const sections = UI().search.sections;
      index = buildIndex(UI(), CONTENT()).map(entry => ({
        entry,
        title: fold(entry.title),
        meta: fold(`${entry.section} ${sections[entry.section] ?? ''} ${entry.keywords ?? ''}`),
        text: fold(entry.text)
      }));
      this.indexes.set(lang, index);
    }
    return index;
  }

  search(query: string, limit = 8): SearchResult[] {
    const terms = fold(query).split(/\s+/).filter(t => t.length > 0);
    if (!terms.length) return [];

    const results: SearchResult[] = [];
    for (const item of this.index()) {
      let score = 0;
      let all = true;
      for (const term of terms) {
        const inTitle = item.title.includes(term);
        const inMeta = item.meta.includes(term);
        const inText = item.text.includes(term);
        if (!inTitle && !inMeta && !inText) { all = false; break; }
        score += (inTitle ? 10 : 0) + (inMeta ? 5 : 0) + (inText ? 1 : 0);
        if (item.title === term || item.title.startsWith(term)) score += 8;
      }
      if (!all) continue;
      if (item.entry.section === 'Page') score += 2;
      results.push({
        entry: item.entry,
        score,
        titleSegments: highlight(item.entry.title, terms),
        snippet: snippet(item.entry.text, terms)
      });
    }
    return results.sort((a, b) => b.score - a.score).slice(0, limit);
  }
}
