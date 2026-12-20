import assert from 'node:assert/strict';

const target = new URL(process.argv[2] || 'http://127.0.0.1:4173/');
assert(['http:', 'https:'].includes(target.protocol), 'Use an HTTP(S) URL');
const response = await fetch(target, { signal: AbortSignal.timeout(15000) });
assert.equal(response.status, 200, 'Page must return HTTP 200');
assert.match(response.headers.get('content-type') || '', /text\/html/i);
const html = await response.text();
const fixture = html.match(/<script\b[^>]*\bid=["']leadboard-static-data["'][^>]*>([\s\S]*?)<\/script>/i);
assert(fixture, 'Embedded fixture missing');
const { config, leads } = JSON.parse(fixture[1]);
assert.equal(config.statuses.length, 5);
assert.equal(leads.length, 18);
assert.equal(leads.filter(lead => lead.status === 'qualified').length, 4);
const assets = [...html.matchAll(/\b(?:src|href)=["']([^"']+\.(?:js|css))["']/gi)].map(m => m[1]);
assert(assets.some(a => a.endsWith('.js')) && assets.some(a => a.endsWith('.css')), 'JS or CSS missing');
for (const asset of assets) {
  const url = new URL(asset, response.url);
  assert.equal(url.origin, new URL(response.url).origin, 'Expected same-origin asset');
  const result = await fetch(url, { signal: AbortSignal.timeout(15000) });
  assert.equal(result.status, 200, `${url}: HTTP ${result.status}`);
  assert.match(result.headers.get('content-type') || '', asset.endsWith('.css') ? /text\/css/i : /(?:javascript|ecmascript)/i);
  assert((await result.arrayBuffer()).byteLength > 0, `${url}: empty asset`);
  console.log(`PASS ${url.pathname}`);
}
console.log(`PASS ${response.url}: HTTP 200, 18 leads, 5 statuses, 4 qualified, ${assets.length} assets`);
