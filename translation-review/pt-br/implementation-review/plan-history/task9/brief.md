# Task 9: documentary initial capitalization of actual catalog labels

Held review-duplicates token keep00034 documents **Newest**, but actual page uses duplicates.label.newest with source `newest`, target `Mais recente`. Default matching selects an unrelated `Newest` key and wrong `Mais novo` target. Preserve canonical extraction/catalogs/source.

Add occurrence-only part `initial-capital` accepting ONLY a complete plain English catalog label starting with an ASCII lowercase letter, with documentary source exactly its first ASCII letter uppercased and every remaining byte unchanged. Both English and Portuguese must be nonempty trimmed plain text, no controls/ICU/markup/path/code. Copy full actual target unchanged. Existing key/use/source-file, token/sourceValue, duplicate/conflict and expanded-budget checks remain mandatory. No arbitrary case folding, substrings, target recasing or global remapping.

Root implements after real failing CLI regression, positive removal and invalid source/target/provenance matrix, focused + full Help tests. Separate fresh independent code review before code commit. Translation remains held until code validated; then assemble, target inspection, genuine sourceblind and full meaning checks. No publication.
