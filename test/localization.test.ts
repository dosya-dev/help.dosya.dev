import {afterEach,describe,expect,it} from 'vitest';
import {mkdtemp,mkdir,readFile,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {buildContent} from '../scripts/content.mjs';
import {articlePath,localePath,sourceHash} from '../scripts/localization.mjs';
import {renderLlmsIndex,renderLlmsFull} from '../scripts/llms.mjs';
import {revisionSql} from '../scripts/registry.mjs';

const roots:string[]=[];
const english={articleId:'hc-example',locale:'en',revision:4,title:'Example guide',summary:'Learn how to complete the example task safely.',category:'files',articleSlug:'example',status:'published',lastReviewed:'2026-10-20',verification:'Reviewed locally.',related:[],keywords:['example']};
const body='## Steps\n\nRead [the guide](/files/example).\n';
const translation=(overrides={})=>({...english,locale:'tr',revision:1,title:'Örnek rehber',summary:'Örnek görevi güvenli bir şekilde tamamlamayı öğrenin.',sourceRevision:4,sourceHash:sourceHash(english,body),...overrides});
const raw=(meta:object,text=body)=>`---\n${JSON.stringify(meta)}\n---\n${text}`;
async function fixture(){const app=await mkdtemp(path.join(tmpdir(),'help-locales-'));roots.push(app);await mkdir(path.join(app,'src/content/articles'),{recursive:true});await mkdir(path.join(app,'src/content/translations/tr'),{recursive:true});await writeFile(path.join(app,'src/content/articles/example.md'),raw(english));return app;}
const json=async(app:string,file:string)=>JSON.parse(await readFile(path.join(app,file),'utf8'));
afterEach(async()=>{await Promise.all(roots.splice(0).map(root=>rm(root,{recursive:true,force:true})));});

describe('localized content pipeline',()=>{
  it('keeps locale routes deterministic without translating assets or creating an English prefix',()=>{
    expect(localePath('/','tr')).toBe('/tr');expect(localePath('/search?q=test','tr')).toBe('/tr/search?q=test');
    expect(localePath('/files/example','en')).toBe('/files/example');
    expect(articlePath(translation())).toBe('/tr/files/example');
    expect(()=>localePath('/files/example','xx')).toThrow(/locale/i);
    expect(revisionSql({...translation(),contentHash:'abc'})).toContain("'/tr/files/example'");
  });
  it('allows shared IDs across languages, separates search and preserves independent history and publication dates',async()=>{
    const app=await fixture();await writeFile(path.join(app,'src/content/translations/tr/example.md'),raw(translation(), '## Adımlar\n\nDosyayı açın.\n'));
    await buildContent({app,monorepo:false});
    expect((await json(app,'generated/catalog.json')).map((a:any)=>[a.locale,a.revision])).toEqual([['en',4],['tr',1]]);
    expect((await json(app,'public/search-index.json')).map((a:any)=>a.locale)).toEqual(['en']);
    expect(await json(app,'public/tr/search-index.json')).toMatchObject([{locale:'tr',path:'/tr/files/example',body:'## Adımlar\n\nDosyayı açın.\n'}]);
    expect(await readFile(path.join(app,'content-history/hc-example.tr.r1.md'),'utf8')).toContain('Dosyayı açın.');
    const sql=await readFile(path.join(app,'generated/catalog.sql'),'utf8');
    expect(sql).toContain("VALUES('hc-example','en','4'");
    expect(sql).toContain("VALUES('hc-example','tr','1'");
    expect(await json(app,'generated/published-dates.json')).toMatchObject({'hc-example':'2026-10-20','en:hc-example':'2026-10-20','tr:hc-example':'2026-10-20'});
    await writeFile(path.join(app,'src/content/translations/tr/example.md'),raw(translation(), 'Değiştirildi.'));
    await expect(buildContent({app,monorepo:false})).rejects.toThrow(/Bump revision.*hc-example.*tr/);
    expect(await readFile(path.join(app,'content-history/hc-example.tr.r1.md'),'utf8')).toContain('Dosyayı açın.');
  });
  it('rejects duplicate IDs within the same locale and a translation that changes the source route',async()=>{
    const app=await fixture();await writeFile(path.join(app,'src/content/articles/duplicate.md'),raw({...english,articleSlug:'duplicate'}));
    await expect(buildContent({app,monorepo:false})).rejects.toThrow(/duplicate/i);
    await rm(path.join(app,'src/content/articles/duplicate.md'));
    await writeFile(path.join(app,'src/content/translations/tr/example.md'),raw(translation({articleSlug:'changed'})));
    await expect(buildContent({app,monorepo:false})).rejects.toThrow(/source route/i);
  });
  it('reports missing, draft and stale translations without filling Turkish indexes with English',async()=>{
    const app=await fixture();await buildContent({app,monorepo:false});
    expect(await json(app,'public/tr/search-index.json')).toEqual([]);
    expect(await json(app,'generated/translation-coverage.json')).toMatchObject({locales:{tr:{missing:1,draft:0,published:0,reviewed:0,stale:0}}});
    await writeFile(path.join(app,'src/content/translations/tr/example.md'),raw(translation({status:'draft',sourceHash:'0'.repeat(64)})));
    await buildContent({app,monorepo:false});
    expect(await json(app,'public/tr/search-index.json')).toEqual([]);
    expect(await json(app,'generated/translation-coverage.json')).toMatchObject({locales:{tr:{missing:0,draft:1,stale:1}}});
    expect(sourceHash({...english,title:'Changed title'},body)).not.toBe(sourceHash(english,body));
    expect(sourceHash({...english,lastReviewed:'2026-10-22'},body)).toBe(sourceHash(english,body));
  });
  it('does not overwrite English publication dates when Turkish revisions have earlier review dates',async()=>{
    const app=await fixture();await writeFile(path.join(app,'src/content/translations/tr/example.md'),raw(translation({lastReviewed:'2026-10-01'})));
    await buildContent({app,monorepo:false});
    expect(await json(app,'generated/published-dates.json')).toMatchObject({'hc-example':'2026-10-20','tr:hc-example':'2026-10-01'});
  });
  it('recognizes a current translation without inferring review and reports stale source revisions independently from the digest',async()=>{
    const app=await fixture();await writeFile(path.join(app,'src/content/translations/tr/example.md'),raw(translation()));
    await buildContent({app,monorepo:false});
    expect(await json(app,'generated/translation-coverage.json')).toMatchObject({locales:{tr:{published:1,current:1,reviewed:0,stale:0}}});
    await writeFile(path.join(app,'src/content/articles/example.md'),raw({...english,revision:5}));
    await buildContent({app,monorepo:false});
    expect(await json(app,'generated/translation-coverage.json')).toMatchObject({locales:{tr:{published:1,reviewed:0,stale:1}}});
  });
  it('rejects publication of a translation whose source is still a draft',async()=>{
    const app=await fixture();await writeFile(path.join(app,'src/content/articles/example.md'),raw({...english,status:'draft'}));
    await writeFile(path.join(app,'src/content/translations/tr/example.md'),raw(translation()));
    await expect(buildContent({app,monorepo:false})).rejects.toThrow(/source draft/);
  });
  it('does not let an unpublished revision change a language publication date',async()=>{
    const app=await fixture();await writeFile(path.join(app,'src/content/translations/tr/example.md'),raw(translation()));
    await buildContent({app,monorepo:false});
    await writeFile(path.join(app,'src/content/translations/tr/example.md'),raw(translation({revision:2,status:'draft',lastReviewed:'2026-01-01'})));
    await buildContent({app,monorepo:false});
    expect((await json(app,'generated/published-dates.json'))['tr:hc-example']).toBe('2026-10-20');
  });
  it('renders Turkish discovery text and links using only published Turkish articles',()=>{
    const articles=[{...english,body},{...translation(),body:'## Adımlar\n\n[Dosya](/tr/files/example).'}, {...translation({status:'draft',articleId:'hc-draft',title:'Gizli taslak'}),body:'Gizli'}];
    const index=renderLlmsIndex(articles,'tr'),full=renderLlmsFull(articles,index,'tr');
    expect(index).toContain('# dosya.dev Yardım merkezi');expect(index).toContain('https://help.dosya.dev/tr/files/example');
    expect(index).not.toContain('Example guide');expect(index).not.toContain('Gizli taslak');
    expect(full).toContain('Kaynak: https://help.dosya.dev/tr/files/example');
    expect(full).toContain('https://help.dosya.dev/tr/files/example');expect(full).not.toContain('Last reviewed:');
  });
});
