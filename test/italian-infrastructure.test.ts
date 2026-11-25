import {expect,it} from 'vitest';
import {locales,localePath,localeFromPath,languageTags,openGraphLocales} from '../src/lib/locales';
import {searchArticles} from '../src/lib/content';
const guide={title:'Ripristinare un file eliminato',summary:'Recupera dal cestino un file eliminato più di un giorno fa.',keywords:['cestino','attività'],status:'published'};
it('registers Italian URL, HTML and Open Graph identity',()=>{
 expect(locales).toContain('it');expect(localeFromPath('/it/files/example')).toBe('it');expect(localeFromPath('/italy')).toBe('en');
 expect(localePath('/it/files/example','de')).toBe('/de/files/example');expect(localePath('/files/example','it')).toBe('/it/files/example');
 expect(languageTags.it).toBe('it');expect(openGraphLocales.it).toBe('it_IT');
});
it('finds Italian words with or without their accents',()=>{
 expect(searchArticles([guide],'più','it')).toEqual([guide]);expect(searchArticles([guide],'piu','it')).toEqual([guide]);
 expect(searchArticles([guide],'attivita','it')).toEqual([guide]);expect(searchArticles([guide],'ripristinare cestino','it')).toEqual([guide]);
});
it('keeps Italian drafts out of search',()=>{
 const draft={...guide,status:'draft'};expect(searchArticles([draft],'cestino','it')).toEqual([]);expect(searchArticles([draft],'cestino','it',true)).toEqual([draft]);
});
