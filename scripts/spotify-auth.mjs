// One-time helper: gets a Spotify refresh token for the music widget.
//
// 1. Create an app at https://developer.spotify.com/dashboard
//    and add this Redirect URI to it: http://127.0.0.1:8888/callback
// 2. Run (PowerShell):
//      $env:SPOTIFY_CLIENT_ID = '...'; $env:SPOTIFY_CLIENT_SECRET = '...'; node scripts/spotify-auth.mjs
// 3. Open the printed link, log in to Spotify and accept.
// 4. Store the three values as secrets of the Cloudflare Pages project (see README → Music setup). Never commit them.

import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';

const clientId = process.env.SPOTIFY_CLIENT_ID;
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
if (!clientId || !clientSecret) {
  console.error('Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET first (see the top of this file).');
  process.exit(1);
}

const redirectUri = 'http://127.0.0.1:8888/callback';
const scopes = ['user-read-recently-played', 'user-read-currently-playing', 'user-top-read'];
const state = randomBytes(16).toString('hex');

const authorizeUrl = 'https://accounts.spotify.com/authorize?' + new URLSearchParams({
  response_type: 'code',
  client_id: clientId,
  scope: scopes.join(' '),
  redirect_uri: redirectUri,
  state
});

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', redirectUri);
  if (url.pathname !== '/callback') { res.writeHead(404).end(); return; }

  const code = url.searchParams.get('code');
  if (url.searchParams.get('state') !== state || !code) {
    res.writeHead(400).end('Login was cancelled or the link was stale. Run the script again.');
    return;
  }

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + Buffer.from(`${clientId}:${clientSecret}`).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: redirectUri })
  });
  const data = await response.json();

  if (!response.ok || !data.refresh_token) {
    res.writeHead(500).end('Spotify refused the login. See the terminal.');
    console.error('Spotify answered:', data);
  } else {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Done. You can close this tab and go back to the terminal.');
    console.log('\nRefresh token (keep it secret, store it as SPOTIFY_REFRESH_TOKEN):\n');
    console.log(data.refresh_token + '\n');
  }
  server.close();
});

server.listen(8888, '127.0.0.1', () => {
  console.log('Open this link, log in to Spotify and accept:\n');
  console.log(authorizeUrl + '\n');
});
