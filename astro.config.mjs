// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages ünvanı və alt-qovluğu workflow avtomatik ötürür (.github/workflows/deploy.yml)
export default defineConfig({
  site: process.env.SITE_URL || 'https://sadiqsadiqli.github.io',
  base: process.env.BASE_PATH || '/',
  // Content-Security-Policy: yalnız saytın öz kodu işləyir
  security: {
    csp: {
      algorithm: 'SHA-256',
      directives: ["default-src 'self'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-src 'none'"],
      styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }] },
      scriptDirective: { resources: ["'self'"] },
    },
  },
});
