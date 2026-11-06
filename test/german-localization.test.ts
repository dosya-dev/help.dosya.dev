import {afterEach,expect,it} from 'vitest';
import {mkdtemp,mkdir,readFile,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {existsSync,readFileSync} from 'node:fs';
import {ogEntries} from '../scripts/og-data.mjs';
import path from 'node:path';
import {languagePickerLinks,localeFromPath,localePath,translationLinks} from '../src/lib/locales';
import {searchArticles} from '../src/lib/content';
import {buildContent} from '../scripts/content.mjs';
import {sourceHash} from '../scripts/localization.mjs';
import {localizeHelpUrl} from '../scripts/localized-links.mjs';
import {renderLlmsFull,renderLlmsIndex} from '../scripts/llms.mjs';

const roots:string[]=[];
afterEach(async()=>{await Promise.all(roots.splice(0).map(root=>rm(root,{recursive:true,force:true})));});
const english={articleId:'hc-example',locale:'en',revision:4,title:'Example guide',summary:'Learn how to complete the example task safely.',category:'files',articleSlug:'example',status:'published',lastReviewed:'2026-10-20',verification:'Reviewed locally.',related:[],keywords:['example']};
const body='## Steps\n\nRead the guide.\n';
const german={...english,locale:'de',revision:1,title:'Dateien sicher öffnen',summary:'Erfahren Sie, wie Sie Dateien sicher öffnen und prüfen.',sourceRevision:4,sourceHash:sourceHash(english,body)};
const raw=(meta:object,text=body)=>`---\n${JSON.stringify(meta)}\n---\n${text}`;

it('recognizes German prefixes and switches between all registered locales without changing assets',()=>{
  expect(localeFromPath('/de/files/example')).toBe('de');
  expect(localeFromPath('/developers')).toBe('en');
  expect(localePath('/tr/files/example?q=1#steps','de')).toBe('/de/files/example?q=1#steps');
  expect(localePath('/de/files/example','en')).toBe('/files/example');
  expect(localePath('/de/files/example','tr')).toBe('/tr/files/example');
  expect(localePath('/screenshots/example.webp','de')).toBe('/screenshots/example.webp');
});
it('only offers German when an equivalent or a real German home exists',()=>{
  expect(languagePickerLinks('/files/example',new Set(['/','/files/example','/tr']))).toEqual([{locale:'en',href:'/files/example'},{locale:'tr',href:'/tr'}]);
  const routes=new Set(['/','/files/example','/tr','/de','/de/files/example']);
  expect(languagePickerLinks('/files/example',routes)).toContainEqual({locale:'de',href:'/de/files/example'});
  expect(languagePickerLinks('/search',routes)).toContainEqual({locale:'de',href:'/de/search'});
  expect(translationLinks('/files/example',routes)).toContainEqual({locale:'de',href:'https://help.dosya.dev/de/files/example'});
});
it('searches German umlauts and sharp s while restricting draft search to preview',()=>{
  const article={...german,body:'Straßen und Größe prüfen.',status:'draft'};
  expect(searchArticles([article],'öffnen','de')).toEqual([]);
  expect(searchArticles([article],'offnen','de',true)).toEqual([article]);
  expect(searchArticles([article],'strassen','de',true)).toEqual([article]);
});
it('includes German drafts only in preview search and never in discovery text or immutable published history',async()=>{
  const app=await mkdtemp(path.join(tmpdir(),'help-german-'));roots.push(app);
  await mkdir(path.join(app,'src/content/articles'),{recursive:true});
  await mkdir(path.join(app,'src/content/translations/de'),{recursive:true});
  await writeFile(path.join(app,'src/content/articles/example.md'),raw(english));
  await writeFile(path.join(app,'src/content/translations/de/example.md'),raw({...german,status:'draft'},'Geheimer Entwurf.'));
  await buildContent({app,monorepo:false});
  expect(JSON.parse(await readFile(path.join(app,'public/de/search-index.json'),'utf8'))).toEqual([]);
  expect(await readFile(path.join(app,'public/de/llms-full.txt'),'utf8')).not.toContain('Geheimer Entwurf');
  await expect(readFile(path.join(app,'content-history/hc-example.de.r1.md'),'utf8')).rejects.toMatchObject({code:'ENOENT'});
  await buildContent({app,monorepo:false,previewDrafts:true});
  expect(JSON.parse(await readFile(path.join(app,'public/de/search-index.json'),'utf8'))).toMatchObject([{locale:'de',path:'/de/files/example'}]);
  expect(JSON.parse(await readFile(path.join(app,'generated/translation-coverage.json'),'utf8'))).toMatchObject({locales:{de:{draft:1,published:0}}});
  expect(await readFile(path.join(app,'public/de/llms-full.txt'),'utf8')).not.toContain('Geheimer Entwurf');
});
it('localizes German article links and publishes only German published guides in German discovery',()=>{
  const routes=new Map([['/files/example',{path:'/de/files/example',fragments:{steps:'schritte'}}]]);
  expect(localizeHelpUrl('/files/example#steps','de',routes)).toBe('/de/files/example#schritte');
  const articles=[{...german,body:'## Schritte\n\nDatei öffnen.'},{...german,status:'draft',title:'Geheimer Entwurf',body:'Geheim'}];
  const index=renderLlmsIndex(articles,'de');
  expect(index).toContain('https://help.dosya.dev/de/files/example');
  expect(index).not.toContain('Geheimer Entwurf');
  expect(index).not.toContain('https://help.dosya.dev/de/mobile');
  expect(renderLlmsIndex([{...german,status:'draft'}],'de')).not.toContain('https://help.dosya.dev/de');
  expect(renderLlmsFull(articles,index,'de')).toContain('https://help.dosya.dev/de/files/example');
});
it('marks German search responses noindex and preserves query redirects',async()=>{
  const {default:worker}=await import('../worker/index.mjs');
  const env={ASSETS:{fetch:async()=>new Response('search')}};
  expect((await worker.fetch(new Request('https://help.dosya.dev/de/search?q=datei'),env)).headers.get('X-Robots-Tag')).toBe('noindex, follow');
  const redirect=await worker.fetch(new Request('https://help.dosya.dev/de/search/?q=datei'),env);
  expect(redirect.headers.get('Location')).toBe('https://help.dosya.dev/de/search?q=datei');
});

it('keeps unpublished German routes out of production navigation, sitemap and social images',()=>{
  const catalog=JSON.parse(readFileSync('generated/catalog.json','utf8'));
  const articles=catalog.filter((article:any)=>article.locale==='de');
  const sitemap=readFileSync('dist/sitemap.xml','utf8');
  const home=readFileSync('dist/index.html','utf8');
  const images=ogEntries('.');
  for(const article of articles){
    const route=`/de/${article.category}/${article.articleSlug}`;
    expect(existsSync(`dist${route}/index.html`)).toBe(article.status==='published');
    expect(sitemap.includes(`https://help.dosya.dev${route}</loc>`)).toBe(article.status==='published');
    expect(images.some((image:any)=>image.path===route)).toBe(article.status==='published');
  }
  if(!articles.some((article:any)=>article.status==='published')){
    expect(existsSync('dist/de/index.html')).toBe(false);
    expect(home).not.toContain('value="/de"');
    expect(sitemap).not.toContain('https://help.dosya.dev/de<');
    expect(images.some((image:any)=>image.path==='/de')).toBe(false);
  }
});
