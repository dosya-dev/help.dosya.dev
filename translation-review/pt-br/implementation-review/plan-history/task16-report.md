# Task 16 verification

Added opt-in complete-label case-variant and ShareModal rendered-lead annotations.
Canonical sources/catalogs and default label matching remain unchanged. The
rendered-lead path checks the actual TypeScript AST helper semantics and the
same-key call/destructure/direct first bold span before taking a complete
translated first sentence. Only an explicitly omitted documentary period is
allowed. Full target labels, original provenance and budgets stay enforced.

- Case-variant real CLI regression RED at missing annotation match, then GREEN.
- Rendered-lead real CLI regression RED at missing match, then GREEN.
- Independent /root/pt_br_task16_review found Important helper/renderer drift
  bypass. Reproduced RED with isolated changed helper returning whole message;
  AST validation fixed it. Helper/bold-wrapper/lead-value drift now rejects and
  leaves target/draft/packet bytes unchanged. Reviewer reproduced rejection;
  fresh re-review: no Critical/Important/Minor findings.
- Three focused CLI tests pass, including adversarial inputs and provenance.
- Initial full Help run345/34522files84.38s passed before added drift regression.
- Final full Help run346/34622files84.13s exit0, command npm test -- --testTimeout=15000.
  Log /tmp/help-pt-br-task16-full-tests-r1.log; session18888 closed exit0.
- node --check and git diff --check pass.
- Protected3948 inputs and original207 glossary terms unchanged verified.

Only two code/test files committed. Portuguese content remains draft, native
review pending; no production action or publication. Full787 translation,
final stable-glossary proof audit/build/SEO/browser/handoff still required.
