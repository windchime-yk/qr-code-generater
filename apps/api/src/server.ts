import { serve } from '@hono/node-server';
import app from './app.ts';

// API 単体をローカルで動かすためのエントリーポイント。
// 本番では apps/web が app.ts を読み込み、同じ Worker で配信する
serve({ fetch: app.fetch, port: 8080 }, (info) => {
  console.log(`http://localhost:${info.port}/api`);
});
