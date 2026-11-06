---
{
  "articleId": "hc-mobile-preview-code-markdown",
  "locale": "fr",
  "revision": 1,
  "title": "Prévisualiser du code source ou du Markdown sur mobile",
  "summary": "Consultez le code ou le Markdown sur mobile jusqu’à 200 Kio. Utilisez le renvoi à la ligne, la copie et le partage, et tenez compte des éléments Markdown pris en charge.",
  "category": "files",
  "articleSlug": "mobile-preview-code-markdown",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/TextStage.tsx, apps/mobile/src/viewer/codeHighlight.ts, apps/mobile/src/viewer/stages/MarkdownStage.tsx, apps/mobile/src/viewer/markdown.ts. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "aperçu code Markdown mobile",
    "aperçus de documents mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7e77c60349ea6d1e54d37bef4cf15b51394ca4bcadc4b2c7dd463e5271130ff3"
}
---
dosya prévisualise les fichiers texte dans l’application seulement si leur taille déclarée ne dépasse pas 200 × 1024 octets. Au-delà, l’état trop volumineux propose **Enregistrer sur le téléphone** si le téléchargement est autorisé.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" alt="Processus d’aperçu code et Markdown : classification du fichier, plafond de 200 Kio, vue syntaxique ou Markdown rendu, renvoi à la ligne, défilement et recours à Enregistrer." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus code et Markdown : ouvrez un fichier texte pris en charge, vérifiez sa vue et son nombre de lignes, activez le renvoi à la ligne ou faites défiler, examinez les limites du rendu et enregistrez si nécessaire. <a class="workflow-map-full" href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le code source s’affiche en police à chasse fixe, avec lignes numérotées et coloration syntaxique légère. Markdown affiche un document mis en forme au lieu du code brut.

## Étapes

1. Ouvrez le fichier et vérifiez son extension, sa taille, son badge de verrouillage et son nombre de lignes.
2. Pour du code, examinez les lignes colorées selon le langage et utilisez **Activer le retour à la ligne** ou le défilement horizontal.
3. Utilisez **Copier** ou **Partager** dans la barre d’outils du code seulement après chargement du contenu entier.
4. Pour Markdown, comparez titres, emphase, listes, citations, liens, séparateurs, code en ligne et blocs de code à l’intention de la source.
5. Lisez les constructions Markdown non prises en charge comme du texte de paragraphe, sans supposer un rendu CommonMark complet.
6. Si le fichier dépasse 200 Kio ou si l’aperçu échoue, enregistrez-le si autorisé et ouvrez-le dans un éditeur dédié.

### Classification du code

dosya reconnaît le balisage courant, JavaScript/TypeScript, CSS, Java/Kotlin/Swift/famille C, Go/Rust, JSON, SQL, YAML/TOML/INI, shell, Python/Ruby/Lua et de nombreuses extensions de texte brut. La coloration traite chaque ligne sans conserver l’état de l’analyseur. Chaînes et commentaires multilignes peuvent être mal colorés. C’est une aide à la lecture, pas un compilateur.

### Éléments Markdown pris en charge

Le moteur de rendu gère les titres visuels de niveaux 1–3, les paragraphes, le gras, l’italique, le code en ligne, les liens externes sûrs, les blocs de code, les citations, les listes ordonnées ou non et les séparateurs horizontaux. Les titres au-delà du niveau 3 utilisent le style du niveau 3. Tableaux, images et structures imbriquées restent du texte lisible, sans analyse en blocs enrichis.

Seules les URL externes sûres s’ouvrent dans le navigateur système. Un fichier en lecture seule peut être lu, pas enregistré. Le contenu restreint reste hors du cache disque persistant.

## Résultat attendu

Un fichier pris en charge de 200 Kio au plus s’ouvre en code lisible coloré ou en Markdown mis en forme selon le thème. Le contenu long ou non pris en charge reste accessible par défilement, texte brut ou enregistrement externe autorisé.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Télécharger sur mobile](/files/mobile-download-file)
