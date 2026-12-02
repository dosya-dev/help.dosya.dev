import {expect,it} from 'vitest';
import {languagePickerLinks,localeFromPath,localePath,translationLinks} from '../src/lib/locales';
import {searchArticles} from '../src/lib/content';

it('keeps English routes and maps Turkish paths without prefixing assets or external links',()=>{
  expect(localePath('/','tr')).toBe('/tr');
  expect(localePath('/tr/files/search?q=a#steps','en')).toBe('/files/search?q=a#steps');
  expect(localePath('/files/search','tr')).toBe('/tr/files/search');
  expect(localePath('/tr/files/search','tr')).toBe('/tr/files/search');
  expect(localePath('/favicon.svg','tr')).toBe('/favicon.svg');
  expect(localePath('/screenshots/test.webp','tr')).toBe('/screenshots/test.webp');
  expect(localePath('https://app.dosya.dev','tr')).toBe('https://app.dosya.dev');
  expect(localeFromPath('/tr/files')).toBe('tr');
  expect(localeFromPath('/troubleshooting')).toBe('en');
});
it('advertises only real equivalents and points x-default to English',()=>{
  const routes=new Set(['/files/search','/tr/files/search']);
  expect(translationLinks('/tr/files/search',routes)).toEqual([
    {locale:'en',href:'https://help.dosya.dev/files/search'},
    {locale:'tr',href:'https://help.dosya.dev/tr/files/search'},
    {locale:'x-default',href:'https://help.dosya.dev/files/search'},
  ]);
  expect(translationLinks('/files/missing',routes)).toEqual([]);
});
it('offers only English and Turkish and falls back to each language home when an equivalent is unpublished',()=>{
  const routes=new Set(['/files/search','/tr','/search']);
  expect(languagePickerLinks('/files/search',routes)).toEqual([
    {locale:'en',href:'/files/search'},
    {locale:'tr',href:'/tr'},
  ]);
  expect(languagePickerLinks('/tr/search',routes)).toEqual([
    {locale:'en',href:'/search'},
    {locale:'tr',href:'/tr/search'},
  ]);
  expect(languagePickerLinks('/tr/files/search',routes)).toEqual([
    {locale:'en',href:'/files/search'},
    {locale:'tr',href:'/tr'},
  ]);
});
it('keeps an equivalent Turkish guide route when it is available in local preview',()=>{
  const routes=new Set(['/files/mobile-backup-settings','/tr/files/mobile-backup-settings']);
  expect(languagePickerLinks('/files/mobile-backup-settings',routes)).toEqual([
    {locale:'en',href:'/files/mobile-backup-settings'},
    {locale:'tr',href:'/tr/files/mobile-backup-settings'},
  ]);
});
it('finds Turkish guides with dotted I and unaccented queries',()=>{
  const guide={title:'İndirilen dosyaları paylaşın',summary:'Çalışma alanınızdaki dosyaları güvenle paylaşın.',status:'published'};
  expect(searchArticles([guide],'indirilen','tr')).toEqual([guide]);
  expect(searchArticles([guide],'calisma','tr')).toEqual([guide]);
  expect(searchArticles([guide],'PAYLAŞIN','tr')).toEqual([guide]);
});
it('includes Turkish drafts in local preview search only when explicitly enabled',()=>{
  const draft={title:'Duraklayan mobil yedeklemeyi düzeltin',summary:'Arka plan yedeklemesini yeniden başlatın.',status:'draft'};
  expect(searchArticles([draft],'duraklayan','tr')).toEqual([]);
  expect(searchArticles([draft],'duraklayan','tr',true)).toEqual([draft]);
  expect(searchArticles([draft],'duraklayan','en',true)).toEqual([]);
});

it('marks localized search responses noindex and preserves trailing-slash queries',async()=>{
  const {default:worker}=await import('../worker/index.mjs');
  const env={ASSETS:{fetch:async()=>new Response('search')}};
  const response=await worker.fetch(new Request('https://help.dosya.dev/tr/search?q=dosya'),env);
  expect(response.headers.get('X-Robots-Tag')).toBe('noindex, follow');
  const redirect=await worker.fetch(new Request('https://help.dosya.dev/tr/search/?q=dosya'),env);
  expect(redirect.status).toBe(301);
  expect(redirect.headers.get('Location')).toBe('https://help.dosya.dev/tr/search?q=dosya');
});

it('sends HSTS and refuses to be framed on every page',async()=>{
  const {default:worker}=await import('../worker/index.mjs');
  const env={ASSETS:{fetch:async()=>new Response('page')}};
  const response=await worker.fetch(new Request('https://help.dosya.dev/files'),env);
  expect(response.headers.get('Strict-Transport-Security')).toBe('max-age=31536000; includeSubDomains');
  const csp=response.headers.get('Content-Security-Policy')!;
  expect(csp).toContain("frame-ancestors 'none'");
  // No 'unsafe-inline' for scripts: inline scripts are allowed only by build-time hash.
  const scriptSrc=csp.split(';').map(d=>d.trim()).find(d=>d.startsWith('script-src '))!;
  expect(scriptSrc).not.toContain("'unsafe-inline'");
  expect(scriptSrc).toMatch(/^script-src 'self'( 'sha256-[A-Za-z0-9+\/=]+')* https:\/\/static\.cloudflareinsights\.com$/);
  expect(csp).toContain("default-src 'self'");expect(csp).toContain("object-src 'none'");
  expect(response.headers.get('X-Frame-Options')).toBe('DENY');
});
