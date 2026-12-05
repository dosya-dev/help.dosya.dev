import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import GithubSlugger from 'github-slugger';
import {fromMarkdown} from 'mdast-util-from-markdown';
import {locales} from './localization.mjs';
const origin='https://help.dosya.dev';
function readArticle(file){const raw=readFileSync(file,'utf8');const m=raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);return {meta:JSON.parse(m[1]),body:m[2]};}
function headings(body){
  const slugger=new GithubSlugger();let fenced=false;
  return body.split('\n').flatMap(line=>{
    if(/^\s*(```|~~~)/.test(line)){fenced=!fenced;return [];}
    const m=!fenced&&line.match(/^#{1,6}\s+(.+?)\s*#*$/);
    return m?[slugger.slug(m[1].replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/[*_`]/g,''))]:[];
  });
}
export function translationRouteMap(root,locale='tr',{includeDrafts=false}={}){
  const routes=new Map();
  const base=join(root,'src/content/translations',locale);
  if(!existsSync(base))return routes;
  for(const name of readdirSync(base).filter(n=>n.endsWith('.md'))){
    const target=readArticle(join(base,name));
    if(target.meta.status!=='published'&&!(includeDrafts&&target.meta.status==='draft'))continue;
    const sourcePath=join(root,'src/content/articles',name);if(!existsSync(sourcePath))continue;
    const source=readArticle(sourcePath);
    const from=`/${source.meta.category}/${source.meta.articleSlug}`;
    const sourceHeadings=headings(source.body),targetHeadings=headings(target.body);
    routes.set(from,{path:`/${locale}/${target.meta.category}/${target.meta.articleSlug}`,fragments:Object.fromEntries(sourceHeadings.map((id,i)=>[id,targetHeadings[i]??id]))});
  }
  return routes;
}
export function localizeHelpUrl(value,locale,routes){
  if((locale==='en'||!locales.includes(locale))||typeof value!=='string')return value;
  const absolute=value.startsWith(origin+'/');
  if(!absolute&&!value.startsWith('/'))return value;
  const url=new URL(value,origin);if(url.origin!==origin)return value;
  const route=routes.get(url.pathname);if(!route)return value;
  const fragment=url.hash.slice(1);const hash=fragment?`#${route.fragments[decodeURIComponent(fragment)]??fragment}`:'';
  return `${absolute?origin:''}${route.path}${url.search}${hash}`;
}
export function localizeMarkdownLinks(body,locale,routes){
  const code=[];
  const walk=node=>{
    if(node.type==='code'||node.type==='inlineCode')code.push(node.position);
    else for(const child of node.children??[])walk(child);
  };
  walk(fromMarkdown(body));
  const rewrite=part=>part.replace(/(\]\()([^\s)]+)(\))/g,(_,a,url,b)=>a+localizeHelpUrl(url,locale,routes)+b)
    .replace(/(href=["'])([^"']+)(["'])/g,(_,a,url,b)=>a+localizeHelpUrl(url,locale,routes)+b);
  let cursor=0,result='';
  for(const {start,end}of code){result+=rewrite(body.slice(cursor,start.offset))+body.slice(start.offset,end.offset);cursor=end.offset;}
  return result+rewrite(body.slice(cursor));
}
export default function localizeArticleLinks({root=process.cwd(),includeDrafts=false}={}){
  const routeMaps=new Map(locales.filter(locale=>locale!=='en').map(locale=>[locale,translationRouteMap(root,locale,{includeDrafts})]));
  return (tree,file)=>{
    const locale=file.data.astro?.frontmatter?.locale??(String(file.path).match(/\/translations\/([^/]+)\//)?.[1]??'en');
    const routes=routeMaps.get(locale);
    if(!routes)return;
    const walk=node=>{
      if(node.type==='link'||node.type==='definition')node.url=localizeHelpUrl(node.url,locale,routes);
      if(node.type==='html')node.value=node.value.replace(/(href=["'])([^"']+)(["'])/g,(_,a,url,b)=>a+localizeHelpUrl(url,locale,routes)+b);
      for(const child of node.children??[])walk(child);
    };walk(tree);
  };
}
