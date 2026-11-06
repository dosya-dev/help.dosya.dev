import {expect,it} from 'vitest';
import {translationReleaseProblems,releaseCorpusHash} from '../scripts/check-translation-release.mjs';
const en={articleId:'hc-example',locale:'en',revision:2,status:'published',sourceHash:'source',contentHash:'english'};
const tr={...en,locale:'tr',revision:1,sourceRevision:2,sourceHash:'source',contentHash:'turkish',translationHash:'turkish-metadata-and-body'};
const pass={accepted:true,reviewer:'reviewer-1',date:'2026-10-22'};
const approvals={'tr:hc-example':{contentHash:'turkish',translationHash:'turkish-metadata-and-body',sourceHash:'source',monolingual:pass,meaning:pass,native:pass}};
it('rejects missing, draft, stale and unreviewed translations',()=>{
 expect(translationReleaseProblems([en],{})).toContain('tr:hc-example: missing');
 expect(translationReleaseProblems([en,{...tr,status:'draft'}],approvals)).toContain('tr:hc-example: draft');
 expect(translationReleaseProblems([en,{...tr,sourceRevision:1}],approvals)).toContain('tr:hc-example: stale source');
 expect(translationReleaseProblems([en,tr],{})).toContain('tr:hc-example: native review required');
});
it('binds independent and native review evidence to the actual source and translation',()=>{
 expect(translationReleaseProblems([en,tr],approvals)).toEqual([]);
 expect(translationReleaseProblems([en,{...tr,translationHash:'changed-title'}],approvals)).toContain('tr:hc-example: missing or outdated review evidence');
 expect(translationReleaseProblems([en,{...tr,contentHash:'changed'}],approvals)).toContain('tr:hc-example: missing or outdated review evidence');
 expect(translationReleaseProblems([en,tr],{'tr:hc-example':{...approvals['tr:hc-example'],native:{accepted:false}}})).toContain('tr:hc-example: native review required');
});

it('accepts native release sign-off for the exact reviewed language corpus',()=>{
 const {native,...articleReview}=approvals['tr:hc-example'];
 const release={'tr:hc-example':articleReview,nativeReviews:{tr:{...pass,corpusHash:releaseCorpusHash([en,tr],'tr')}}};
 expect(translationReleaseProblems([en,tr],release)).toEqual([]);
 expect(translationReleaseProblems([en,{...tr,translationHash:'changed'}],release)).toContain('tr:hc-example: native review required');
});

it('keeps draft-only German out of release requirements while retaining Turkish checks',()=>{
 const de={...tr,locale:'de',status:'draft'};
 expect(translationReleaseProblems([en,tr,de],approvals)).toEqual([]);
 expect(translationReleaseProblems([en,de],{})).toContain('tr:hc-example: missing');
});
it('activates the entire German corpus and native review gate when its first guide is published',()=>{
 const enOther={...en,articleId:'hc-other'};
 const trOther={...tr,articleId:'hc-other'};
 const de={...tr,locale:'de'};
 const catalog=[en,enOther,tr,trOther,de];
 const review={'tr:hc-example':approvals['tr:hc-example'],'tr:hc-other':approvals['tr:hc-example'],'de:hc-example':{...approvals['tr:hc-example'],native:{accepted:false}}};
 const problems=translationReleaseProblems(catalog,review);
 expect(problems).toContain('de:hc-other: missing');
 expect(problems).toContain('de:hc-example: native review required');
 expect(translationReleaseProblems(catalog,{})).toContain('de:hc-example: monolingual review required');
 expect(translationReleaseProblems(catalog,{})).toContain('de:hc-example: meaning review required');
 expect(translationReleaseProblems([en,tr,{...de,sourceRevision:1}],review)).toContain('de:hc-example: stale source');
});
