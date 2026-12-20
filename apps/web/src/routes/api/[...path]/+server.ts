import api from '@qr-code-generater/api';
import type { RequestHandler } from './$types';

// /api 以下のリクエストはメソッドを問わずすべて Hono アプリに渡す。
// ルーティング、エラー時の JSON、404 の扱いは API 側で決める
export const fallback: RequestHandler = ({ request }) => api.fetch(request);
