import { Injectable, computed, signal } from '@angular/core';
import { LIVE_CONFIG } from '../config';
import { LoadState } from './live-utils';

export interface Track {
  name: string;
  artist: string;
  album: string;
  url: string;
  image: string;
  nowPlaying: boolean;
  playedAt: Date | null;
}

export interface TopArtist { name: string; url: string; image: string; }

/** What /api/music returns (see functions/api/music.js). */
interface MusicResponse {
  profileUrl?: string;
  tracks?: (Omit<Track, 'playedAt'> & { playedAt: string | null })[];
  topArtists?: TopArtist[];
  error?: string;
}

/** How many past plays the history shows. */
export const HISTORY_SIZE = 5;
const STORAGE_KEY = 'live:music:spotify-tracks';

@Injectable({ providedIn: 'root' })
export class MusicService {
  /** False when /api/music isn't available (e.g. the function isn't deployed). */
  readonly configured = signal(true);
  readonly profileUrl = signal('https://open.spotify.com');

  readonly state = signal<LoadState>('idle');
  /** Seeded from the last good response so a slow or failed call never blanks the widgets. */
  readonly tracks = signal<Track[]>(loadSaved());
  readonly topArtists = signal<TopArtist[]>([]);
  readonly current = computed<Track | null>(() => this.tracks().at(0) ?? null);
  /** The last finished plays, newest first, without the track playing right now. */
  readonly history = computed<Track[]>(() => this.tracks().filter(t => !t.nowPlaying).slice(0, HISTORY_SIZE));

  private timer?: number;
  private subscribers = 0;

  /** Start polling (every 30s) while at least one component is watching. Returns a stop function. */
  watch(): () => void {
    this.subscribers++;
    if (this.subscribers === 1) {
      void this.refresh();
      this.timer = window.setInterval(() => void this.refresh(), 30_000);
    }
    return () => {
      this.subscribers = Math.max(0, this.subscribers - 1);
      if (this.subscribers === 0) window.clearInterval(this.timer);
    };
  }

  private async refresh(): Promise<void> {
    if (!this.configured()) return;
    if (this.state() !== 'ready') this.state.set('loading');
    try {
      const response = await fetch(LIVE_CONFIG.music.endpoint, { headers: { Accept: 'application/json' } });
      // Before the function is deployed, this path returns the HTML page, not JSON.
      const isJson = response.headers.get('content-type')?.includes('application/json');
      // A 404 means nothing answers this path (e.g. the dev proxy points nowhere): same as not set up.
      const data = isJson && response.status !== 404 ? ((await response.json()) as MusicResponse) : { error: 'not-configured' };
      if (data.error === 'not-configured') {
        this.configured.set(false);
        window.clearInterval(this.timer);
        return;
      }
      if (!response.ok || data.error) throw new Error(data.error ?? String(response.status));

      if (data.profileUrl) this.profileUrl.set(data.profileUrl);
      if (data.topArtists?.length) this.topArtists.set(data.topArtists);
      const tracks = (data.tracks ?? []).map(t => ({ ...t, playedAt: t.playedAt ? new Date(t.playedAt) : null }));
      // An empty answer right after a non-empty one is usually a hiccup: keep what we had.
      if (tracks.length || !this.tracks().length) {
        this.tracks.set(tracks);
        save(tracks);
      }
      this.state.set('ready');
    } catch {
      this.state.set(this.tracks().length ? 'ready' : 'error');
    }
  }
}

function save(tracks: Track[]): void {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tracks)); } catch { /* storage unavailable */ }
}

function loadSaved(): Track[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    // A saved "now playing" flag is stale by definition, so restore everything as already played.
    return (JSON.parse(raw) as Track[]).map(t => ({ ...t, nowPlaying: false, playedAt: t.playedAt ? new Date(t.playedAt) : null }));
  } catch {
    return [];
  }
}
