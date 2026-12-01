import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LIVE_CONFIG } from '../config';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../data/portfolio.data';
import { CONTENT } from '../data/content';
import { UI } from '../i18n/ui';

@Component({
  selector: 'app-experience-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="content-section section-wrap">
      <div class="section-heading"><div><p class="eyebrow pixel-font">{{ t().experience.eyebrow }}</p><h2>{{ t().experience.title[0] }}<span>{{ t().experience.title[1] }}</span></h2></div><span class="muted mono">{{ t().experience.side }}</span></div>
      <div class="timeline">
        @for (job of content().experience; track job.id) {
          <article class="timeline-item" [id]="job.id">
            <div class="timeline-date mono">{{ job.dates }}<br>{{ job.location }}</div>
            <div>
              <h3>{{ job.role }} <span>&#64; {{ job.company }}</span></h3>
              <p>{{ job.description }}</p>
              <div class="chips">@for (t of job.technologies; track t) {<span>{{ t }}</span>}</div>
              @if (job.caseStudyId) {
                <a class="case-study-link" [routerLink]="['/work', job.caseStudyId]">{{ job.caseStudyLabel }} <span>↗</span></a>
              }
            </div>
          </article>
        }
      </div>
    </section>
  `
})
export class ExperiencePage {
  readonly t = UI;
  readonly content = CONTENT;
}

@Component({
  selector: 'app-about-page',
  standalone: true,
  template: `
    <section class="content-section about-section section-wrap">
      <div><p class="eyebrow pixel-font">{{ t().about.eyebrow }}</p><h2>{{ t().about.title[0] }}<br><span>{{ t().about.title[1] }}</span></h2></div>
      <div class="about-copy">
        @for (p of content().about; track $index) {<p>{{ p }}</p>}
        <div class="stats">@for (stat of t().about.stats; track $index) {<div><strong>{{ stat[0] }}</strong><span>{{ stat[1] }}</span></div>}</div>
      </div>
    </section>
  `
})
export class AboutPage {
  readonly t = UI;
  readonly content = CONTENT;
}

@Component({
  selector: 'app-skills-page',
  standalone: true,
  template: `
    <section class="content-section section-wrap stack-section">
      <div class="section-heading"><div><p class="eyebrow pixel-font">{{ t().skills.eyebrow }}</p><h2>{{ t().skills.title[0] }}<span>{{ t().skills.title[1] }}</span></h2></div></div>
      <div class="stack-grid">
        @for (group of content().skills; track group.id) {
          <div [id]="group.id"><b>{{ group.label }}</b><p>{{ group.items }}</p>@if (group.note) {<small>{{ group.note }}</small>}</div>
        }
      </div>
    </section>
  `
})
export class SkillsPage {
  readonly t = UI;
  readonly content = CONTENT;
}

@Component({
  selector: 'app-education-page',
  standalone: true,
  template: `
    <section class="content-section section-wrap education-section">
      <div class="section-heading"><div><p class="eyebrow pixel-font">{{ t().education.eyebrow }}</p><h2>{{ t().education.title[0] }}<span>{{ t().education.title[1] }}</span></h2></div></div>
      <div class="education-grid">
        @for (item of content().education; track item.id) {
          <div class="education-card" [id]="item.id">
            <span class="project-meta mono">{{ item.dates }}</span><h3>{{ item.title }}</h3><p>{{ item.detail }}</p>
            @if (item.recognition?.length) {
              <ul class="recognition" [attr.aria-label]="t().education.equivalences">
                @for (r of item.recognition; track r) { <li>✓ {{ r }}</li> }
              </ul>
            }
            @if (item.verifyUrl) {
              <a class="button secondary verify-link" [href]="item.verifyUrl" target="_blank" rel="noopener noreferrer" [attr.aria-label]="t().education.verifyAria(item.title)">{{ t().education.verify }}</a>
            }
          </div>
        }
      </div>
      <p class="education-note">{{ content().languagesNote }}</p>
    </section>
  `
})
export class EducationPage {
  readonly t = UI;
  readonly content = CONTENT;
}

@Component({
  selector: 'app-contact-page',
  standalone: true,
  template: `
    <section class="contact-section">
      <div class="section-wrap contact-inner">
        <p class="eyebrow pixel-font">{{ t().contact.eyebrow }}</p>
        <h2>{{ t().contact.title[0] }}<br><span>{{ t().contact.title[1] }}</span></h2>
        <p>{{ t().contact.lead }}</p>
        @if (formEnabled) {
          @if (status() === 'sent') {
            <div class="contact-sent" role="status">
              <strong>{{ t().contact.sent }}</strong>
              <p>{{ t().contact.thanks }}</p>
              <button class="text-link" type="button" (click)="status.set('idle')">{{ t().contact.another }}</button>
            </div>
          } @else {
            <form class="contact-form" (submit)="send($event)">
              <div class="contact-form-row">
                <label>{{ t().contact.name }}<input name="name" type="text" required maxlength="100" autocomplete="name" /></label>
                <label>{{ t().contact.email }}<input name="email" type="email" required maxlength="200" autocomplete="email" /></label>
              </div>
              <label>{{ t().contact.message }}<textarea name="message" required rows="5" maxlength="5000"></textarea></label>
              <!-- Honeypot: real people leave this empty, bots fill it in. -->
              <input class="contact-botcheck" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" />
              <div class="contact-actions">
                <button class="button primary" type="submit" [disabled]="status() === 'sending'">{{ status() === 'sending' ? t().contact.sending : t().contact.send }}</button>
                @if (status() === 'error') {
                  <span class="contact-error" role="alert">{{ t().contact.error(!!email) }}</span>
                }
              </div>
            </form>
          }
        }
        @if (email) {
          <div class="contact-actions">
            <button class="button" [class.primary]="!formEnabled" [class.secondary]="formEnabled" type="button" (click)="copyEmail()">{{ copied() ? t().contact.copied : t().contact.copy }}</button>
            <a class="button secondary" [href]="'mailto:' + email">{{ t().contact.sendEmail }}</a>
          </div>
        }
        <div class="contact-socials"><a [href]="linkedInUrl" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a [href]="githubUrl" target="_blank" rel="noopener noreferrer">GitHub ↗</a>@if (email) {<span>{{ email }}</span>}</div>
      </div>
    </section>
  `
})
export class ContactPage {
  readonly t = UI;
  readonly email = EMAIL;
  readonly formEnabled = !!LIVE_CONFIG.contact.web3formsKey;
  readonly linkedInUrl = LINKEDIN_URL;
  readonly githubUrl = GITHUB_URL;
  readonly copied = signal(false);
  readonly status = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async copyEmail(): Promise<void> {
    await navigator.clipboard.writeText(this.email);
    this.copied.set(true);
    window.setTimeout(() => this.copied.set(false), 1800);
  }

  async send(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | null;
    if (field('botcheck')?.checked) return;
    const data: Record<string, string> = {
      name: field('name')?.value.trim() ?? '',
      email: field('email')?.value.trim() ?? '',
      message: field('message')?.value.trim() ?? ''
    };
    this.status.set('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: LIVE_CONFIG.contact.web3formsKey,
          subject: `Portfolio message from ${data['name']}`,
          from_name: 'Portfolio contact form',
          name: data['name'],
          email: data['email'],
          replyto: data['email'],
          message: data['message']
        })
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error('send failed');
      form.reset();
      this.status.set('sent');
    } catch {
      this.status.set('error');
    }
  }
}
