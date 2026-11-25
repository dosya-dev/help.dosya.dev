import {createHash} from 'node:crypto';

export const locales=['en','tr','de','fr','es','pt-br','ja','it'];
export const contentHash=body=>createHash('sha256').update(body).digest('hex');
export function localePath(path,locale='en'){
  if(!locales.includes(locale))throw Error(`Unsupported help locale: ${locale}`);
  if(!path.startsWith('/')||path.startsWith('//'))throw Error(`Invalid help path: ${path}`);
  return locale==='en'?path:`/${locale}${path==='/'?'':path}`;
}
export const articlePath=article=>localePath(`/${article.category}/${article.articleSlug}`,article.locale??'en');
// Include human-facing metadata and route/link context, excluding publication
// bookkeeping: updating a review date alone does not invalidate a translation.
export function sourceHash(meta,body){
  const {title,summary,keywords,verification,category,articleSlug,related}=meta;
  return contentHash(JSON.stringify({title,summary,keywords,verification,category,articleSlug,related,body}));
}
export function translationCoverage(catalog){
  const source=catalog.filter(a=>a.locale==='en'&&a.status==='published');
  const report={total:source.length,locales:{}};
  for(const locale of locales.filter(locale=>locale!=='en')){
    const rows=[];
    const counts={missing:0,draft:0,reviewed:0,current:0,published:0,stale:0};
    for(const article of source){
      const translated=catalog.find(a=>a.articleId===article.articleId&&a.locale===locale);
      const status=translated?.status??'missing';
      const stale=!!translated&&(translated.sourceRevision!==article.revision||translated.sourceHash!==article.sourceHash);
      counts[status]++;
      if(stale)counts.stale++;
      if(translated?.status==='published'&&!stale)counts.current++;
      rows.push({articleId:article.articleId,status,stale,sourceRevision:article.revision,translationRevision:translated?.revision??null});
    }
    report.locales[locale]={...counts,articles:rows};
  }
  return report;
}
