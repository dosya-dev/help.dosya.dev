import {it,expect} from 'vitest';
import {localizeHelpUrl,localizeMarkdownLinks} from '../scripts/localized-links.mjs';
const routes=new Map([['/files/example',{path:'/tr/files/example',fragments:{steps:'adımlar'}}]]);
it('localizes relative and absolute article links and translated fragments',()=>{
 expect(localizeHelpUrl('/files/example?q=1#steps','tr',routes)).toBe('/tr/files/example?q=1#adımlar');
 expect(localizeHelpUrl('https://help.dosya.dev/files/example#steps','tr',routes)).toBe('https://help.dosya.dev/tr/files/example#adımlar');
 for(const url of ['/screenshots/example.webp','https://example.com/files/example','/files/missing'])expect(localizeHelpUrl(url,'tr',routes)).toBe(url);
 expect(localizeHelpUrl('/files/example','en',routes)).toBe('/files/example');
});
it('preserves code and assets while rewriting Markdown and HTML article links',()=>{
 const body='[Example](/files/example#steps) <a href="/files/example">Example</a> `[/files/example](/files/example)`\n```sh\n[code](/files/example)\n```';
 const result=localizeMarkdownLinks(body,'tr',routes);
 expect(result).toContain('[Example](/tr/files/example#adımlar)');expect(result).toContain('href="/tr/files/example"');
 expect(result).toContain('`[/files/example](/files/example)`');expect(result).toContain('[code](/files/example)');
});
