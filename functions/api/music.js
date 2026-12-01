// Cloudflare Pages Function: GET /api/music → { profileUrl, tracks: [...], topArtists: [...] }
//
// Reads my public ListenBrainz profile (free, no key), which records what I play on Spotify.
// Album covers come from Spotify's public oEmbed endpoint (no key), or the Cover Art Archive.
// Answers are cached at the edge, so visitors polling every 30s cost at most one ListenBrainz call per 30s.

const USER = 'yberbec';
const API = `https://api.listenbrainz.org/1`;
const HISTORY = 6; // a few more than the site shows, in case the newest one is the track playing now
const CACHE_SECONDS = 30;
const COVER_CACHE_SECONDS = 7 * 24 * 3600;

export async function onRequestGet({ request, waitUntil }) {
  const cache = caches.default;
  const cacheKey = new Request(new URL('/api/music', request.url).toString());
  const hit = await cache.match(cacheKey);
  if (hit) return hit;

  try {
    const [now, recent, top] = await Promise.all([
      listenbrainz(`/user/${USER}/playing-now`).catch(() => null),
      listenbrainz(`/user/${USER}/listens?count=${HISTORY}`),
      listenbrainz(`/stats/user/${USER}/artists?range=this_month&count=8`).catch(() => null)
    ]);

    const tracks = (recent?.payload?.listens ?? []).map(l => toTrack(l, false));
    const playing = now?.payload?.listens?.[0];
    if (playing) {
      const track = toTrack(playing, true);
      // The song playing now is often also the newest finished listen: don't list it twice.
      if (sameSong(tracks[0], track)) tracks.shift();
      tracks.unshift(track);
    }
    const shown = tracks.slice(0, HISTORY);
    await Promise.all(shown.map(async t => { t.image = await cover(t, waitUntil); delete t.cover; }));

    const body = {
      profileUrl: `https://listenbrainz.org/user/${USER}/`,
      tracks: shown,
      topArtists: (top?.payload?.artists ?? []).map(a => ({
        name: a.artist_name,
        url: a.artist_mbid ? `https://listenbrainz.org/artist/${a.artist_mbid}/` : `https://listenbrainz.org/user/${USER}/stats/`,
        image: ''
      }))
    };
    const response = json(body, 200, { 'Cache-Control': `public, max-age=${CACHE_SECONDS}` });
    waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch (error) {
    return json({ error: 'music-unavailable', detail: String((error && error.message) || error) }, 502);
  }
}

async function listenbrainz(path) {
  const response = await fetch(API + path, { headers: { Accept: 'application/json' } });
  if (response.status === 204) return null; // no stats yet
  if (!response.ok) throw new Error(`${path} ${response.status}`);
  return response.json();
}

function toTrack(listen, nowPlaying) {
  const meta = listen.track_metadata ?? {};
  const info = meta.additional_info ?? {};
  const mapping = meta.mbid_mapping ?? {};
  const spotifyUrl = info.origin_url?.startsWith('https://open.spotify.com/') ? info.origin_url
    : info.spotify_id?.startsWith('https://open.spotify.com/') ? info.spotify_id : '';
  return {
    name: meta.track_name ?? '',
    artist: meta.artist_name ?? '',
    album: meta.release_name ?? '',
    url: spotifyUrl || (mapping.recording_mbid ? `https://listenbrainz.org/track/${mapping.recording_mbid}/` : `https://listenbrainz.org/user/${USER}/`),
    image: '',
    nowPlaying,
    playedAt: !nowPlaying && listen.listened_at ? new Date(listen.listened_at * 1000).toISOString() : null,
    cover: { spotifyUrl, release: mapping.caa_release_mbid, id: mapping.caa_id }
  };
}

function sameSong(a, b) {
  return !!a && !!b && a.name === b.name && a.artist === b.artist;
}

/** Album cover: Spotify's public oEmbed thumbnail (cached for a week), else the Cover Art Archive. */
async function cover(track, waitUntil) {
  const { spotifyUrl, release, id } = track.cover;
  if (spotifyUrl) {
    const key = new Request('https://covers.internal/' + encodeURIComponent(spotifyUrl));
    const cached = await caches.default.match(key);
    if (cached) return cached.text();
    try {
      const response = await fetch('https://open.spotify.com/oembed?url=' + encodeURIComponent(spotifyUrl));
      if (response.ok) {
        const url = (await response.json()).thumbnail_url ?? '';
        if (url) waitUntil(caches.default.put(key, new Response(url, { headers: { 'Cache-Control': `public, max-age=${COVER_CACHE_SECONDS}` } })));
        if (url) return url;
      }
    } catch { /* fall through */ }
  }
  return release && id ? `https://coverartarchive.org/release/${release}/${id}-250.jpg` : '';
}

function json(body, status, headers = {}) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers } });
}
