export const locales=['en','tr','de','fr','es','pt-br','ja','it'] as const;
export type Locale=typeof locales[number];
export const languageNames:Record<Locale,string>={en:'English',tr:'Türkçe',de:'Deutsch',fr:'Français',es:'Español','pt-br':'Português (Brasil)',ja:'日本語',it:'Italiano'};
export const languageTags:Record<Locale,string>={en:'en',tr:'tr',de:'de',fr:'fr',es:'es','pt-br':'pt-BR',ja:'ja',it:'it'};
export const openGraphLocales:Record<Locale,string>={en:'en_US',tr:'tr_TR',de:'de_DE',fr:'fr_FR',es:'es_ES','pt-br':'pt_BR',ja:'ja_JP',it:'it_IT'};
export const localeFromPath=(path:string):Locale=>locales.find(locale=>locale!=='en'&&new RegExp(`^/${locale}(?:/|$|[?#])`).test(path))??'en';
export function localePath(path:string,locale:Locale='en'):string {
  if(path==='/favicon.svg')return path;
  if(!path.startsWith('/')||path.startsWith('//')||/^\/(?:screenshots|fonts|integrations|og)\/.*\.[a-z0-9]+(?:[?#]|$)/i.test(path))return path;
  const base=path.replace(/^\/(?:tr|de|fr|es|pt-br|ja|it)(?=\/|$|\?|#)/,'')||'/';
  return locale==='en'?base:`/${locale}${base==='/'?'':base}`;
}
export function translationLinks(path:string,publishedRoutes:Set<string>) {
  const base=localePath(path,'en');
  const links:{locale:string;href:string}[]=locales.flatMap(locale=>{
    const route=localePath(base,locale);
    return publishedRoutes.has(route)?[{locale:languageTags[locale],href:`https://help.dosya.dev${route}`}]:[];
  });
  if(links.length>1&&publishedRoutes.has(base))links.push({locale:'x-default',href:`https://help.dosya.dev${base}`});
  return links.length>1?links:[];
}
export function languagePickerLinks(path:string,publishedRoutes:Set<string>) {
  const base=localePath(path,'en');
  const isSearch=base==='/search';
  return locales.flatMap(locale=>{
    const equivalent=localePath(base,locale);
    const home=localePath('/',locale);
    if(locale!=='en'&&!publishedRoutes.has(equivalent)&&!publishedRoutes.has(home))return [];
    const href=isSearch||publishedRoutes.has(equivalent)?equivalent:home;
    return [{locale,href}];
  });
}
