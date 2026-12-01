import { Routes } from '@angular/router';
import { HomePage } from './pages/home.page';
import { WorkPage } from './pages/work.page';
import { CaseStudyPage } from './pages/case-study.page';
import { AboutPage, ContactPage, EducationPage, ExperiencePage, SkillsPage } from './pages/sections.pages';
import { MusicPage, ShippingPage } from './pages/live.pages';

/**
 * `titleKey` picks the tab title from UI().meta.titles in the current language (see AppComponent).
 * Routes without one (home, case studies) set their own title.
 */
export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'work', component: WorkPage, data: { titleKey: 'work' } },
  { path: 'work/:id', component: CaseStudyPage },
  { path: 'experience', component: ExperiencePage, data: { titleKey: 'experience' } },
  { path: 'about', component: AboutPage, data: { titleKey: 'about' } },
  { path: 'skills', component: SkillsPage, data: { titleKey: 'skills' } },
  { path: 'education', component: EducationPage, data: { titleKey: 'education' } },
  { path: 'shipping', component: ShippingPage, data: { titleKey: 'shipping' } },
  { path: 'music', component: MusicPage, data: { titleKey: 'music' } },
  { path: 'contact', component: ContactPage, data: { titleKey: 'contact' } },
  { path: '**', redirectTo: '' }
];
