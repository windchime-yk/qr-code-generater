import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'qr-code-generater',
    compatibilityDate: '2026-12-20'
  }
});
