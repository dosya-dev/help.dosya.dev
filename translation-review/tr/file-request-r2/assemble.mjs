import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {sourceHash} from '../../../scripts/localization.mjs';
const dir=path.dirname(fileURLToPath(import.meta.url)),app=path.resolve(dir,'../../..');
const parse=raw=>{const m=raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);return {meta:JSON.parse(m[1]),body:m[2]};};
const en=parse(fs.readFileSync(path.join(app,'src/content/articles/file-request.md'),'utf8'));
const tr=parse(fs.readFileSync(path.join(app,'content-history/hc-file-request.tr.r1.md'),'utf8'));
const r=JSON.parse(fs.readFileSync(path.join(dir,'out.json'),'utf8')).results;
let body=tr.body;
const replaceLine=(prefix,replacement)=>{
 const found=body.split('\n').filter(l=>l.startsWith(prefix));assert.equal(found.length,1,prefix);
 body=body.replace(found[0],replacement);
};
replaceLine('- Zararsız bir örnek',r.sample);
replaceLine('   - **İzin verilen uzantılar**',r.extension_rule);
const start=body.indexOf('### Herkese açık yükleme sayfasını test edin'),end=body.indexOf('### Gelen dosyaları doğrulayın',start);
const image=en.body.match(/<figure class="help-screenshot">\s*<a href="\/screenshots\/request-upload-receipt-2026-10-12.webp">[\s\S]*?<\/figure>/)[0]
 .replace(/alt="[^"]*"/,()=>`alt="${r.receipt_alt}"`).replace(/<figcaption>[\s\S]*?<\/figcaption>/,()=>`<figcaption>${r.receipt_caption}</figcaption>`);
body=body.slice(0,start)+'### Herkese açık yükleme sayfasını test edin\n\n'+[1,2,3,4,5,6,7].map(n=>r['test_'+n]).join('\n')+'\n\n'+image+'\n\n'+body.slice(end);
replaceLine('2. Gelen satırın adını',r.confirm_2);
replaceLine('4. Ancak iki taraf',r.confirm_4);
body=body.replace(/<figure class="help-screenshot">\s*<a href="\/screenshots\/request-received-2026-10-10.webp">[\s\S]*?<\/figure>\s*/, '');
body=body.replace(/(## Beklenen sonuç\n\n)[\s\S]*?(?=\n\n##)/,(_,heading)=>heading+r.expected);
replaceLine('| Koşul |',r.table_header);
replaceLine('| İstek kapatıldı |',r.closed);
replaceLine('| Uzantı reddedildi |',r.extension_refusal+'\n'+r.extension_missing);
body=body.replace(r.table_header,()=>`<div class="help-table" role="region" aria-label="${r.table_aria}" tabindex="0">\n\n${r.table_header}`);
body=body.replace('\n\nBoş istek alanları',()=>`\n\n</div>\n\n${r.live_rules}\n\nBoş istek alanları`);
assert(body.includes('</div>'),'table closing tag');
replaceLine('**Gönderen yalnızca dosya seçmiş.**',r.troubleshoot);
const meta={...tr.meta,revision:2,sourceRevision:en.meta.revision,sourceHash:sourceHash(en.meta,en.body),verification:tr.meta.verification+' '+r.verification_append};
// Existing route status is retained for local review. Native release approval is pending separately.
fs.writeFileSync(path.join(app,'src/content/translations/tr/file-request.md'),'---\n'+JSON.stringify(meta,null,2)+'\n---\n'+body);
console.log('Assembled Turkish revision 2 against English revision '+en.meta.revision+'; native approval pending.');
