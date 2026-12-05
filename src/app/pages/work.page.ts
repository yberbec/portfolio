import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTENT } from '../data/content';
import { LANG } from '../i18n/lang';
import { UI } from '../i18n/ui';
import { GithubService } from '../live/github.service';
import { timeAgo } from '../live/live-utils';

interface CardArt {
  art: 'art-data' | 'art-commerce';
  /** Client shown after "CASE STUDY 01 ·". */
  tag: string;
  bottom: string;
  cube?: string;
  meta: string;
  chips: string[];
}

const CARD_ART: Record<string, CardArt> = {
  'fresh-data': { art: 'art-data', tag: 'NESPRESSO', bottom: 'ADOBE EXPERIENCE PLATFORM', meta: 'JAVA · SPRING BOOT · REST · GRAFANA', chips: ['Schema mapping', 'Async processing', 'Observability'] },
  'pickup-points': { art: 'art-commerce', tag: 'NESPRESSO', bottom: 'EXTERNAL API INTEGRATION', cube: 'API', meta: 'JAVA · REST · DATA MAPPING', chips: ['REST integration', 'Data transformation', 'Microservices'] },
  'ratings-reviews': { art: 'art-commerce', tag: 'NESPRESSO', bottom: 'PLATFORM MIGRATION', cube: '★', meta: 'JAVA · SPRING · MICROSERVICES', chips: ['Sprinklr', 'Bazaarvoice', 'API compatibility'] },
  'metro-foundation': { art: 'art-data', tag: 'METRO', bottom: 'SHARED APPLICATION ARCHITECTURE', meta: 'JAVA · SPRING BOOT · JEE', chips: ['Shared components', 'Multi-brand', 'Production support'] },
  'quality-reliability': { art: 'art-commerce', tag: 'NESPRESSO', bottom: 'BUILD & PRODUCTION', cube: '✓', meta: 'JAVA · JUNIT · KIBANA · GRAFANA', chips: ['Refactoring', 'Unit tests', 'On-call'] }
};

/** French labels for the cards; everything else comes from CARD_ART. */
const CARD_ART_FR: Record<string, Pick<CardArt, 'bottom' | 'chips'>> = {
  'fresh-data': { bottom: 'ADOBE EXPERIENCE PLATFORM', chips: ['Mappage de schéma', 'Traitement asynchrone', 'Observabilité'] },
  'pickup-points': { bottom: 'INTÉGRATION D’API EXTERNE', chips: ['Intégration REST', 'Transformation de données', 'Microservices'] },
  'ratings-reviews': { bottom: 'MIGRATION DE PLATEFORME', chips: ['Sprinklr', 'Bazaarvoice', 'Compatibilité des API'] },
  'metro-foundation': { bottom: 'ARCHITECTURE APPLICATIVE PARTAGÉE', chips: ['Composants partagés', 'Multimarque', 'Soutien en production'] },
  'quality-reliability': { bottom: 'BUILD ET PRODUCTION', chips: ['Refactorisation', 'Tests unitaires', 'Garde'] }
};

@Component({
  selector: 'app-work-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="content-section section-wrap">
      <div class="section-heading"><div><p class="eyebrow pixel-font">{{ t().work.eyebrow }}</p><h2>{{ t().work.title[0] }}<span>{{ t().work.title[1] }}</span></h2></div><span class="muted mono">{{ t().work.side }}</span></div>
      <div class="project-grid case-study-grid">
        @for (study of content().caseStudies; track study.id; let first = $first) {
          <article class="project-card" [class.featured]="first" [id]="study.id">
            <div class="project-art" [class]="art(study.id).art">
              <span class="art-tag pixel-font">{{ t().work.caseStudy }} {{ study.number }} · {{ art(study.id).tag }}</span>
              @if (art(study.id).art === 'art-data') {
                <div class="data-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
              } @else {
                <div class="orbit orbit-a"></div><div class="orbit orbit-b"></div><div class="cube">{{ art(study.id).cube }}</div>
              }
              <span class="art-bottom mono">{{ art(study.id).bottom }}</span>
            </div>
            <div class="project-info">
              <div class="project-meta mono">{{ art(study.id).meta }}</div>
              <h3>{{ study.title }}</h3>
              <p>{{ study.summary }}</p>
              <div class="chips">@for (chip of art(study.id).chips; track chip) {<span>{{ chip }}</span>}</div>
              <a class="case-study-link" [routerLink]="['/work', study.id]">{{ t().work.exploreCase }} <span>↗</span></a>
            </div>
          </article>
        }
        @for (personal of content().personalProjects; track personal.id) {
        <article class="project-card" [id]="personal.id">
          <div class="project-art art-jobs"><span class="art-tag pixel-font">{{ t().work.personal }}</span><div class="terminal"><span>$</span> {{ personal.command }}<br><b>✓</b> {{ personal.terminal[0] }}<br><b>✓</b> {{ personal.terminal[1] }}</div><span class="art-bottom mono">{{ personal.bottom }}</span></div>
          <div class="project-info">
            <div class="project-meta mono">{{ personal.meta }}</div>
            <h3>{{ personal.title }}</h3>
            <p>{{ personal.description }}</p>
            <div class="chips">@for (t of personal.technologies; track t) {<span>{{ t }}</span>}</div>
            @if (gh.repo(personal.repo); as repo) {
              <div class="repo-stats mono">
                <span [title]="t().work.stars">★ {{ repo.stargazers_count }}</span>
                @if (repo.language) { <span>{{ repo.language }}</span> }
                <span>{{ t().work.pushed(ago(repo.pushed_at)) }}</span>
              </div>
              <a class="case-study-link" [href]="repo.html_url" target="_blank" rel="noopener noreferrer">{{ t().work.viewGithub }} <span>↗</span></a>
            }
          </div>
        </article>
        }
      </div>
    </section>

    @if (gh.ownRepos().length) {
      <section class="content-section section-wrap repos-section">
        <div class="section-heading"><div><p class="eyebrow pixel-font">{{ t().work.openSource }}</p><h2>{{ t().work.onGithub[0] }}<span>{{ t().work.onGithub[1] }}</span></h2></div><a class="muted mono" [href]="gh.profileUrl" target="_blank" rel="noopener noreferrer">{{ t().work.allRepos }}</a></div>
        <div class="repo-grid">
          @for (repo of gh.ownRepos().slice(0, 6); track repo.name) {
            <a class="live-card repo-card" [href]="repo.html_url" target="_blank" rel="noopener noreferrer">
              <strong>{{ repo.name }}</strong>
              <p>{{ repo.description || t().work.noDescription }}</p>
              <div class="repo-stats mono">
                <span [title]="t().work.stars">★ {{ repo.stargazers_count }}</span>
                @if (repo.language) { <span>{{ repo.language }}</span> }
                <span>{{ t().work.pushed(ago(repo.pushed_at)) }}</span>
              </div>
            </a>
          }
        </div>
      </section>
    }
  `
})
export class WorkPage implements OnInit {
  readonly gh = inject(GithubService);
  ago = timeAgo;
  readonly t = UI;
  readonly content = CONTENT;

  ngOnInit(): void {
    void this.gh.load();
  }
  art(id: string): CardArt {
    return LANG() === 'fr' ? { ...CARD_ART[id], ...CARD_ART_FR[id] } : CARD_ART[id];
  }
}
