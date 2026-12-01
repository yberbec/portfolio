import { Component, OnDestroy, OnInit, computed, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../data/portfolio.data';
import { GithubService } from '../live/github.service';
import { HISTORY_SIZE, MusicService } from '../live/music.service';
import { WeatherService } from '../live/weather.service';
import { DayStripComponent } from '../live/live-widgets';
import { shortDate, timeAgo } from '../live/live-utils';
import { shipText } from '../live/github.service';
import { UI } from '../i18n/ui';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink, DecimalPipe, DayStripComponent],
  template: `
    <section class="hero section-wrap">
      <div class="hero-copy">
        <div class="status-line"><span class="status-dot"></span> {{ ui().home.status }} <span class="status-location">· MONTRÉAL, CA</span></div>
        <p class="eyebrow pixel-font">{{ ui().home.hello }}</p>
        <h1>Yahya<br><span>Berbeche</span><span class="period">.</span></h1>
        <h2>{{ ui().home.role }}</h2>
        <p class="intro">{{ ui().home.intro }}</p>
        <div class="hero-actions">
          <a class="button primary" routerLink="/work">{{ ui().home.exploreWork }} <span>↘</span></a>
          <a class="text-link" routerLink="/contact">{{ ui().home.letsTalk }} <span>↗</span></a>
        </div>
        <div class="social-row">
          <a [href]="linkedInUrl" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a [href]="githubUrl" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          @if (email) { <a [href]="'mailto:' + email">Email ↗</a> } @else { <a routerLink="/contact">{{ ui().meta.titles['contact'] }} ↗</a> }
        </div>
      </div>

      <div class="pixel-scene" [attr.aria-label]="ui().home.sceneAria">
        <div class="scene-label pixel-font">DEV ROOM / 001</div>
        <div class="window-frame">
          <div class="window-top"><i></i><i></i><i></i><span>workspace.exe</span></div>
          <div class="window-content">
            <div class="sun"></div><div class="cloud cloud-one"></div><div class="cloud cloud-two"></div>
            <div class="city city-back"></div><div class="city city-front"></div>
            <div class="desk"></div><div class="monitor"><div class="screen-code"><b>01</b> const dev = &#123;<br>&nbsp; stack: <em>'Java'</em>,<br>&nbsp; focus: <em>'Backend'</em><br>&#125;;<br><strong>build(dev);</strong></div></div>
            <div class="monitor-stand"></div><div class="keyboard"></div><div class="plant"><i></i><i></i><i></i></div>
            <div class="mug"></div><div class="chair"></div>
          </div>
        </div>
        <div class="scene-caption pixel-font"><span>▲</span> {{ ui().home.sceneCaption }}</div>
      </div>
    </section>

    <section id="room" class="room-section section-wrap">
      <div class="section-heading">
        <div><p class="eyebrow pixel-font">{{ ui().home.roomEyebrow }}</p><h2>{{ ui().home.roomTitle[0] }}<span>{{ ui().home.roomTitle[1] }}</span></h2></div>
        <span class="muted mono">{{ ui().home.roomClick }}</span>
      </div>
      <p class="room-intro">{{ ui().home.roomIntro }}</p>
      <div class="room-game">
        <div class="room-hud"><span class="pixel-font">YB_WORKSPACE.EXE</span><span class="room-live"><i></i> {{ weather.label().toUpperCase() }}</span></div>
        <div class="room-scene" [class.is-night]="!weather.isDay()">
          <div class="room-window" [title]="weather.label()">
            <div class="window-sky" [attr.data-sky]="weather.sky()" [class.night]="!weather.isDay()">
              <span class="pixel-stars"></span>
              <span class="pixel-sun"></span><span class="pixel-cloud cloud-a"></span><span class="pixel-cloud cloud-b"></span>
              <span class="pixel-precip"></span>
              <div class="pixel-skyline"></div>
            </div>
            <div class="window-sill"></div>
          </div>
          <a class="room-hotspot hotspot-cork" routerLink="/shipping" [attr.aria-label]="ui().home.shippingAria + shipLabel()">
            <span class="cork-pixel"><i></i><i></i><i></i><i></i></span>
            <span class="hotspot-label">{{ shipLabel() }}</span>
          </a>
          <div class="room-shelf"><div class="shelf-books"><i></i><i></i><i></i><i></i><i></i></div><div class="shelf-plants">✦</div></div>
          <a class="room-hotspot hotspot-books" routerLink="/skills" [attr.aria-label]="ui().home.skillsAria"><span class="hotspot-icon">▤</span><span class="hotspot-label">{{ ui().home.bookshelf }}</span></a>
          <div class="room-desk-top"></div><div class="room-desk-leg leg-left"></div><div class="room-desk-leg leg-right"></div>
          <a class="room-hotspot hotspot-monitor" routerLink="/work" [attr.aria-label]="ui().home.projectsAria">
            <span class="monitor-pixel">
              <b>YB</b>
              @if (gh.latest(); as last) {
                <small class="monitor-live">{{ last.repo }}<br>{{ last.kind.toUpperCase() }} ✓<br>{{ ago(last.date) }}</small>
              } @else {
                <small>0101<br>JAVA<br>BUILD ✓</small>
              }
            </span>
            <span class="hotspot-label">PROJECTS.EXE</span>
          </a>
          <a class="room-hotspot hotspot-record" routerLink="/music" [attr.aria-label]="ui().home.musicAria + musicLabel()">
            <span class="record-pixel" [class.spinning]="music.current()?.nowPlaying"><i></i></span><span class="record-stand"></span>
            <span class="hotspot-label">{{ musicLabel() }}</span>
          </a>
          <a class="room-hotspot hotspot-laptop" routerLink="/experience" [attr.aria-label]="ui().home.experienceAria"><span class="laptop-pixel"><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="hotspot-label">{{ ui().home.experience }}</span></a>
          <a class="room-hotspot hotspot-mug" routerLink="/about" [attr.aria-label]="ui().home.aboutAria"><span class="mug-pixel">Y</span><span class="hotspot-label">{{ ui().home.aboutMe }}</span></a>
          <a class="room-hotspot hotspot-terminal" routerLink="/contact" [attr.aria-label]="ui().home.contactAria"><span class="terminal-pixel"><b>&gt;_</b></span><span class="hotspot-label">{{ ui().home.contact }}</span></a>
          <div class="room-rug"></div><div class="room-chair"></div>
          <div class="room-floor"></div>
          <div class="room-player"><span class="player-head"></span><span class="player-body"></span><span class="player-leg one"></span><span class="player-leg two"></span></div>
        </div>
        <div class="room-footer"><span>{{ ui().home.roomTip }}</span><span>{{ ui().home.roomPlace }}</span></div>
      </div>
      <div class="room-hint"><span class="hint-key">↖</span> {{ ui().home.roomHint[0] }}<kbd>/</kbd>{{ ui().home.roomHint[1] }}</div>
    </section>

    <section class="content-section section-wrap live-section">
      <div class="section-heading"><div><p class="eyebrow pixel-font">{{ ui().home.liveEyebrow }}</p><h2>{{ ui().home.liveTitle[0] }}<span>{{ ui().home.liveTitle[1] }}</span></h2></div><span class="muted mono">{{ ui().home.updatedLive }}</span></div>
      <div class="live-grid">
        <a class="live-card live-tile" routerLink="/music">
          <span class="live-tile-label mono">{{ ui().home.listening }}</span>
          @if (!music.configured()) {
            <strong>{{ ui().home.unplugged }}</strong><p>{{ ui().home.unpluggedText }}</p>
          } @else if (music.current(); as t) {
            <strong>{{ t.name }}</strong>
            <p>{{ t.artist }} · {{ t.nowPlaying ? ui().home.playingNow : ago(t.playedAt!) }}</p>
            @if (earlierTracks().length) {
              <ol class="tile-history" [attr.aria-label]="ui().home.earlierPlays">
                @for (e of earlierTracks(); track $index) {
                  <li><b>{{ e.name }}</b> · {{ e.artist }}</li>
                }
              </ol>
            }
          } @else if (music.state() === 'ready') {
            <strong>{{ ui().home.quiet }}</strong><p>{{ ui().home.noPlays }}</p>
          } @else {
            <strong>…</strong><p>{{ ui().home.tuningIn }}</p>
          }
          <span class="page-index-arrow" aria-hidden="true">↗</span>
        </a>
        <a class="live-card live-tile" routerLink="/shipping">
          <span class="live-tile-label mono">{{ ui().home.shippingTile }}</span>
          @if (gh.latest(); as last) {
            <strong>{{ last.repo }} {{ shipText(last) }}</strong>
            <p>{{ ago(last.date) }}</p>
          } @else {
            <strong>{{ gh.state() === 'error' ? ui().home.githubResting : '…' }}</strong><p>{{ ui().home.publicActivity }}</p>
          }
          @if (gh.recentDays().length) {
            <app-day-strip [days]="gh.recentDays()" />
          }
          <span class="page-index-arrow" aria-hidden="true">↗</span>
        </a>
        <div class="live-card live-tile">
          <span class="live-tile-label mono">◐ {{ weather.city.toUpperCase() }}</span>
          <strong>{{ weather.time() }}@if (weather.temperature() !== null) { · {{ weather.temperature()! | number: '1.0-0' }}°C }</strong>
          <p>{{ ui().home.weatherText(weather.isDay(), weather.city, weather.skyLabel()) }}</p>
        </div>
      </div>
    </section>

    <section class="ticker" [attr.aria-label]="ui().home.techStack">
      <div>JAVA <b>✳</b> SPRING BOOT <b>✳</b> REST API <b>✳</b> SQL <b>✳</b> ANGULAR <b>✳</b> DOCKER <b>✳</b> JAVA <b>✳</b> SPRING BOOT <b>✳</b> REST API <b>✳</b> SQL <b>✳</b></div>
    </section>

    <section class="content-section section-wrap">
      <div class="section-heading"><div><p class="eyebrow pixel-font">{{ ui().home.siteMap }}</p><h2>{{ ui().home.whereNext[0] }}<span>{{ ui().home.whereNext[1] }}</span></h2></div></div>
      <div class="page-index">
        @for (page of ui().home.pages; track page.path) {
          <a class="page-index-card" [routerLink]="page.path">
            <span class="project-meta mono">{{ page.number }}</span>
            <strong>{{ page.title }}</strong>
            <p>{{ page.blurb }}</p>
            <span class="page-index-arrow" aria-hidden="true">↗</span>
          </a>
        }
      </div>
    </section>
  `
})
export class HomePage implements OnInit, OnDestroy {
  readonly gh = inject(GithubService);
  readonly music = inject(MusicService);
  readonly weather = inject(WeatherService);
  ago = timeAgo;
  shipText = shipText;
  readonly ui = UI;
  private stopMusic?: () => void;

  readonly shipLabel = computed(() => {
    const last = this.gh.latest();
    return last ? UI().home.shipped(shortDate(last.date).toUpperCase()) : UI().home.shipping;
  });

  /** Plays before the headline track, so headline + list = the last 5 songs. */
  readonly earlierTracks = computed(() => {
    const current = this.music.current();
    return this.music.history().filter(t => t !== current).slice(0, HISTORY_SIZE - 1);
  });

  readonly musicLabel = computed(() => {
    const t = this.music.current();
    if (!t) return UI().home.music;
    const text = `${t.name} · ${t.artist}`;
    return (t.nowPlaying ? '▶ ' : '♪ ') + (text.length > 26 ? text.slice(0, 25) + '…' : text);
  });

  ngOnInit(): void {
    void this.gh.load();
    this.weather.start();
    this.stopMusic = this.music.watch();
  }

  ngOnDestroy(): void {
    this.stopMusic?.();
  }

  readonly email = EMAIL;
  readonly linkedInUrl = LINKEDIN_URL;
  readonly githubUrl = GITHUB_URL;
}
