# Task19 review: test-only HTML language lookup

Read task19-brief.md/report.md. Base0f23284ea, candidateuncommittedonefile. ReproactualpublishedPTfixture oldpt-br expectationfailscorrectHTMLpt-BR. Existingbuildfile158tests/typecheck63files0err0warn passed. No runtime/copy/glossary/proof changes. Scopeactualtestsemantics/typecorrectness only; reportconcretefindings.

```diff
diff --git a/apps/help/test/build.test.ts b/apps/help/test/build.test.ts
index cf4ac66d5..12e200b7f 100644
--- a/apps/help/test/build.test.ts
+++ b/apps/help/test/build.test.ts
@@ -1,13 +1,14 @@
 import {it,expect} from 'vitest';
 import {readFileSync,existsSync,readdirSync} from 'node:fs';
 import {parseArticle,articlePath} from '../src/lib/content';
+import {languageTags,type Locale} from '../src/lib/locales';
 import {inMonorepo} from './monorepo';
 it('emits published English HTML and excludes drafts and search from the sitemap',()=>{
   const catalog=JSON.parse(readFileSync('generated/catalog.json','utf8'));
   const sitemap=readFileSync('dist/sitemap.xml','utf8');
   for(const a of catalog){const route=articlePath(a),file=`dist${route}/index.html`;
     if(a.status==='draft'){expect(existsSync(file)).toBe(false);expect(sitemap).not.toContain(`<loc>https://help.dosya.dev${route}</loc>`);continue;}
-    const html=readFileSync(file,'utf8');expect(html).toContain(`<html lang="${a.locale}">`);expect(html).toContain(`href="https://help.dosya.dev${route}"`);expect(sitemap).toContain(route);
+    const html=readFileSync(file,'utf8');expect(html).toContain(`<html lang="${languageTags[a.locale as Locale]}">`);expect(html).toContain(`href="https://help.dosya.dev${route}"`);expect(sitemap).toContain(route);
   }
   expect(sitemap).not.toContain('<loc>https://help.dosya.dev/search</loc>');expect(existsSync('dist/en')).toBe(false);
 });

```
