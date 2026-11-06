import {getCollection} from 'astro:content';
import {articlePath} from './content';
import {locales,localePath,type Locale} from './locales';
import {categoryPages} from './pagination';
import {mobileGuidePages} from './mobile-guides';
export async function getArticles(locale:Locale='en',includeDrafts=import.meta.env.DEV) {
  return (locale==='en'?await getCollection('articles'):await getCollection('translations'))
    .filter(article=>article.data.locale===locale&&(
      article.data.status==='published'||
      (locale!=='en'&&includeDrafts&&import.meta.env.DEV&&article.data.status==='draft')
    ));
}
let routesPromise:Promise<Set<string>>|undefined;
export function publishedRoutes(){return routesPromise??=buildRoutes();}
export async function languagePickerRoutes(){
  const routes=new Set(await publishedRoutes());
  if(!import.meta.env.DEV)return routes;
  for(const locale of locales.filter(locale=>locale!=='en')){
    const articles=await getArticles(locale);
    if(articles.length)routes.add(localePath('/',locale));
    for(const article of articles)routes.add(articlePath(article.data));
    for(const listing of [...categoryPages(articles,true),...mobileGuidePages(articles,true)]){
      if(listing.pagination.total)routes.add(localePath(`/${listing.categoryId}${listing.pagination.current===1?'':`/page/${listing.pagination.current}`}`,locale));
    }
  }
  return routes;
}
async function buildRoutes() {
  const paths=new Set<string>();
  for(const locale of locales){
    const articles=await getArticles(locale,false);
    if(locale!=='en'&&!articles.length)continue;
    paths.add(localePath('/',locale));
    for(const article of articles)paths.add(articlePath(article.data));
    for(const listing of [...categoryPages(articles),...mobileGuidePages(articles)]){
      if(!listing.pagination.total)continue;
      paths.add(localePath(`/${listing.categoryId}${listing.pagination.current===1?'':`/page/${listing.pagination.current}`}`,locale));
    }
  }
  return paths;
}
