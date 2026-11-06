---
{
  "articleId": "hc-mobile-search-correct-scope",
  "locale": "fr",
  "revision": 1,
  "title": "Rechercher dans le bon périmètre sur mobile",
  "summary": "Recherchez dans l’espace actif, séparez fichiers et dossiers, appliquez un des quatre tris côté client sans supposer un périmètre limité au dossier.",
  "category": "files",
  "articleSlug": "mobile-search-correct-scope",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/mobile/app/search.tsx, apps/mobile/src/files/search-view.ts, apps/mobile/src/files/api.ts, apps/api/src/lib/listing/file-search-core.ts. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "bon périmètre de recherche mobile",
    "navigation et recherche mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ac9d29a50e13e4fb0d1ae993a55abf95d3ca5266d0b1d3ae8e155e61734987d0"
}
---
**Recherche** sur mobile interroge l’espace actif, pas seulement le dossier ouvert auparavant. Le choix du bon espace de travail définit donc le périmètre.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" alt="Processus de recherche mobile : confirmer l’espace, saisir le nom, filtrer par Tout, Fichiers ou Dossiers, puis vérifier les détails de la ligne avant ouverture." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de recherche mobile : confirmez l’espace, saisissez le nom du fichier ou dossier, filtrez par Tout, Fichiers ou Dossiers, puis vérifiez les détails de la ligne avant ouverture. <a class="workflow-map-full" href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

L’écran propose **Tout**, **Fichiers** et **Dossiers**. Les tris **Nom A-Z**, **Nom Z-A**, **Plus récent d’abord** et **Plus ancien d’abord** s’appliquent à la page reçue, dossiers avant fichiers. L’API cherche une sous-chaîne dans les noms et tient compte des droits de membre, de l’accès aux fichiers, du masquage, des parents verrouillés et de la restriction de dossier.

## Étapes

1. Revenez à un onglet principal et vérifiez le nom d’espace dans l’en-tête avant **Recherche**.
2. Saisissez une partie distinctive du nom de fichier ou dossier dans **Rechercher des fichiers et des dossiers**.
3. Choisissez **Fichiers** ou **Dossiers** si la liste mixte **Tout** est ambiguë.
4. Ouvrez **Trier** et appliquez l’un des quatre tris à la page actuelle.
5. Lisez nom et métadonnées de la ligne avant ouverture ; les résultats mobiles n’affichent pas de chemin complet de dossiers.
6. Si l’élément manque, sélectionnez l’espace qui le possède et relancez la recherche. Onglets et tri n’élargissent pas ce périmètre.

Un membre restreint à un dossier ne voit que son sous-arbre autorisé, malgré la recherche sur tout l’espace. Descendants masqués et éléments derrière un parent verrouillé restent cachés sans autorisation. La recherche mobile n’a pas de filtre distinct de périmètre de dossier.

## Résultat attendu

Le résultat provient de l’espace nommé dans l’en-tête et respecte le sous-arbre accessible au membre. Onglets et tri clarifient la page reçue sans signifier une recherche dans un autre espace ou seulement le dossier ouvert auparavant.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Changer de compte mobile](/account/mobile-switch-account)
