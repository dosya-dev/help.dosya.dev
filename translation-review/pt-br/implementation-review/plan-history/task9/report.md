# Task 9 report

Added occurrence-specific `initial-capital` catalog annotation for complete plain labels where documentation uppercases only the initial ASCII source letter. Actual duplicate badge source `newest` yields exact catalog target `Mais recente`; unrelated default `Newest` mapping no longer needs to be accepted. Catalog target casing stays unchanged; canonical extraction/source/catalogs unchanged.

Genuine real-CLI RED reproduced unsupported mode (red.log). Focused GREEN passed. Independent review found slash paths and Unicode formatting controls accepted; actual CLI RED regression reproduced slash acceptance (review-fix-red.log). Rejected slash and Unicode Cc/Cf on BOTH complete source/target labels. Regression now includes slash plus U+2066/U+202E, invalid source shapes, ICU/markup, provenance, duplicate/conflicting overrides, atomic output/budget guards and removal restoring defaults. Review follow-up clean.

Validation: focused1/1passed; first full Help324passed/1failed due existing family-plan leading-status5000ms timeout. Honest log full-help.log retained. Full rerun with one worker and60000ms test timeout325/325passed,22files,69.96sec,exit0 (full-help-recheck.log). Only Node SQLite ExperimentalWarning. node --check and git diff --check exit0. No production request/native approval/publication.
