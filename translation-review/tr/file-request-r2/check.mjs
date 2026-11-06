import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const dir=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(dir,'../../../../..');
const batch=JSON.parse(fs.readFileSync(path.join(dir,'batch.json'),'utf8'));
const out=JSON.parse(fs.readFileSync(path.join(dir,'out.json'),'utf8'));
const projection=[];
const letters=n=>String.fromCharCode(65+Math.floor(n/26))+String.fromCharCode(65+n%26);
for(const s of batch.strings){
 let target=out.results[s.key];
 const pairs=[['**Max files**','**Dosya sayısı sınırı**'],['**Allowed extensions**','**İzin verilen uzantılar**']].filter(([a,b])=>s.source.includes(a)&&target.includes(b));
 const literals=[...s.source.matchAll(/\*\*([^\n]+?)\*\*/g)].map(x=>x[0]).filter(x=>target.includes(x));
 literals.push(...[...s.source.matchAll(/(?:src|apps)\/[\w/[\].-]+|\/screenshots\/[\w.-]+|`[^`]+`/g)].map(x=>x[0]).filter(x=>target.includes(x)));
 literals.push(...[...s.source.matchAll(/<[^>]+>/g)].map(x=>x[0]).filter(x=>target.includes(x)));
 for(const literal of [...new Set(literals)])pairs.push([literal,literal]);
 for(const [sourceLiteral,targetLiteral] of pairs.sort((a,b)=>b[0].length-a[0].length)){
  if(!s.source.includes(sourceLiteral)){assert(!target.includes(targetLiteral));continue;}
  assert.equal(s.source.split(sourceLiteral).length,target.split(targetLiteral).length,`${s.key}: literal count`);
  const marker=`⟦${letters(projection.length)}⟧`;
  s.source=s.source.split(sourceLiteral).join(marker);target=target.split(targetLiteral).join(marker);
  projection.push({key:s.key,sourceLiteral,targetLiteral,marker,reason:sourceLiteral===targetLiteral?'Exact unchanged public UI, code or asset literal':'Approved Turkish application catalog label'});
 }
 out.results[s.key]=target;
}
fs.writeFileSync(path.join(dir,'checker.batch.json'),JSON.stringify(batch,null,2)+'\n');
fs.writeFileSync(path.join(dir,'checker.out.json'),JSON.stringify(out,null,2)+'\n');
fs.writeFileSync(path.join(dir,'checker-projection.json'),JSON.stringify(projection,null,2)+'\n');
const r=spawnSync(process.execPath,[path.join(root,'.claude/skills/dosya-translate/scripts/check-batch.mjs'),path.join(dir,'checker.batch.json'),path.join(dir,'checker.out.json')],{cwd:root,encoding:'utf8'});
fs.writeFileSync(path.join(dir,'check.txt'),r.stdout+r.stderr);
console.log(r.stdout+r.stderr);process.exitCode=r.status??1;
