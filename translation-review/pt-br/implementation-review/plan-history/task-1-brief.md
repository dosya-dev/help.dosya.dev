### Task 1: Portuguese locale and translation infrastructure

**Files:** Help locale/layout/content/build/SEO/search/localized-link scripts and matching tests; `apps/help/scripts/translate-help.mjs` and its tests/package dependency declarations; API Help locale types/new locale migration and populated test; admin Help picker/tests. Do not edit existing article copy, app catalogs, Portuguese glossary, or root-authored pt-br interface content.

- [ ] Write failing regression tests for each Review Focus condition using real temporary fixtures and a populated in-memory migration database.
- [ ] Implement pt-br routing/locale isolation and tag mapping, complete draft exclusions, accent-aware search and development article/fragment links. Default published locale behavior remains unchanged.
- [ ] Extend contextual extraction/assembly/review tooling to pt-br using pt-BR inputs and 30% budgets. Preserve full English round trips, immutable code and expanded lengths; record only genuine complete exact-text reviews with current raw hashes and assembly/checker inputs.
- [ ] Run targeted red→green tests and report readiness of extraction early; root extracts the actual corpus only after tooling is stable.
- [ ] Independent code/spec review, then correct concrete findings and rerun affected checks.
