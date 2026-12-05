import { defineConfig } from 'astro/config';
import { createRequire } from 'node:module';
import localizeArticleLinks from './scripts/localized-links.mjs';

// Astro 7 renders Markdown with Satteri by default and only runs remark plugins on
// an explicit unified() processor from @astrojs/markdown-remark; Astro 6 takes
// markdown.remarkPlugins. Support both until every build of this app is on Astro 7.
const require=createRequire(import.meta.url);
const astroMajor=Number(require('astro/package.json').version.split('.')[0]);
const remarkMarkdown=async remarkPlugins=>{
  if(astroMajor<7)return {remarkPlugins};
  const {unified}=await import('@astrojs/markdown-remark');
  return {processor:unified({remarkPlugins})};
};
export default defineConfig({
  site:'https://help.dosya.dev',output:'static',trailingSlash:'never',
  // Never inline a bundled <script> into the HTML: the CSP has no 'unsafe-inline', so every
  // inline script needs its own sha256 (scripts/check-csp-hashes.mjs). As files under
  // /_astro/ they are covered by 'self'.
  vite:{build:{assetsInlineLimit:0}},
  integrations:[{name:'help-localized-links',hooks:{
    'astro:config:setup':async({command,updateConfig})=>updateConfig({
      markdown:await remarkMarkdown([[localizeArticleLinks,{includeDrafts:command==='dev'}]]),
    }),
  }}],
});
