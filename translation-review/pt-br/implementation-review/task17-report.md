# Task17 report

Implemented bounded pt-br literal-fields annotations for the complete four-item raw quota-diagnostic list and the exact node_modules keyword. Whole unchanged source/target, ordered diagnostic IDs, strict one-list/one-bold-text-item AST, exact raw literal presence, unique known fields/IDs, explicit rationale and checker-literal registration are required before any artifact write. No general untranslated-prose exemption. Existing token, metadata, UTF16 and independent-review gates remain. Source SHA pins cover reviewed diagnostic provenance, transport, actual rendering, external matcher/key allowlist/ICU and runtime English/BR catalogs; keyword pins cover visible defaults/exact pattern comparison. Current digests and sidecar/registry enter checker freshness; non-opted checker hashes preserve existing behavior.

Verification:
- Real CLI regression watched RED Untranslated keyword0/body0 then GREEN.
- Actual-digest freshness mutation watched RED incorrectly accepted record; restored validation then GREEN.
- Independent reviewer /root/pt_br_task17_review found P2: mdast entities/escapes decoded to registered text, but raw checker projection failed after writes. Added real entity/backslash regression watched RED, added raw inclusion precheck before saves, targeted2tests GREEN10.19s. Independent re-review also ran2tests GREEN and closed finding, no remaining findings/declined behaviors.
- Initial full Help:347pass/1existing family-plan leading-status timeout at15000ms under competing unrelated Vitest CPU load. Log /tmp/help-pt-br-task17-full-tests.log. This run also spanned latest review correction and is not the final evidence.
- Final stable full Help:348/348 across22files, exit0,364.33s with60000ms timeout. Log /tmp/help-pt-br-task17-full-tests-r1.log.
- node --check and git diff --check pass.
- All3948 protected raw input files and207 original glossary terms unchanged before commit. All Portuguese content remains draft/native0; no production write, push, merge or publication.

The source pins are deliberately conservative whole-file pins. Later source/caller/matcher/catalog changes require reviewing and updating the relevant registry evidence. No automated native approval is implied.
