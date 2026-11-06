import {afterEach,expect,it} from 'vitest';
import {mkdtemp,mkdir,readFile,writeFile,rm,access} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {locales,localePath,localeFromPath,translationLinks,languagePickerLinks,languageTags,openGraphLocales} from '../src/lib/locales';
import {searchArticles} from '../src/lib/content';
import {buildContent} from '../scripts/content.mjs';
import {sourceHash} from '../scripts/localization.mjs';
import {translationRouteMap,localizeHelpUrl} from '../scripts/localized-links.mjs';
const roots:string[]=[];
afterEach(async()=>{await Promise.all(roots.splice(0).map(root=>rm(root,{recursive:true,force:true})));});
const en={articleId:'hc-portuguese',locale:'en',revision:1,title:'Example guide',summary:'Learn how to complete this task safely.',category:'files',articleSlug:'example',status:'published',lastReviewed:'2026-11-01',verification:'Checked locally.',keywords:[],related:[]};
const body='## Steps\n\nOpen the file.\n';
const raw=(meta:object,text:string)=>`---\n${JSON.stringify(meta)}\n---\n${text}`;
it('separates Portuguese URL identity from HTML, hreflang and Open Graph tags',()=>{
 expect(locales).toContain('pt-br');expect(localeFromPath('/pt-br/files/example')).toBe('pt-br');expect(localeFromPath('/pt-brazil')).toBe('en');
 expect(localePath('/pt-br/files/example?q=x#steps','en')).toBe('/files/example?q=x#steps');
 expect(localePath('/de/files/example','pt-br')).toBe('/pt-br/files/example');expect(localePath('/favicon.svg','pt-br')).toBe('/favicon.svg');
 expect(languageTags['pt-br']).toBe('pt-BR');expect(openGraphLocales['pt-br']).toBe('pt_BR');
 const routes=new Set(['/files/example','/pt-br/files/example']);
 expect(translationLinks('/files/example',routes)).toEqual([{locale:'en',href:'https://help.dosya.dev/files/example'},{locale:'pt-BR',href:'https://help.dosya.dev/pt-br/files/example'},{locale:'x-default',href:'https://help.dosya.dev/files/example'}]);
 expect(languagePickerLinks('/files/example',routes)).toContainEqual({locale:'pt-br',href:'/pt-br/files/example'});
});
it('finds accent-free Portuguese queries and gates draft search explicitly',()=>{
 const guide={title:'Configurações de notificação',summary:'Gerencie sua conexão e suas permissões.',status:'published'};
 expect(searchArticles([guide],'configuracoes notificacao','pt-br')).toEqual([guide]);expect(searchArticles([guide],'CONEXAO','pt-br')).toEqual([guide]);
 const draft={...guide,status:'draft'};expect(searchArticles([draft],'permissoes','pt-br')).toEqual([]);expect(searchArticles([draft],'permissoes','pt-br',true)).toEqual([draft]);
});
it('previews Portuguese articles and fragments while excluding drafts from discovery and immutable history',async()=>{
 const app=await mkdtemp(path.join(tmpdir(),'help-pt-br-'));roots.push(app);
 await mkdir(path.join(app,'src/content/articles'),{recursive:true});await mkdir(path.join(app,'src/content/translations/pt-br'),{recursive:true});
 await writeFile(path.join(app,'src/content/articles/example.md'),raw(en,body));
 await writeFile(path.join(app,'src/content/translations/pt-br/example.md'),raw({...en,locale:'pt-br',status:'draft',title:'Guia de exemplo',sourceRevision:1,sourceHash:sourceHash(en,body)},'## Etapas\n\nAbra o arquivo.\n'));
 await buildContent({app,monorepo:false});
 expect(JSON.parse(await readFile(path.join(app,'public/pt-br/search-index.json'),'utf8'))).toEqual([]);
 for(const f of ['llms.txt','llms-full.txt'])expect(await readFile(path.join(app,'public/pt-br',f),'utf8')).not.toContain('Guia de exemplo');
 await expect(access(path.join(app,'content-history/hc-portuguese.pt-br.r1.md'))).rejects.toThrow();
 expect(await readFile(path.join(app,'generated/catalog.sql'),'utf8')).not.toContain("'pt-br'");
 expect(translationRouteMap(app,'pt-br').size).toBe(0);
 const preview=translationRouteMap(app,'pt-br',{includeDrafts:true});
 expect(localizeHelpUrl('/files/example#steps','pt-br',preview)).toBe('/pt-br/files/example#etapas');
 await buildContent({app,monorepo:false,previewDrafts:true});
 expect(JSON.parse(await readFile(path.join(app,'public/pt-br/search-index.json'),'utf8'))).toMatchObject([{locale:'pt-br',status:'draft'}]);
 expect(await readFile(path.join(app,'public/pt-br/llms-full.txt'),'utf8')).not.toContain('Guia de exemplo');
});
it('keeps Portuguese search responses noindex and query redirects intact',async()=>{
 const {default:worker}=await import('../worker/index.mjs');const env={ASSETS:{fetch:async()=>new Response('search')}};
 expect((await worker.fetch(new Request('https://help.dosya.dev/pt-br/search?q=arquivo'),env)).headers.get('X-Robots-Tag')).toBe('noindex, follow');
 const redirect=await worker.fetch(new Request('https://help.dosya.dev/pt-br/search/?q=arquivo'),env);expect(redirect.headers.get('Location')).toBe('https://help.dosya.dev/pt-br/search?q=arquivo');
});
it('keeps indented and variable-length fenced link samples exact during localized discovery rewrites',async()=>{
 const {localizeMarkdownLinks}=await import('../scripts/localized-links.mjs');
 const routes=new Map([['/files/example',{path:'/pt-br/files/example',fragments:{steps:'etapas'}}]]);
 const code='    [sample](/files/example#steps)\n\n````md\n```\n[sample](/files/example#steps)\n```\n````';
 expect(localizeMarkdownLinks(code,'pt-br',routes)).toBe(code);
 expect(localizeMarkdownLinks('[Leia](/files/example#steps)','pt-br',routes)).toBe('[Leia](/pt-br/files/example#etapas)');
});
