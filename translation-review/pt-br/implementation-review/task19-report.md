# Task19 report

Changed only `apps/help/test/build.test.ts` for the assertion correction. The existing published-catalog build assertion now checks the emitted HTML language using `languageTags[a.locale as Locale]` from `src/lib/locales`.

## RED evidence

Command: isolated `node --input-type=module` harness reading the preserved fixture metadata from `/var/folders/3b/dnyncm9n449d6dcprn6h9w800000gn/T/help-pt-br-seo-aMORzS/fixture-pages.json`, the actual published `apps/help/dist/pt-br/account/create-and-verify-account/index.html`, and the `languageTags` mapping in `apps/help/src/lib/locales.ts`.

Result for `hc-create-account`: metadata locale `pt-br`; actual fixture HTML contains `<html lang="pt-BR">`; old exact assertion match `false`; mapped assertion match `true`; mapped tag `pt-BR`.

## Verification

- `npm test -- --testTimeout 120000 --maxWorkers 2 test/build.test.ts` (from `apps/help`): **passed**, 1 file and 158 tests.
- `npm run typecheck` (from `apps/help`): **passed**, 63 files, 0 errors, 0 warnings, 21 hints. Output included existing Astro markdown plugin deprecation and TypeScript deprecation notices.
- `git diff --check -- apps/help/test/build.test.ts`: **passed**.

No runtime, content, glossary, generated artifacts, or proof files were changed for this task. No commit created.
