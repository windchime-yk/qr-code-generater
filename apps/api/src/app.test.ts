import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import app from './app.ts';

const request = (path: string) => app.fetch(new Request(`http://localhost${path}`));

describe('GET /api', () => {
  it('type=png で PNG を返す', async () => {
    const res = await request('/api?url=https://example.com&type=png&width=200');
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('content-type'), 'image/png');
    const signature = new Uint8Array(await res.arrayBuffer()).slice(0, 8);
    assert.deepEqual([...signature], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  });

  it('type を省略すると PNG を返す', async () => {
    const res = await request('/api?url=https://example.com');
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('content-type'), 'image/png');
  });

  it('type=svg で指定した幅と色の SVG を返す', async () => {
    const res = await request(
      '/api?url=https://example.com&type=svg&width=200&qrcolor=ff0000ff&bgcolor=00ff00ff'
    );
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('content-type'), 'image/svg+xml');
    const svg = await res.text();
    assert.match(svg, /^<svg /);
    assert.match(svg, /width="200"/);
    assert.match(svg, /#ff0000/i);
    assert.match(svg, /#00ff00/i);
  });

  it('url がないと 400 を返す', async () => {
    const res = await request('/api?type=png');
    assert.equal(res.status, 400);
    assert.deepEqual(await res.json(), {
      status: 400,
      message: 'クエリパラメータに`url`を設定してください'
    });
  });

  it('対応していない type だと 400 を返す', async () => {
    const res = await request('/api?url=https://example.com&type=gif');
    assert.equal(res.status, 400);
    assert.deepEqual(await res.json(), {
      status: 400,
      message: '`type`でpngかsvgを設定してください'
    });
  });
});

describe('存在しないパス', () => {
  it('404 を返す', async () => {
    const res = await request('/api/nope');
    assert.equal(res.status, 404);
    assert.deepEqual(await res.json(), {
      status: 404,
      message: 'お探しのページは存在しません'
    });
  });
});
