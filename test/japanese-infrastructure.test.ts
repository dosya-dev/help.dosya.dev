import {expect,it} from 'vitest';
import {locales,localePath,localeFromPath,languageTags,openGraphLocales} from '../src/lib/locales';
import {searchArticles} from '../src/lib/content';
const guide={title:'データのエクスポートを依頼する',summary:'アカウントのデータをダウンロードします。',keywords:['バックアップ'],status:'published'};
it('registers Japanese URL, HTML and Open Graph identity',()=>{
 expect(locales).toContain('ja');expect(localeFromPath('/ja/files/example')).toBe('ja');expect(localeFromPath('/japan')).toBe('en');
 expect(localePath('/ja/files/example','de')).toBe('/de/files/example');expect(localePath('/files/example','ja')).toBe('/ja/files/example');
 expect(languageTags.ja).toBe('ja');expect(openGraphLocales.ja).toBe('ja_JP');
});
it('finds Japanese words containing voiced kana',()=>{
 expect(searchArticles([guide],'データ','ja')).toEqual([guide]);expect(searchArticles([guide],'ダウンロード','ja')).toEqual([guide]);
 expect(searchArticles([guide],'バックアップ','ja')).toEqual([guide]);
});
it('splits a Japanese query that has no spaces and ignores its particles',()=>{
 expect(searchArticles([guide],'データをエクスポート','ja')).toEqual([guide]);
 expect(searchArticles([guide],'データを削除','ja')).toEqual([]);
});
it('keeps Japanese drafts out of search',()=>{
 const draft={...guide,status:'draft'};expect(searchArticles([draft],'データ','ja')).toEqual([]);expect(searchArticles([draft],'データ','ja',true)).toEqual([draft]);
});
