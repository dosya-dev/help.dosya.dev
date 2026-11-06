import { defineConfig } from 'astro/config';
import localizeArticleLinks from './scripts/localized-links.mjs';
export default defineConfig({
  site:'https://help.dosya.dev',output:'static',trailingSlash:'never',
  integrations:[{name:'help-localized-links',hooks:{
    'astro:config:setup':({command,updateConfig})=>updateConfig({
      markdown:{remarkPlugins:[[localizeArticleLinks,{includeDrafts:command==='dev'}]]},
    }),
  }}],
});
