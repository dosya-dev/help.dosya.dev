# Task 16: map documentary labels to actual rendered controls

The desktop reconnect guide quotes `Pause sync`, while the global desktop
control's complete catalog label is `Pause Sync` / `Pausar sincronização`.
The current exact-label gate either rejects the real control or borrows an
unrelated short per-pair translation. Add an explicit occurrence-only
`case-variant` annotation: both complete labels must be plain text and equal
after case folding, with existing actual-caller provenance and output limits.
Copy the entire actual Portuguese label. Do not loosen default matching.

A second independently tested mapping is needed for ShareModal's explicit
`leadAndRest` bold first-sentence controls. Canonical Help may omit the final
period; use the complete actually rendered target sentence, with verified
caller and catalog identity. Do not allow arbitrary substrings, ICU fragments,
invented counts, or matching unrelated catalogs. Investigate exact renderer
shape before adding this second mapping.

Keep original English articles/catalogs and published languages immutable.
Real isolated CLI RED/GREEN, rejection/unchanged-artifact tests, full Help suite,
syntax/diff checks and fresh independent review precede claiming completion.
Only code/test files may be committed; Portuguese content remains draft.
