import {readFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve,join} from 'node:path';
import {translationCoverage,contentHash} from './localization.mjs';
export function releaseCorpusHash(catalog,locale){
  return contentHash(JSON.stringify(catalog.filter(a=>a.locale===locale).sort((a,b)=>a.articleId.localeCompare(b.articleId)).map(a=>({articleId:a.articleId,sourceHash:a.sourceHash,translationHash:a.translationHash,status:a.status}))));
}
const accepted=review=>review?.accepted===true&&!!review.reviewer&&!!review.date;
export function translationReleaseProblems(catalog,approvals={}) {
  const problems=[];
  const coverage=translationCoverage(catalog);
  // Turkish remains a required release locale. New locales enter the same full
  // corpus review gate as soon as any guide in that language is published.
  const releaseLocales=new Set(['tr',...catalog.filter(article=>article.locale!=='en'&&article.status==='published').map(article=>article.locale)]);
  for(const [locale,report] of Object.entries(coverage.locales)){
    if(!releaseLocales.has(locale))continue;
    const native=approvals.nativeReviews?.[locale];
    const nativeReleaseAccepted=accepted(native)&&native.corpusHash===releaseCorpusHash(catalog,locale);
    for(const row of report.articles){
      const key=`${locale}:${row.articleId}`;
      if(row.status!=='published')problems.push(`${key}: ${row.status}`);
      if(row.stale)problems.push(`${key}: stale source`);
      const article=catalog.find(a=>a.locale===locale&&a.articleId===row.articleId);
      const review=approvals[key];
      if(!article)continue;
      if(!review||!article.translationHash||review.translationHash!==article.translationHash||review.contentHash!==article.contentHash||review.sourceHash!==article.sourceHash)problems.push(`${key}: missing or outdated review evidence`);
      for(const pass of ['monolingual','meaning'])if(!accepted(review?.[pass]))problems.push(`${key}: ${pass} review required`);
      if(!nativeReleaseAccepted&&!accepted(review?.native))problems.push(`${key}: native review required`);
    }
  }
  return problems;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const root=fileURLToPath(new URL('..',import.meta.url));
  const catalog=JSON.parse(readFileSync(join(root,'generated/catalog.json'),'utf8'));
  const file=join(root,'translation-review/release.json');
  const approvals=existsSync(file)?JSON.parse(readFileSync(file,'utf8')):{};
  const problems=translationReleaseProblems(catalog,approvals);
  if(problems.length){console.error(`Translation release blocked: ${problems.length} outstanding checks.\n${problems.slice(0,20).join('\n')}`);process.exitCode=1;}
  else console.log('Translation release checks passed.');
}
