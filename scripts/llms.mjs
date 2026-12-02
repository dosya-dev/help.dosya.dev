import {translationRouteMap,localizeMarkdownLinks} from './localized-links.mjs';
import {fileURLToPath} from 'node:url';
import {articlePath,localePath,locales} from './localization.mjs';
import llmsTr from './llms-tr.json' with {type:'json'};
import de from '../src/data/locales/de.json' with {type:'json'};
import fr from '../src/data/locales/fr.json' with {type:'json'};
import es from '../src/data/locales/es.json' with {type:'json'};
import ptBR from '../src/data/locales/pt-br.json' with {type:'json'};
import ja from '../src/data/locales/ja.json' with {type:'json'};
import it from '../src/data/locales/it.json' with {type:'json'};
const dictionaries={de,fr,es,'pt-br':ptBR,ja,it};
const translate=(locale,source)=>dictionaries[locale]?.[source]??source;
// French typography puts a (narrow) space before a colon.
const colonFor=locale=>locale==='fr'?'\u202f:':locale==='ja'?'：':':';
const ORIGIN='https://help.dosya.dev';

const CATEGORY_ORDER=[
  ['uploading','File uploads and downloads'],
  ['sharing','File sharing and file requests'],
  ['files','Cloud storage and file management'],
  ['account','Account and security'],
  ['workspaces','Workspaces and teams'],
  ['developers','API keys and integrations'],
  ['desktop','Desktop app'],
  ['extension','Browser extension'],
  ['vpn','dosya VPN'],
  ['integrations','Integrations'],
  ['troubleshooting','Troubleshooting'],
];

const categoryRank=new Map(CATEGORY_ORDER.map(([id],index)=>[id,index]));
const categoryTitle=new Map(CATEGORY_ORDER);
const canonicalUrl=article=>`${ORIGIN}${articlePath(article)}`;
const cleanInline=value=>String(value).replace(/\s+/g,' ').trim();
const escapeLabel=value=>cleanInline(value).replace(/([\\[\]])/g,'\\$1');

function publishedArticles(articles,locale='en'){
  return articles.filter(article=>article.status==='published'&&(article.locale??'en')===locale).toSorted((a,b)=>
    (categoryRank.get(a.category)??Number.MAX_SAFE_INTEGER)-(categoryRank.get(b.category)??Number.MAX_SAFE_INTEGER)||
    a.category.localeCompare(b.category,locale)||a.title.localeCompare(b.title,locale)
  );
}

function displayCategory(category,locale='en'){
  if(locale==='tr')return llmsTr.results[`category.${category}`]??category;
  const title=categoryTitle.get(category)??category.split('-').map(word=>word[0]?.toUpperCase()+word.slice(1)).join(' ');
  return translate(locale,title);
}

