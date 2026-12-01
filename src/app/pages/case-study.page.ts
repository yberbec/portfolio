import { Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CONTENT } from '../data/content';
import { UI } from '../i18n/ui';

@Component({
  selector: 'app-case-study-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="content-section section-wrap case-study-page-wrap">
      <a class="text-link back-link" routerLink="/work">{{ t().caseStudy.allProjects }}</a>
      @if (study(); as study) {
        <article class="case-study-dialog case-study-page">
          <div class="case-study-dialog-top">
            <span class="project-meta mono">{{ t().caseStudy.caseStudy }} {{ study.number }} / {{ study.client }}</span>
          </div>
          <p class="eyebrow pixel-font">{{ t().caseStudy.deepDive }}</p>
          <h2>{{ study.title }}</h2>
          <p class="case-study-lead">{{ study.summary }}</p>

          <div class="case-study-detail-grid">
            <section class="case-study-block">
              <h3>{{ t().caseStudy.context }}</h3>
              <p>{{ study.context }}</p>
            </section>
            <section class="case-study-block">
              <h3>{{ t().caseStudy.contributions }}</h3>
              <ul>
                @for (item of study.contribution; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            </section>
          </div>

          <section class="case-study-flow-section">
            <h3>{{ study.flowTitle }}</h3>
            <div class="case-study-flow">
              @for (step of study.flow; track $index; let last = $last) {
                <div class="case-study-flow-step">
                  <span class="flow-index">{{ $index + 1 }}</span>
                  <strong>{{ step }}</strong>
                </div>
                @if (!last) {
                  <span class="flow-arrow" aria-hidden="true">→</span>
                }
              }
            </div>
          </section>

          <section class="case-study-block outcome-block">
            <h3>{{ t().caseStudy.outcome }}</h3>
            <p>{{ study.outcome }}</p>
          </section>

          <section class="case-study-tech-section">
            <h3>{{ t().caseStudy.tech }}</h3>
            <div class="chips">
              @for (technology of study.technologies; track technology) {
                <span>{{ technology }}</span>
              }
            </div>
          </section>

          @if (study.notes) {
            <p class="case-study-note"><strong>{{ t().caseStudy.scopeNote }}</strong> {{ study.notes }}</p>
          }
          <div class="case-study-dialog-footer">
            @if (prev(); as p) {
              <a class="button secondary" [routerLink]="['/work', p.id]">← {{ p.title }}</a>
            } @else { <span></span> }
            @if (next(); as n) {
              <a class="button primary" [routerLink]="['/work', n.id]">{{ n.title }} →</a>
            } @else {
              <a class="button primary" routerLink="/work">{{ t().caseStudy.backToProjects }}</a>
            }
          </div>
        </article>
      } @else {
        <div class="section-heading"><div><p class="eyebrow pixel-font">{{ t().caseStudy.notFoundEyebrow }}</p><h2>{{ t().caseStudy.notFound[0] }}<span>{{ t().caseStudy.notFound[1] }}</span></h2></div></div>
        <a class="button primary" routerLink="/work">{{ t().caseStudy.seeAll }}</a>
      }
    </div>
  `
})
export class CaseStudyPage {
  readonly t = UI;
  readonly id = input<string>('');
  private readonly studies = computed(() => CONTENT().caseStudies);
  private readonly index = computed(() => this.studies().findIndex(s => s.id === this.id()));
  readonly study = computed(() => this.studies()[this.index()] ?? null);
  readonly prev = computed(() => (this.index() > 0 ? this.studies()[this.index() - 1] : null));
  readonly next = computed(() => (this.index() >= 0 && this.index() < this.studies().length - 1 ? this.studies()[this.index() + 1] : null));

  constructor() {
    const title = inject(Title);
    effect(() => title.setTitle((this.study()?.title ?? UI().meta.notFound) + ' · Yahya Berbeche'));
  }
}
