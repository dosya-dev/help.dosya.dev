// Social share images: which pages get one and what each image says.
// Shared by scripts/og-images.mjs (renders) and test/og-images.test.ts (checks the
// committed images still match the content). Change TEMPLATE_VERSION whenever the
// template's look changes so every image re-renders.
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {locales} from './localization.mjs';

export const TEMPLATE_VERSION='a2';

const parseCategory=(source,name)=>{
  const match=source.match(new RegExp(`${name}(?::\\s*\\w+)?\\s*[:=]\\s*\\{\\s*title:'([^']+)',\\s*summary:'([^']+)'`));
  if(!match)throw Error(`og-data: could not read category ${name}`);
  return {title:match[1],summary:match[2]};
};

export function readCategories(root='.'){
  const source=readFileSync(join(root,'src/lib/content.ts'),'utf8');
  const block=source.slice(source.indexOf('export const categories'),source.indexOf('export function parseArticle'));
  const ids=[...block.matchAll(/^\s{2}(\w+):\{$/gm)].map(match=>match[1]);
  return Object.fromEntries(ids.map(id=>[id,parseCategory(block,id)]));
}

const reviewed=date=>`Reviewed ${new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})}`;
const hashOf=fields=>createHash('sha256').update(JSON.stringify([TEMPLATE_VERSION,fields])).digest('hex').slice(0,10);
// VPN pages share a screenshot of the page itself instead of the text card (Firat, 11-27).
// `shot` is part of the hashed fields, so flipping a page in or out re-renders its image.
export const SHOT_PAGE=/^(\/[a-z]{2}(-[a-z]{2})?)?\/vpn(\/|$)/;
const entry=(path,file,fields)=>{const f=SHOT_PAGE.test(path)?{...fields,shot:'page-v1'}:fields;return {path,file,...f,hash:hashOf(f)};};

/** Every page that gets its own image, keyed by canonical path. Paginated, search and 404 pages fall back. */
export function ogEntries(root='.'){
  const categories=readCategories(root);
  const mobile=parseCategory(readFileSync(join(root,'src/lib/mobile-guides.ts'),'utf8'),'mobileCategory');
  const articles=JSON.parse(readFileSync(join(root,'generated/catalog.json'),'utf8')).filter(a=>a.status==='published'&&a.locale==='en');
  const count=id=>articles.filter(a=>a.category===id).length;
  const english=[
    entry('/','home.jpg',{eyebrow:'Help Center',title:'Cloud storage, file sharing and upload help',
      description:`${articles.length} step-by-step guides for the web, desktop and mobile apps, integrations and the API.`,
      url:'help.dosya.dev',meta:`${articles.length} guides`}),
    entry('/mobile','mobile.jpg',{eyebrow:'Help Center',title:mobile.title,description:mobile.summary,url:'help.dosya.dev/mobile',meta:'iPhone and Android'}),
    ...Object.entries(categories).map(([id,c])=>entry(`/${id}`,`${id}.jpg`,{eyebrow:'Help Center',title:c.title,description:c.summary,url:`help.dosya.dev/${id}`,meta:`${count(id)} guides`})),
    ...articles.map(a=>entry(`/${a.category}/${a.articleSlug}`,`${a.category}/${a.articleSlug}.jpg`,{
      eyebrow:categories[a.category]?.title??a.category,title:a.title,description:a.summary,
      url:`help.dosya.dev/${a.category}/${a.articleSlug}`,meta:reviewed(a.lastReviewed)})),
  ];
  const catalog=JSON.parse(readFileSync(join(root,'generated/catalog.json'),'utf8'));
  const translations=locales.filter(locale=>locale!=='en').flatMap(locale=>{
    const translated=catalog.filter(a=>a.status==='published'&&a.locale===locale);
    if(!translated.length)return [];
    const dictionary=JSON.parse(readFileSync(join(root,`src/data/locales/${locale}.json`),'utf8'));
    const t=source=>dictionary[source]??source;
    const local=(path,file,fields)=>entry(path,file,{...fields,locale});
    return [
      local(`/${locale}`,`${locale}/home.jpg`,{eyebrow:t('Dosya Help'),title:t('Cloud storage, file sharing and upload help'),description:t('Step-by-step Dosya cloud storage help for uploading files and folders, organizing online storage, sharing files securely, and collecting client uploads.'),url:`help.dosya.dev/${locale}`,meta:t('{count} guides').replace('{count}',String(translated.length))}),
      ...Object.entries({...categories,mobile}).filter(([id])=>translated.some(a=>id==='mobile'?/^(mobile-|contacts-|carplay-)/.test(a.articleSlug):a.category===id)).map(([id,c])=>local(`/${locale}/${id}`,`${locale}/${id}.jpg`,{eyebrow:t('Dosya Help'),title:t(c.title),description:t(c.summary),url:`help.dosya.dev/${locale}/${id}`,meta:t('Browse the guides')})),
      ...translated.map(a=>local(`/${locale}/${a.category}/${a.articleSlug}`,`${locale}/${a.category}/${a.articleSlug}.jpg`,{eyebrow:t(categories[a.category]?.title??a.category),title:a.title,description:a.summary,url:`help.dosya.dev/${locale}/${a.category}/${a.articleSlug}`,meta:`${t('Last reviewed')} ${new Date(`${a.lastReviewed}T00:00:00Z`).toLocaleDateString({tr:'tr-TR',de:'de-DE',fr:'fr-FR',es:'es-ES','pt-br':'pt-BR',ja:'ja-JP',it:'it-IT'}[locale],{timeZone:'UTC'})}`})),
    ];
  });
  return [...english,...translations];
}