export function shiftMarkdownHeadings(body){
  let fenced=false;
  return body.split('\n').map(line=>{
    if(/^\s*(?:```|~~~)/.test(line)){fenced=!fenced;return line;}
    return fenced?line:line.replace(/^(#{1,5})(\s)/,'#$1$2');
  }).join('\n');
}

export function absolutizeHelpLinks(body){
  return body
    .replace(/(\]\()\/(?!\/)/g,`$1${ORIGIN}/`)
    .replace(/\b(href|src)="\/(?!\/)/g,`$1="${ORIGIN}/`);
}

export function renderLlmsIndex(articles,locale='en'){
  if(!locales.includes(locale))throw Error(`Unsupported help locale: ${locale}`);
  const published=publishedArticles(articles,locale),t=llmsTr.results;
  const url=pathname=>`${ORIGIN}${localePath(pathname,locale)}`;
  const l=source=>translate(locale,source),c=colonFor(locale);
  const lines=locale==='tr'?[
    `# ${t.title}`,'',`> ${t.description}`,'',
    `- [${t.homeLabel}](${url('/')}): ${t.homeDescription}`,
    `- [${t.searchLabel}](${url('/search')}): ${t.searchDescription}`,
    `- [${t.fullLabel}](${url('/llms-full.txt')}): ${t.fullDescription.replace('{count}',published.length)}`,
    `- [${t.mobileLabel}](${url('/mobile')}): ${t.mobileDescription}`,
    `- [${t.websiteLabel}](https://dosya.dev/): ${t.websiteDescription}`,
  ]:locale in dictionaries?[
    `# ${l('Dosya Help Center')}`,'',
    `> ${l('Official help for Dosya cloud storage, file sharing, apps, integrations, security, automation, and troubleshooting.')}`,'',
    ...(published.length?[
      `- [${l('Help home')}](${url('/')})${c} ${l('Browse every help category.')}`,
      `- [${l('Search')}](${url('/search')})${c} ${l('Search published Dosya guides.')}`,
      `- [${l('Full guide text')}](${url('/llms-full.txt')})${c} ${l('Read the complete text of all {count} published guides.').replace('{count}',published.length)}`,
      ...(published.some(article=>/^(mobile-|contacts-|carplay-)/.test(article.articleSlug))?[`- [${l('Mobile app help')}](${url('/mobile')})${c} ${l('Browse iPhone and Android backup, file, contact, and playback guides.')}`]:[]),
    ]:[]),
    `- [${l('Dosya website')}](https://dosya.dev/)${c} ${l('Product information, downloads, and company resources.')}`,
  ]:[
    '# Dosya Help Center',
    '',
    '> Official help for Dosya cloud storage, file sharing, apps, integrations, security, automation, and troubleshooting.',
    '',
    `- [Help home](${url('/')}): Browse every help category.`,
    `- [Search](${url('/search')}): Search published Dosya guides.`,
    `- [Full guide text](${url('/llms-full.txt')}): Read the complete text of all ${published.length} published guides.`,
    `- [Mobile app help](${url('/mobile')}): Browse iPhone and Android backup, file, contact, and playback guides.`,
    `- Other languages: ${locales.filter(other=>other!=='en').map(other=>`${ORIGIN}${localePath('/llms.txt',other)}`).join(', ')}`,
    '- [Dosya website](https://dosya.dev/): Product information, downloads, and company resources.',
  ];
  for(const [category] of CATEGORY_ORDER){
    const matches=published.filter(article=>article.category===category);
    if(!matches.length)continue;
    lines.push('',`## ${displayCategory(category,locale)}`,'');
    for(const article of matches)lines.push(`- [${escapeLabel(article.title)}](${canonicalUrl(article)}): ${cleanInline(article.summary)}`);
  }
  const known=new Set(CATEGORY_ORDER.map(([category])=>category));
  for(const category of [...new Set(published.map(article=>article.category).filter(category=>!known.has(category)))].sort()){
    lines.push('',`## ${displayCategory(category,locale)}`,'');
    for(const article of published.filter(article=>article.category===category))lines.push(`- [${escapeLabel(article.title)}](${canonicalUrl(article)}): ${cleanInline(article.summary)}`);
  }
  return `${lines.join('\n')}\n`;
}

export function renderLlmsFull(articles,llmsIndex,locale='en'){
  const routes=locale!=='en'?translationRouteMap(fileURLToPath(new URL('..',import.meta.url)),locale):new Map();
  llmsIndex??=renderLlmsIndex(articles,locale);
  const lines=[llmsIndex.trimEnd(),'',`# ${locale==='tr'?llmsTr.results.fullLabel:locale in dictionaries?translate(locale,'Full guide text'):'Full guide text'}`,''];
  for(const article of publishedArticles(articles,locale)){
    lines.push(
      `## ${cleanInline(article.title)}`,
      '',
      `${locale==='tr'?llmsTr.results.sourceLabel:locale in dictionaries?translate(locale,'Source'):'Source'}${colonFor(locale)} ${canonicalUrl(article)}`,
      '',
      `${locale==='tr'?llmsTr.results.reviewedLabel:locale in dictionaries?translate(locale,'Last reviewed'):'Last reviewed'}${colonFor(locale)} ${article.lastReviewed}`,
      '',
      `> ${cleanInline(article.summary)}`,
      '',
      shiftMarkdownHeadings(absolutizeHelpLinks(localizeMarkdownLinks(article.body,locale,routes))).trim(),
      '',
      '---',
      '',
    );
  }
  return `${lines.join('\n').trimEnd()}\n`;
}
