// Cloudflare Pages Function: GET /api/music → { profileUrl, tracks: [...], topArtists: [...] } from Spotify.
//
// It needs three secrets, set once in Cloudflare (Workers & Pages → yberbeche → Settings → Variables and Secrets,
// or `npx wrangler pages secret put <NAME> --project-name yberbeche`):
//   SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN
// Get the refresh token with `node scripts/spotify-auth.mjs` (see README).
// Secrets live only on Cloudflare: the browser never sees them.

const HISTORY = 6; // a few more than the site shows, in case the newest one is the track playing now
const CACHE_SECONDS = 30;

export async function onRequestGet({ request, env, waitUntil }) {
  if (!env.SPOTIFY_CLIENT_ID || !env.SPOTIFY_CLIENT_SECRET || !env.SPOTIFY_REFRESH_TOKEN) {
    return json({ error: 'not-configured' }, 503);
  }

  // Every visitor polls every 30s; answer from the edge cache so Spotify sees at most one call per 30s.
  const cache = caches.default;
  const cacheKey = new Request(new URL('/api/music', request.url).toString());
  const hit = await cache.match(cacheKey);
  if (hit) return hit;

  try {
    const token = await accessToken(env);
    const [now, recent, top, me] = await Promise.all([
      // Optional: if Spotify refuses this one, the recent plays are still worth showing.
      spotify(token, '/me/player/currently-playing').catch(() => null),
      spotify(token, `/me/player/recently-played?limit=${HISTORY}`),
      spotify(token, '/me/top/artists?time_range=short_term&limit=8').catch(() => null),
      spotify(token, '/me').catch(() => null)
    ]);

    const tracks = (recent?.items ?? []).map(i => toTrack(i.track, false, i.played_at));
    if (now?.is_playing && now.item?.type === 'track') {
      const playing = toTrack(now.item, true, null);
      // Drop the same song from the history if it was just played, so it isn't listed twice.
      tracks.unshift(playing);
      if (tracks[1]?.url === playing.url) tracks.splice(1, 1);
    }

    const body = {
      profileUrl: me?.external_urls?.spotify ?? 'https://open.spotify.com',
      tracks: tracks.slice(0, HISTORY),
      topArtists: (top?.items ?? []).map(a => ({ name: a.name, url: a.external_urls?.spotify ?? '', image: smallest(a.images) }))
    };
    const response = json(body, 200, { 'Cache-Control': `public, max-age=${CACHE_SECONDS}` });
    waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch (error) {
    return json({ error: 'spotify-unavailable', detail: String(error && error.message || error) }, 502);
  }
}

async function accessToken(env) {
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + btoa(`${env.SPOTIFY_CLIENT_ID}:${env.SPOTIFY_CLIENT_SECRET}`),
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: env.SPOTIFY_REFRESH_TOKEN })
  });
  if (!response.ok) throw new Error(`token ${response.status}`);
  return (await response.json()).access_token;
}

async function spotify(token, path) {
  const response = await fetch('https://api.spotify.com/v1' + path, { headers: { Authorization: `Bearer ${token}` } });
  if (response.status === 204) return null; // nothing playing
  if (!response.ok) {
    // Spotify explains refusals as { error: { message } } or as plain text; keep it so the reason shows up in the API answer.
    const text = await response.text().catch(() => '');
    let reason = text.trim().slice(0, 200);
    try { reason = JSON.parse(text)?.error?.message ?? reason; } catch { /* plain text */ }
    throw new Error(`${path} ${response.status}${reason ? ': ' + reason : ''}`);
  }
  return response.json();
}

function toTrack(track, nowPlaying, playedAt) {
  return {
    name: track.name,
    artist: (track.artists ?? []).map(a => a.name).join(', '),
    album: track.album?.name ?? '',
    url: track.external_urls?.spotify ?? '',
    image: biggest(track.album?.images),
    nowPlaying,
    playedAt
  };
}

function biggest(images) {
  return images?.[0]?.url ?? '';
}

function smallest(images) {
  return images?.length ? images[images.length - 1].url : '';
}

function json(body, status, headers = {}) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers } });
}
