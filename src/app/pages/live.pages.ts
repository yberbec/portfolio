import { Component, OnDestroy, OnInit, computed, inject } from '@angular/core';
import { GithubService } from '../live/github.service';
import { MusicService } from '../live/music.service';
import { ContributionGraphComponent, ShipFeedComponent } from '../live/live-widgets';
import { timeAgo } from '../live/live-utils';
import { LIVE_CONFIG } from '../config';
import { UI } from '../i18n/ui';
import { locale } from '../i18n/lang';

@Component({
  selector: 'app-shipping-page',
  standalone: true,
  imports: [ContributionGraphComponent, ShipFeedComponent],
  template: `
    <section class="content-section section-wrap">
      <div class="section-heading">
        <div><p class="eyebrow pixel-font">{{ t().shipping.eyebrow }}</p><h2>{{ t().shipping.title[0] }}<span>{{ t().shipping.title[1] }}</span></h2></div>
        <span class="muted mono">{{ t().shipping.side }}</span>
      </div>
      <p class="live-lead">{{ t().shipping.lead }}</p>

      @switch (gh.state()) {
        @case ('error') {
          <div class="live-card live-empty">{{ t().shipping.error }} <a class="text-link" [href]="gh.profileUrl" target="_blank" rel="noopener noreferrer">{{ t().shipping.seeProfile }}</a></div>
        }
        @case ('ready') {
          <div class="live-card">
            <div class="live-card-head">
              <h3>{{ t().shipping.contributions(gh.yearTotal()) }}</h3>
              <a class="text-link" [href]="gh.profileUrl" target="_blank" rel="noopener noreferrer">github.com/{{ user }} ↗</a>
            </div>
            <app-contribution-graph [days]="gh.calendar()" />
          </div>

          <div class="ship-columns">
            <div class="live-card">
              <div class="live-card-head"><h3>{{ t().shipping.latest }}</h3></div>
              <app-ship-feed [items]="gh.feed()" />
            </div>
            <div class="live-card">
              <div class="live-card-head"><h3>{{ t().shipping.busiest }}</h3></div>
              <ol class="busy-days">
                @for (d of busiest(); track d.date) {
                  <li><span class="mono">{{ d.label }}</span><i [style.width.%]="d.pct"></i><b>{{ d.count }}</b></li>
                } @empty {
                  <li class="ship-empty">{{ t().shipping.noContrib }}</li>
                }
              </ol>
              @if (gh.fetchedAt(); as at) {
                <p class="live-footnote mono">{{ t().shipping.counted(ago(at)) }}</p>
              }
            </div>
          </div>
        }
        @default {
          <div class="live-card live-skeleton" aria-busy="true">{{ t().shipping.loading }}</div>
        }
      }
    </section>
  `
})
export class ShippingPage implements OnInit {
  readonly gh = inject(GithubService);
  readonly user = LIVE_CONFIG.github.user;
  readonly t = UI;
  ago = timeAgo;

  readonly busiest = computed(() => {
    const days = [...this.gh.calendar()].filter(d => d.count > 0).sort((a, b) => b.count - a.count).slice(0, 6);
    const max = days[0]?.count ?? 1;
    return days.map(d => ({
      ...d,
      pct: (d.count / max) * 100,
      label: new Date(d.date + 'T12:00:00').toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' })
    }));
  });

  ngOnInit(): void {
    void this.gh.load();
  }
}

@Component({
  selector: 'app-music-page',
  standalone: true,
  template: `
    <section class="content-section section-wrap">
      <div class="section-heading">
        <div><p class="eyebrow pixel-font">{{ t().music.eyebrow }}</p><h2>{{ t().music.title[0] }}<span>{{ t().music.title[1] }}</span></h2></div>
        <span class="muted mono">{{ t().music.side }}</span>
      </div>

      @if (!music.configured()) {
        <div class="live-card live-empty">
          <h3>{{ t().music.notPlugged }}</h3>
          <p>{{ t().music.notPluggedText }}</p>
        </div>
      } @else {
        @if (music.current(); as track) {
          <a class="now-playing live-card" [href]="track.url" target="_blank" rel="noopener noreferrer">
            <div class="vinyl" [class.spinning]="track.nowPlaying">
              @if (track.image) { <img [src]="track.image" alt="" /> }
            </div>
            <div>
              <p class="eyebrow pixel-font">{{ track.nowPlaying ? t().music.nowPlaying : t().music.lastPlayed }}</p>
              <h3>{{ track.name }}</h3>
              <p class="now-artist">{{ track.artist }}@if (track.album) { · {{ track.album }} }</p>
              @if (track.playedAt) { <p class="live-footnote mono">{{ ago(track.playedAt) }}</p> }
            </div>
          </a>
        } @else if (music.state() === 'ready') {
          <div class="live-card live-empty">
            <h3>{{ t().music.quiet }}</h3>
            <p>{{ t().music.quietText }}<a class="text-link" [href]="music.profileUrl()" target="_blank" rel="noopener noreferrer">ListenBrainz ↗</a></p>
          </div>
        } @else if (music.state() === 'error') {
          <div class="live-card live-empty">{{ t().music.error }} <a class="text-link" [href]="music.profileUrl()" target="_blank" rel="noopener noreferrer">{{ t().music.openProfile }}</a></div>
        } @else {
          <div class="live-card live-skeleton" aria-busy="true">{{ t().music.dropping }}</div>
        }

        @if (music.history().length || music.topArtists().length) {
        <div class="ship-columns">
          <div class="live-card">
            <div class="live-card-head"><h3>{{ t().music.lastPlays(music.history().length) }}</h3><a class="text-link" [href]="music.profileUrl()" target="_blank" rel="noopener noreferrer">ListenBrainz ↗</a></div>
            <ol class="track-list">
              @for (t of music.history(); track $index) {
                <li>
                  @if (t.image) { <img [src]="t.image" alt="" loading="lazy" /> } @else { <span class="track-noart">♪</span> }
                  <a [href]="t.url" target="_blank" rel="noopener noreferrer"><b>{{ t.name }}</b><span>{{ t.artist }}</span></a>
                  <span class="mono ship-when">{{ t.playedAt ? ago(t.playedAt) : ui().music.now }}</span>
                </li>
              }
            </ol>
          </div>
          <div class="live-card">
            <div class="live-card-head"><h3>{{ t().music.topArtists }}</h3></div>
            <ol class="track-list">
              @for (a of music.topArtists(); track a.name; let i = $index) {
                <li>
                  @if (a.image) { <img [src]="a.image" alt="" loading="lazy" /> } @else { <span class="track-noart">♪</span> }
                  <a [href]="a.url" target="_blank" rel="noopener noreferrer"><b>{{ a.name }}</b></a>
                  <span class="mono ship-when">#{{ i + 1 }}</span>
                </li>
              } @empty {
                <li class="ship-empty">{{ t().music.notEnough }}</li>
              }
            </ol>
          </div>
        </div>
        }
      }
    </section>
  `
})
export class MusicPage implements OnInit, OnDestroy {
  readonly music = inject(MusicService);
  readonly t = UI;
  readonly ui = UI;
  ago = timeAgo;
  private stop?: () => void;

  ngOnInit(): void {
    this.stop = this.music.watch();
  }

  ngOnDestroy(): void {
    this.stop?.();
  }
}
