import { defineConfig } from 'astro/config';
import localizeArticleLinks from './scripts/localized-links.mjs';
export default defineConfig({
  site:'https://help.dosya.dev',output:'static',trailingSlash:'never',
  // Never inline a bundled <script> into the HTML: the CSP has no 'unsafe-inline', so every
  // inline script needs its own sha256 (scripts/check-csp-hashes.mjs). As files under
  // /_astro/ they are covered by 'self'.
  vite:{build:{assetsInlineLimit:0}},
  integrations:[{name:'help-localized-links',hooks:{
    'astro:config:setup':({command,updateConfig})=>updateConfig({
      markdown:{remarkPlugins:[[localizeArticleLinks,{includeDrafts:command==='dev'}]]},
    }),
  }}],
});
