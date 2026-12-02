import {readFile,writeFile,mkdir,readdir,copyFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {existsSync} from 'node:fs';
import {revisionSql} from './registry.mjs';
import {renderLlmsIndex,renderLlmsFull} from './llms.mjs';
import {locales,articlePath,contentHash,sourceHash,translationCoverage} from './localization.mjs';

const defaultApp=fileURLToPath(new URL('..',import.meta.url));
const categories=new Set(['uploading','sharing','files','account','workspaces','developers','troubleshooting','desktop','extension','vpn','integrations']);
function parse(raw,file){
  const match=raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if(!match)throw Error(`Missing JSON frontmatter: ${file}`);
  const meta=JSON.parse(match[1]);
  if(!locales.includes(meta.locale)||!/^hc-[a-z0-9-]+$/.test(meta.articleId)||!categories.has(meta.category)||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(meta.articleSlug)||!Number.isSafeInteger(meta.revision)||meta.revision<1||
    !['published','draft'].includes(meta.status)||!/^\d{4}-\d{2}-\d{2}$/.test(meta.lastReviewed)||!Number.isFinite(Date.parse(meta.lastReviewed))||
    !meta.title?.trim()||!meta.summary?.trim()||!meta.verification?.trim()||!Array.isArray(meta.related)||!Array.isArray(meta.keywords))throw Error(`Invalid help article metadata: ${file}`);
  if(meta.locale!=='en'&&(!Number.isSafeInteger(meta.sourceRevision)||meta.sourceRevision<1||!/^[a-f0-9]{64}$/.test(meta.sourceHash)))throw Error(`Invalid translation source metadata: ${file}`);
  return {meta,body:match[2],raw,file};
}
async function directoryFiles(dir){try{return (await readdir(dir)).filter(f=>f.endsWith('.md')).sort();}catch(e){if(e.code==='ENOENT')return [];throw e;}}
const writeJson=(file,value,pretty=true)=>writeFile(file,JSON.stringify(value,null,pretty?2:undefined)+'\n');

export async function buildContent({app=defaultApp,repo=path.resolve(app,'../..'),monorepo=existsSync(path.join(repo,'apps/api/package.json')),previewDrafts=false}={}){
  const catalog=[],seen=new Set(),paths=new Set(),articles=[];
  for(const locale of locales){
    const dir=path.join(app,'src/content',locale==='en'?'articles':`translations/${locale}`);
    for(const file of await directoryFiles(dir)){
      const article=parse(await readFile(path.join(dir,file),'utf8'),file),{meta,body}=article;
      const key=`${locale}:${meta.articleId}`,route=articlePath(meta);
      if(meta.locale!==locale||seen.has(key)||paths.has(route))throw Error(`Invalid/duplicate help article: ${file} (${locale})`);
      seen.add(key);paths.add(route);articles.push(article);
      catalog.push({...meta,contentHash:contentHash(body),translationHash:sourceHash(meta,body),...(locale==='en'?{sourceHash:sourceHash(meta,body)}:{})});
    }
  }
  for(const {meta,file} of articles){
    if(meta.locale!=='en'){
      const source=catalog.find(a=>a.locale==='en'&&a.articleId===meta.articleId);
      if(!source)throw Error(`Missing English source: ${file}`);
      if(meta.category!==source.category||meta.articleSlug!==source.articleSlug)throw Error(`Translation must retain source route: ${file}`);
      if(meta.status==='published'&&source.status!=='published')throw Error(`Cannot publish translation of source draft: ${file}`);
    }
    for(const id of meta.related)if(!seen.has(`en:${id}`))throw Error(`Unknown related article ${id}`);
  }
  const historyDir=path.join(app,'content-history');
  await mkdir(historyDir,{recursive:true});
  // Validate the entire batch before writing any immutable history snapshot.
  const newHistory=[];
  for(const {meta,body,raw,file} of articles){
    const history=path.join(historyDir,`${meta.articleId}.${meta.locale}.r${meta.revision}.md`);
    let previous;try{previous=await readFile(history,'utf8');}catch(e){if(e.code!=='ENOENT')throw e;}
    if(previous){
      const old=parse(previous,file);
      const fields=meta.locale==='en'?['title','summary','category','articleSlug']:Object.keys({...old.meta,...meta});
      if(old.body!==body||fields.some(k=>JSON.stringify(old.meta[k])!==JSON.stringify(meta[k])))throw Error(`Bump revision before changing ${meta.articleId} (${meta.locale}); history is immutable.`);
    }else if(meta.status==='published')newHistory.push([history,raw]);
  }
  for(const [file,raw] of newHistory)await writeFile(file,raw);
  await mkdir(path.join(app,'generated'),{recursive:true});
  await writeJson(path.join(app,'generated/catalog.json'),catalog);
  await writeJson(path.join(app,'generated/translation-coverage.json'),translationCoverage(catalog));
  if(monorepo)await writeJson(path.join(repo,'apps/api/src/lib/help/catalog.json'),catalog);
  for(const locale of locales){
    const search=articles.filter(a=>a.meta.locale===locale&&(a.meta.status==='published'||(previewDrafts&&locale!=='en'&&a.meta.status==='draft'))).map(({meta,body})=>({...meta,body,path:articlePath(meta)}));
    const destination=path.join(app,'public',locale==='en'?'':locale);
    await mkdir(destination,{recursive:true});
    await writeJson(path.join(destination,'search-index.json'),search,false);
    const index=renderLlmsIndex(search,locale);
    await writeFile(path.join(destination,'llms.txt'),index);
    await writeFile(path.join(destination,'llms-full.txt'),renderLlmsFull(search,index,locale));
  }
  const versions=new Map(),publishedDates=new Map();
  function addDate(a){if(a.status!=='published')return;const key=`${a.locale}:${a.articleId}`,current=publishedDates.get(key);if(!current||a.lastReviewed<current)publishedDates.set(key,a.lastReviewed);}
  for(const f of await directoryFiles(historyDir)){
    const {meta,body}=parse(await readFile(path.join(historyDir,f),'utf8'),f);
    versions.set(`${meta.articleId}:${meta.locale}:${meta.revision}`,{...meta,contentHash:contentHash(body)});addDate(meta);
  }
  for(const a of catalog){versions.set(`${a.articleId}:${a.locale}:${a.revision}`,a);addDate(a);}
  // Keep legacy English keys for existing consumers while new code uses locale:ID.
  for(const [key,date] of [...publishedDates])if(key.startsWith('en:'))publishedDates.set(key.slice(3),date);
  await writeJson(path.join(app,'generated/published-dates.json'),Object.fromEntries([...publishedDates].sort(([a],[b])=>a.localeCompare(b,'en'))));
  const sql=Array.from(versions.values()).filter(a=>a.status==='published').map(revisionSql).join('\n');
  await writeFile(path.join(app,'generated/catalog.sql'),`-- Generated help revision registry; review before copying to a new D1 migration.\n${sql}\n`);
  if(monorepo){
    for(const {body} of articles)for(const [,name] of body.matchAll(/<(?:img|source)[^>]*\bsrc(?:set)?="\/screenshots\/([a-z0-9-]+\.webp)"/g)){
      const destination=path.join(repo,'apps/admin/public/screenshots');await mkdir(destination,{recursive:true});await copyFile(path.join(app,'public/screenshots',name),path.join(destination,name));
    }
    for(const f of (await readdir(path.join(repo,'public/fonts'))).filter(f=>f.endsWith('.woff2'))){
      await mkdir(path.join(app,'public/fonts'),{recursive:true});await copyFile(path.join(repo,'public/fonts',f),path.join(app,'public/fonts',f));
      await mkdir(path.join(repo,'apps/admin/public/fonts'),{recursive:true});await copyFile(path.join(repo,'public/fonts',f),path.join(repo,'apps/admin/public/fonts',f));
    }
    await copyFile(path.join(repo,'public/favicon.svg'),path.join(app,'public/favicon.svg'));
    await mkdir(path.join(app,'public/integrations'),{recursive:true});
    for(const name of ['google','onedrive','dropbox','zapier','rclone'])await copyFile(path.join(repo,`apps/web/public/${name}-color.svg`),path.join(app,`public/integrations/${name}-color.svg`));
  }
  return catalog;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const catalog=await buildContent({previewDrafts:process.argv.includes('--preview-drafts')});
  console.log(`Help: ${catalog.length} guides, ${catalog.filter(a=>a.status==='published').length} published across ${locales.length} locales.`);
}
