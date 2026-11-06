import {expect,it} from 'vitest';
import {readFileSync} from 'node:fs';

const header=(file:string)=>{
  const html=readFileSync(file,'utf8');
  return html.slice(html.indexOf('<header class="site-header"'),html.indexOf('</header>'));
};

it('renders the language picker as a flag menu of crawlable links with no visible label',()=>{
  const html=header('dist/de/index.html');
  expect(html).not.toContain('<select');
  expect(html).not.toContain('sr-only');
  expect(html).toContain('<summary aria-label="Sprache: Deutsch">');
  for(const [locale,href,name] of [['en','/','English'],['tr','/tr','Türkçe'],['de','/de','Deutsch']]){
    expect(html).toMatch(new RegExp(`<a href="${href}" hreflang="${locale}" lang="${locale}"[^>]*>\\s*<svg class="flag"[\\s\\S]*?<span>${name}</span>`));
  }
  expect(html.match(/aria-current="true"/g)).toHaveLength(1);
  expect(html).toMatch(/hreflang="de" lang="de" aria-current="true"/);
});

it('links each language to the equivalent article',()=>{
  const html=header('dist/tr/account/account-data-export/index.html');
  expect(html).toContain('href="/account/account-data-export" hreflang="en"');
  expect(html).toContain('href="/de/account/account-data-export" hreflang="de"');
  expect(html).toContain('<summary aria-label="Dil: Türkçe">');
});
