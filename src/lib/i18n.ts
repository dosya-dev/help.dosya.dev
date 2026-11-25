import tr from '../data/locales/tr.json';
import de from '../data/locales/de.json';
import fr from '../data/locales/fr.json';
import es from '../data/locales/es.json';
import ptBR from '../data/locales/pt-br.json';
import ja from '../data/locales/ja.json';
import it from '../data/locales/it.json';
const dictionaries={en:{},tr,de,fr,es,'pt-br':ptBR,ja,it};
import {localePath,type Locale} from './locales';
import {categories,type CategoryMeta} from './content';
export function translator(locale:Locale) {
  return (source:string,values:Record<string,string|number>={})=>{
    const text=(dictionaries[locale] as Record<string,string>)[source]??source;
    return text.replace(/\{(\w+)\}/g,(match,key)=>String(values[key]??match));
  };
}
export function localizedCategory(category:CategoryMeta,locale:Locale):CategoryMeta {
  const t=translator(locale);
  return {...category,title:t(category.title),summary:t(category.summary),intro:t(category.intro),featuredLinks:category.featuredLinks.map(link=>({href:localePath(link.href,locale),label:t(link.label)}))};
}
export const categoriesFor=(locale:Locale)=>Object.fromEntries(Object.entries(categories).map(([id,category])=>[id,localizedCategory(category,locale)]));
