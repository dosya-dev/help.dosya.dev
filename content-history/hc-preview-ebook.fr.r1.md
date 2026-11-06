---
{
  "articleId": "hc-preview-ebook",
  "locale": "fr",
  "revision": 1,
  "title": "Prévisualiser un EPUB ou livre numérique dans dosya",
  "summary": "Lisez les livres compatibles sur le web, utilisez le sommaire, la recherche, les signets, les thèmes et la progression locale et résolvez les erreurs d’ouverture.",
  "category": "files",
  "articleSlug": "preview-ebook",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/web/src/components/book-viewer.tsx, apps/web/src/lib/reader/readingState.ts, apps/web/src/lib/helpers.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "aperçu de livre numérique",
    "aperçus de documents et données",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b302d1a0618681152a1c8a6835a034f7c4b3f7ad2685ec66d36d9d71d6ef492f"
}
---
Le lecteur web ouvre EPUB, MOBI, AZW3, FB2 et CBZ avec le moteur de livre intégré au projet. Il propose une navigation par pages, un sommaire, une recherche, des signets, des thèmes et un réglage de la taille du texte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" alt="Processus de livre numérique : ouvrir un livre compatible, vérifier la section et le pourcentage, ajouter un signet local et confirmer la reprise près de la position enregistrée dans le même navigateur." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de livre numérique : ouvrez un livre compatible, vérifiez la section et le pourcentage, ajoutez un signet local et confirmez la reprise près de la position enregistrée dans le même navigateur. <a class="workflow-map-full" href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La ligne de position indique la section actuelle et le pourcentage. L’enregistrement de la position est différée après les changements de page ; les signets et la progression sont stockés dans ce navigateur pour ce fichier, sans synchronisation vers un autre navigateur ou l’application mobile.

## Étapes

1. Ouvrez un livre compatible dans la visionneuse web Fichiers et attendez une première position lisible.
2. Utilisez **Sommaire**, **Page précédente** ou **Page suivante** pour atteindre une section connue.
3. Vérifiez son titre et le pourcentage dans la ligne de position.
4. Utilisez **Rechercher**, un thème de lecture ou les commandes de réduction/agrandissement du texte si besoin.
5. Choisissez **Marquer cette page**, puis vérifiez son repère local durable dans **Signets**.
6. Fermez et rouvrez le même livre dans le même navigateur : la reprise doit être près de la position enregistrée.

Le lecteur garde au plus 200 résultats cumulés par session de recherche. Si la requête du fichier brut échoue, le message contient **Impossible de télécharger le livre (_status_)** ; une erreur du lecteur peut afficher **Impossible d’ouvrir ce livre.** Téléchargez l’original pour tester ailleurs. Effacer le stockage web retire aussi la progression et les signets enregistrés sur cet appareil.

## Résultat attendu

Le livre s’affiche avec une navigation fonctionnelle et un pourcentage visible. Le même navigateur reprend à la position enregistrée. Une erreur de téléchargement ou d’analyse produit un message, pas un lecteur vide.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Examiner une archive](/files/archive-preview)
