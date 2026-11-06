# Task18 independent code/spec review

Base 8b47a7693, uncommitted candidate2files. Read task18brief and report in same workspace. Root fullHelp pending, current Help typecheck0errors,0warnings. Scope includes separately fixed preexisting optional fifth it.each argument typing; no case/runtime changes. Do not edit any files or spawn agents. Check rootcause/atomicvalidation/freshness and actualcaller/catalog semantics; report concrete critical/important/minor issues withline evidence, not stylistic preferences.

```diff
diff --git a/apps/help/scripts/translate-help.mjs b/apps/help/scripts/translate-help.mjs
index 97cb70cae..24aca3357 100644
--- a/apps/help/scripts/translate-help.mjs
+++ b/apps/help/scripts/translate-help.mjs
@@ -37,12 +37,25 @@ async function rendersShareLead(sourceText,key){
  }`,ts.ScriptTarget.Latest,true,ts.ScriptKind.TS);
  const printer=ts.createPrinter({removeComments:true});
  if(printer.printNode(ts.EmitHint.Unspecified,helpers[0].body,file)!==printer.printNode(ts.EmitHint.Unspecified,reference.statements[0].body,reference))return false;
+ const matchesTranslationCall=call=>{
+  if(!call||!ts.isCallExpression(call)||!ts.isIdentifier(call.expression)||call.expression.text!=='t'||call.questionDotToken||call.typeArguments?.length||!call.arguments.length||!ts.isStringLiteral(call.arguments[0])||call.arguments[0].text!==key)return false;
+  // Only this demonstrated caller has arguments. They affect its ICU remainder,
+  // while the separately validated complete first sentence must remain plain.
+  if(key!=='files.description.viewOnlyPeopleCanOpenIsfolderSelectTrueTheFolderOther')return call.arguments.length===1;
+  const values=call.arguments[1];
+  return call.arguments.length===2&&ts.isObjectLiteralExpression(values)&&values.properties.length===2&&values.properties.every((property,i)=>{
+   const name=i?'isBundle':'isFolder';
+   if(!ts.isPropertyAssignment(property)||!ts.isIdentifier(property.name)||property.name.text!==name)return false;
+   const value=property.initializer;
+   return ts.isCallExpression(value)&&ts.isIdentifier(value.expression)&&value.expression.text==='String'&&!value.questionDotToken&&!value.typeArguments?.length&&value.arguments.length===1&&ts.isIdentifier(value.arguments[0])&&value.arguments[0].text===name;
+  });
+ };
  const visibleChildren=node=>node.children.filter(child=>!ts.isJsxText(child)||child.text.trim());
  let found=false;
  const visit=node=>{
   if(ts.isVariableDeclaration(node)&&ts.isArrayBindingPattern(node.name)&&node.name.elements.length===2&&node.name.elements.every((el,i)=>ts.isBindingElement(el)&&ts.isIdentifier(el.name)&&el.name.text===(i?'rest':'lead')&&!el.initializer&&!el.dotDotDotToken)){
    const call=node.initializer,arg=call&&ts.isCallExpression(call)&&ts.isIdentifier(call.expression)&&call.expression.text==='leadAndRest'&&call.arguments.length===1?call.arguments[0]:null;
-   const matches=arg&&ts.isCallExpression(arg)&&ts.isIdentifier(arg.expression)&&arg.expression.text==='t'&&arg.arguments.length===1&&ts.isStringLiteral(arg.arguments[0])&&arg.arguments[0].text===key;
+   const matches=matchesTranslationCall(arg);
    const list=node.parent,statement=list?.parent,block=statement?.parent;
    if(matches&&ts.isVariableDeclarationList(list)&&list.declarations.length===1&&ts.isVariableStatement(statement)&&ts.isBlock(block)&&block.statements.length===2&&block.statements[0]===statement&&ts.isReturnStatement(block.statements[1])){
     let expression=block.statements[1].expression;while(expression&&ts.isParenthesizedExpression(expression))expression=expression.expression;
@@ -291,7 +304,13 @@ async function checkerInputHash(base,batch,out){
  for(const suffix of ['.out.json','.checker.batch.json','.checker.out.json','.checker-projection.json','.check.txt'])raw[suffix]=await readFile(base+suffix,'utf8');
  const literalEvidence=(await literalFields(base,batch,out)).evidence;
  if(literalEvidence)sidecars['.literal-fields.json']=await readFile(base+'.literal-fields.json','utf8');
- return createHash('sha256').update(JSON.stringify({batch,out,glossary,dnt,voiceEn,voiceTarget,sidecars,checker,raw,...(literalEvidence?{literalEvidence}:{})})).digest('hex');
+ const renderedLeadEvidence=[];
+ for(const label of JSON.parse(sidecars['.catalog-ui-labels.json']??'[]'))if(label.part==='rendered-lead'){
+  const catalog=catalogSources.find(c=>c.surface===label.surface),entry=catalog?.en.strings.find(s=>s.key===label.catalogKey);
+  const sha256=value=>createHash('sha256').update(value).digest('hex');
+  renderedLeadEvidence.push({surface:label.surface,catalogKey:label.catalogKey,sourceFile:label.sourceFile,callerHash:sha256(await readFile(path.join(repo,label.sourceFile))),sourceEntryHash:sha256(JSON.stringify(entry??null)),targetValueHash:sha256(JSON.stringify(catalog?.tr[label.catalogKey]??null))});
+ }
+ return createHash('sha256').update(JSON.stringify({batch,out,glossary,dnt,voiceEn,voiceTarget,sidecars,checker,raw,...(literalEvidence?{literalEvidence}:{}),...(renderedLeadEvidence.length?{renderedLeadEvidence}:{})})).digest('hex');
 }
 async function assemble(name){
  const base=path.join(directory,name.replace(/\.md$/,''));const {batch,assembly}=await json(base+'.json');const out=await json(base+'.out.json');
diff --git a/apps/help/test/translate-help-portuguese.test.ts b/apps/help/test/translate-help-portuguese.test.ts
index 5ee70589d..2c64eb3ca 100644
--- a/apps/help/test/translate-help-portuguese.test.ts
+++ b/apps/help/test/translate-help-portuguese.test.ts
@@ -119,6 +119,79 @@ it('copies the actual bold first sentence only from the ShareModal lead renderer
  }
  await rm(base+'.catalog-ui-labels.json');expect(run('assemble').status).toBe(0);expect(JSON.parse(await readFile(base+'.json','utf8')).assembly.protectedValues).toEqual(data.assembly.protectedValues);
 },60000);
+const viewOnlyLead={token:'keep00000',surface:'web',catalogKey:'files.description.viewOnlyPeopleCanOpenIsfolderSelectTrueTheFolderOther',sourceFile:'apps/web/src/components/share-modal.tsx',sourceValue:'**View only**',part:'rendered-lead',sourceTerminalPeriod:false,reason:'The actual parameterized ShareModal caller renders the complete plain first sentence in bold.'};
+async function isolatedShareCaller(base:string){
+ const web=path.resolve(base,'../../../../../apps/web'),caller=path.join(web,'src/components/share-modal.tsx'),original=await readFile(caller,'utf8');
+ await rm(web);await mkdir(path.dirname(caller),{recursive:true});await writeFile(caller,original);return {caller,original};
+}
+it('copies the actual parameterized ShareModal View only rendered lead without evaluating ICU remainder branches',async()=>{
+ const {base,run,data}=await fixture('Checked locally.',[],'## Steps\n\nOpen **View only**.\n');
+ await isolatedShareCaller(base);await isolatedCatalogs(base,'web');
+ await writeFile(base+'.catalog-ui-labels.json',JSON.stringify([viewOnlyLead]));const result=run('assemble');expect(result.status,result.stderr).toBe(0);
+ expect(JSON.parse(await readFile(base+'.json','utf8')).assembly.protectedValues.keep00000.value).toBe('**Só visualização.**');
+ expect(await readFile(base+'.target.json','utf8')).toContain('**Só visualização.**');
+ expect(await readFile(path.join(base,'../../../src/content/translations/pt-br/fixture.md'),'utf8')).toContain('Abra **Só visualização.**');
+ await rm(base+'.catalog-ui-labels.json');expect(run('assemble').status).toBe(0);expect(JSON.parse(await readFile(base+'.json','utf8')).assembly.protectedValues).toEqual(data.assembly.protectedValues);
+},60000);
+it('keeps the actual no-argument ShareModal photo metadata rendered lead accepted',async()=>{
+ const {base,run}=await fixture('Checked locally.',[],'## Steps\n\nOpen **Remove photo metadata**.\n');
+ const {caller,original}=await isolatedShareCaller(base);await isolatedCatalogs(base,'web');
+ await writeFile(base+'.catalog-ui-labels.json',JSON.stringify([{...viewOnlyLead,catalogKey:'files.description.removePhotoMetadataPhotosAreHandedOverWithoutLocationCameraAnd',sourceValue:'**Remove photo metadata**',sourceTerminalPeriod:false}]));
+ const result=run('assemble');expect(result.status,result.stderr).toBe(0);
+ expect(JSON.parse(await readFile(base+'.json','utf8')).assembly.protectedValues.keep00000.value).toBe('**Remover metadados das fotos.**');
+ expect(await readFile(base+'.target.json','utf8')).toContain('**Remover metadados das fotos.**');
+ const paths=[base+'.json',base+'.target.json',path.join(base,'../../../src/content/translations/pt-br/fixture.md')],before=await Promise.all(paths.map(p=>readFile(p,'utf8')));
+ await writeFile(caller,original.replace("t('files.description.removePhotoMetadataPhotosAreHandedOverWithoutLocationCameraAnd')","t('files.description.removePhotoMetadataPhotosAreHandedOverWithoutLocationCameraAnd', { isFolder: String(isFolder), isBundle: String(isBundle) })"));
+ const invalid=run('assemble');expect(invalid.status).not.toBe(0);expect(invalid.stderr).toContain('Catalog UI label');expect(await Promise.all(paths.map(p=>readFile(p,'utf8')))).toEqual(before);
+},60000);
+it('rejects parameterized ShareModal argument or renderer drift atomically',async()=>{
+ const {base,run}=await fixture('Checked locally.',[],'## Steps\n\nOpen **View only**.\n'),{caller,original}=await isolatedShareCaller(base);
+ await writeFile(base+'.catalog-ui-labels.json',JSON.stringify([viewOnlyLead]));expect(run('assemble').status).toBe(0);
+ const paths=[base+'.json',base+'.target.json',path.join(base,'../../../src/content/translations/pt-br/fixture.md')],before=await Promise.all(paths.map(p=>readFile(p,'utf8')));
+ const invocation=`t('${viewOnlyLead.catalogKey}', { isFolder: String(isFolder), isBundle: String(isBundle) })`;
+ const invalidCalls=['t()',`t('${viewOnlyLead.catalogKey}')`,`t('${viewOnlyLead.catalogKey}', {})`,`t('${viewOnlyLead.catalogKey}', options)`,`t('${viewOnlyLead.catalogKey}', ...options)`,`t('${viewOnlyLead.catalogKey}', { isFolder: String(isFolder), isBundle: String(isBundle) }, extra)`,
+  ...['{ isFolder: String(isFolder) }','{ isFolder: String(isFolder), isBundle: String(isBundle), extra: true }','{ ...options, isFolder: String(isFolder), isBundle: String(isBundle) }','{ [isFolder]: String(isFolder), isBundle: String(isBundle) }',"{ 'isFolder': String(isFolder), isBundle: String(isBundle) }",'{ isFolder, isBundle }','{ folder: String(isFolder), isBundle: String(isBundle) }','{ isBundle: String(isBundle), isFolder: String(isFolder) }','{ isFolder: isFolder, isBundle: String(isBundle) }','{ isFolder: String(isBundle), isBundle: String(isBundle) }','{ isFolder: Boolean(isFolder), isBundle: String(isBundle) }','{ isFolder: String(isFolder, extra), isBundle: String(isBundle) }','{ isFolder: String(...isFolder), isBundle: String(isBundle) }','{ isFolder: String?.(isFolder), isBundle: String(isBundle) }','{ isFolder: String(isFolder), isBundle: String(other) }','{ isFolder: String(isFolder), isBundle: String(isBundle), isBundle: String(isBundle) }'].map(object=>`t('${viewOnlyLead.catalogKey}', ${object})`),invocation.replace('t(', 'translate('),invocation.replace('t(', 't?.('),invocation.replace('t(', 't<string>(')];
+ const mutations=invalidCalls.map(call=>original.replace(invocation,call)).concat([
+  original.replace(`leadAndRest(${invocation})`,`otherRenderer(${invocation})`),
+  original.replace("return m ? [m[1], m[2]] : [message, ''];","return [message, ''];"),
+  original.replace(`const [lead, rest] = leadAndRest(${invocation})`,`const [rest, lead] = leadAndRest(${invocation})`),
+  original.replaceAll('<span className="font-medium text-foreground">{lead}</span>','<span>{lead}</span>'),
+  original.replaceAll('{lead}</span>','{rest}</span>')]);
+ for(const mutated of mutations){
+  expect(mutated).not.toBe(original);await writeFile(caller,mutated);const result=run('assemble');expect(result.status,mutated.slice(mutated.indexOf('share-view-only'))).not.toBe(0);expect(result.stderr).toContain('Catalog UI label');
+  expect(await Promise.all(paths.map(p=>readFile(p,'utf8')))).toEqual(before);
+ }
+ await writeFile(caller,original);expect(run('assemble').status).toBe(0);
+},120000);
+it('rejects nonplain or argument-dependent parameterized ShareModal leads atomically',async()=>{
+ const {base,run}=await fixture('Checked locally.',[],'## Steps\n\nOpen **View only**.\n');await isolatedShareCaller(base);
+ const {enPath,ptPath,en,pt}=await isolatedCatalogs(base,'web'),entry=en.strings.find((s:any)=>s.key===viewOnlyLead.catalogKey),english=entry.source,portuguese=pt[viewOnlyLead.catalogKey];
+ await writeFile(base+'.catalog-ui-labels.json',JSON.stringify([viewOnlyLead]));expect(run('assemble').status).toBe(0);
+ const paths=[base+'.json',base+'.target.json',path.join(base,'../../../src/content/translations/pt-br/fixture.md')],before=await Promise.all(paths.map(p=>readFile(p,'utf8')));
+ const invalid=[['View. only. Rest.',portuguese],['View only! Rest.',portuguese],['View only.Rest.',portuguese],['View only.',portuguese],['{isFolder} View only. Rest.',portuguese],['{isFolder, select, true {View only.} other {View only.}} Rest.',portuguese],['**View only.** Rest.',portuguese],
+  ...['Só {isFolder} visualização. Resto.','{isFolder, select, true {Só visualização.} other {Só visualização.}} Resto.','Só visualização! Resto.','Só visualização.Resto.','Só visualização.','Só visualização.   ','**Só visualização.** Resto.','Só visualização\u202e. Resto.','Só visualização.\nResto.'].map(dst=>[english,dst])];
+ for(const [src,dst] of invalid){
+  entry.source=src;pt[viewOnlyLead.catalogKey]=dst;await writeFile(enPath,JSON.stringify(en));await writeFile(ptPath,JSON.stringify(pt));const result=run('assemble');expect(result.status,`${src}/${dst}`).not.toBe(0);expect(result.stderr).toContain('Catalog UI label');expect(await Promise.all(paths.map(p=>readFile(p,'utf8')))).toEqual(before);
+ }
+ entry.source=english;pt[viewOnlyLead.catalogKey]=portuguese;await writeFile(enPath,JSON.stringify(en));await writeFile(ptPath,JSON.stringify(pt));expect(run('assemble').status).toBe(0);
+},120000);
+it('invalidates parameterized ShareModal reviews when actual caller or catalog evidence changes',async()=>{
+ const {base,run}=await fixture('Checked locally.',[],'## Steps\n\nOpen **View only**.\n'),{caller,original}=await isolatedShareCaller(base);
+ const {enPath,ptPath,en,pt}=await isolatedCatalogs(base,'web');await writeFile(base+'.catalog-ui-labels.json',JSON.stringify([viewOnlyLead]));
+ const record=await reviews(base,run);let result=record();expect(result.status,result.stderr).toBe(0);
+ const paths=[base+'.json',base+'.target.json',base+'.review-status.json',path.join(base,'../../../src/content/translations/pt-br/fixture.md')],before=await Promise.all(paths.map(p=>readFile(p,'utf8')));
+ await writeFile(caller,original+'\n// Changed caller evidence.\n');result=record();expect(result.status).not.toBe(0);expect(result.stderr).toContain('Checker inputs changed');expect(await Promise.all(paths.map(p=>readFile(p,'utf8')))).toEqual(before);
+ await writeFile(caller,original);expect(record().status).toBe(0);
+ const source=JSON.stringify(en);en.strings.find((s:any)=>s.key===viewOnlyLead.catalogKey).max+=1;await writeFile(enPath,JSON.stringify(en));result=record();expect(result.status).not.toBe(0);expect(result.stderr).toContain('Checker inputs changed');expect(await Promise.all(paths.map(p=>readFile(p,'utf8')))).toEqual(before);
+ await writeFile(enPath,source);expect(record().status).toBe(0);
+ pt[viewOnlyLead.catalogKey]+=' Mais informações.';await writeFile(ptPath,JSON.stringify(pt));result=record();expect(result.status).not.toBe(0);expect(result.stderr).toContain('Checker inputs changed');expect(await Promise.all(paths.map(p=>readFile(p,'utf8')))).toEqual(before);
+},60000);
+it('keeps unrelated ShareModal evidence outside reviews without a rendered-lead annotation',async()=>{
+ const {base,run}=await fixture(),{caller,original}=await isolatedShareCaller(base),{enPath,ptPath,en,pt}=await isolatedCatalogs(base,'web');
+ const record=await reviews(base,run);let result=record();expect(result.status,result.stderr).toBe(0);
+ await writeFile(caller,original+'\n// Unused caller evidence.\n');en.strings.find((s:any)=>s.key===viewOnlyLead.catalogKey).max+=1;pt[viewOnlyLead.catalogKey]+=' Mais informações.';
+ await writeFile(enPath,JSON.stringify(en));await writeFile(ptPath,JSON.stringify(pt));result=record();expect(result.status,result.stderr).toBe(0);
+},60000);
 it('rejects ShareModal helper or bold-control drift without changing assembled artifacts',async()=>{
  const {base,run}=await fixture('Checked locally.',[],'## Steps\n\nOpen **Only these people can open it**.\n');
  const label={token:'keep00000',surface:'web',catalogKey:'files.description.onlyThesePeopleCanOpenItRecipientsConfirmTheirEmailWith',sourceFile:'apps/web/src/components/share-modal.tsx',sourceValue:'**Only these people can open it**',part:'rendered-lead',sourceTerminalPeriod:false,reason:'Actual separate bold first sentence.'};
@@ -569,7 +642,7 @@ it.each([
  ['Showing the first 200,000 characters. Download the file to see the rest.','common.description.showingTheFirstTextRenderMaxCharactersDownloadTheFileTo',{textRenderMax:{number:200000}},'Mostrando os primeiros 200.000 caracteres. Baixe o arquivo para ver o restante.'],
  ['Too large to preview inline (size)','common.error.tooLargeToPreviewInlineSize',{size:'size'},'Este item é grande demais para a prévia no app (size).','omitted'],
  ["This file isn't a valid disk image",'common.label.thisFileIsnTAValidNoun',{noun:{surface:'web',catalogKey:'common.label.diskImage',sourceFile:'apps/web/src/components/archive-viewer/archive-viewer.tsx'}},'Este arquivo não é válido como Imagem de disco'],
-])('renders the complete archive catalog with documented simple arguments: %s',async(source,catalogKey,args,want,sourceTerminalPeriod)=>{
+])('renders the complete archive catalog with documented simple arguments: %s',async(source,catalogKey,args,want,sourceTerminalPeriod?:string)=>{
  const {base,run,data}=await fixture('Checked locally.',[],`## Steps\n\nOpen **${source}**.\n\n<figcaption>Choose **${source}**.</figcaption>\n`);
  const token=Object.entries(data.assembly.protectedValues).find(([,v]:any)=>v.sourceValue===`**${source}**`&&v.kind!=='English screenshot UI label')![0];
  const label={token,surface:'web',catalogKey,sourceFile:'apps/web/src/components/archive-viewer/archive-viewer.tsx',sourceValue:`**${source}**`,part:'simple-arguments',arguments:args,sourceTerminalPeriod,reason:'Actual full archive message with documented argument values.'};

```
