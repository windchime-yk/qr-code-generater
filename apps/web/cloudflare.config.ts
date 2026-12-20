import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'qr-code-generater',
    compatibilityDate: '2026-08-02',
    // /api の QR コード生成（node-qrcode）が PNG の圧縮に node:zlib を使う
    compatibilityFlags: ['nodejs_compat']
  }
});
