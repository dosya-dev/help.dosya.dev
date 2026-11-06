# Task 15: preserve Portuguese quotation delimiters absorbed by immutable URLs

Reproduced s3-path-style-troubleshoot body2: extraction protects URL ending in the closing curly quote. Existing checker projection replaces the whole token with a non-ICU marker and loses one delimiter, so valid expanded Portuguese fails and an actual missing opening quote could pass.

Keep canonical source, protected tokens, reviewer inputs and published content untouched. For pt-br checker projection only, append any terminal curly quote delimiters from URL protected values to their marker (source and target values respectively). Do not expose URL names or change ICU masking, other locales or literal equality checks.

Validation: real isolated CLI regression must fail before fix on balanced prose, pass after, and reject missing opening quote. Run full Help tests, syntax/diff checks, independent fresh review. No production publish or writes.
