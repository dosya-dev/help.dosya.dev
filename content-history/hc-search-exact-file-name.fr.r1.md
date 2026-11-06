---
{
  "articleId": "hc-search-exact-file-name",
  "locale": "fr",
  "revision": 1,
  "title": "Rechercher un nom de fichier exact",
  "summary": "Trouvez un fichier par son nom complet et son extension. La recherche porte sur une partie du nom, même entre guillemets ; vérifiez les métadonnées et le dossier avant l’ouverture.",
  "category": "files",
  "articleSlug": "search-exact-file-name",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/web/src/components/layout/global-search.tsx, apps/web/src/pages/search.tsx, apps/api/src/lib/listing/file-search-core.ts, apps/web/src/components/file-viewer.tsx. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "rechercher un nom de fichier exact",
    "détails de recherche avancée de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "85e1bc4669ebc920d6a98bfaa39d74605ea2f25afbf7f13f9e7a943433617c51"
}
---
La recherche dosya trouve les portions de nom sans tenir compte de la casse. Saisir le nom complet et son extension précise le motif, mais les guillemets n’activent pas dans le service un mode de correspondance exacte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" alt="Processus par nom exact : saisir le nom complet et l’extension, examiner le nombre de fichiers et les résultats, ouvrir le dossier parent et vérifier les détails." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de recherche par nom exact : saisissez le nom complet et l’extension, examinez le nombre de fichiers et les résultats, ouvrez le dossier parent et vérifiez les détails du fichier. <a class="workflow-map-full" href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La recherche de l’en-tête interroge les fichiers dès deux caractères, hors espaces de début et de fin, après 250 ms sans saisie. Elle affiche au plus cinq fichiers et trois dossiers. La page complète demande au plus 50 lignes par type de résultat, séparées par onglets avec compteurs.

## Étapes

1. Ouvrez la recherche dans l’espace de travail du fichier et saisissez son nom complet, extension comprise.
2. Attendez les 250 ms de la recherche d’en-tête ou ouvrez la page complète pour voir tous les compteurs par catégorie.
3. Choisissez **Fichiers** et comparez chaque nom caractère par caractère ; ignorez les noms proches issus de la recherche par portion de texte.
4. Utilisez la taille, l’auteur de l’importation et la date de création pour distinguer les lignes portant exactement le même nom.
5. Ouvrez le dossier du candidat, puis son onglet **Détails** pour vérifier le contexte du dossier et la version actuelle.
6. Si rien ne correspond, retirez uniquement les caractères incertains ou cherchez une partie distinctive du nom ; les guillemets ne sont pas une syntaxe de recherche exacte.

Vous pouvez ajouter un élément comme `ext:pdf` au début ou à la fin pour limiter l’extension de fichier. `ext:pdf` seul liste ce type. Les règles d’accès excluent toujours les éléments masqués, sous un dossier verrouillé ou hors périmètre : l’absence de résultat peut donc venir des droits, pas de l’orthographe.

## Résultat attendu

Le fichier voulu est identifié par comparaison du nom complet, puis vérification du dossier et des métadonnées. Les noms proches et les fichiers inaccessibles ne sont pas pris pour un résultat exact.

## Guides associés

- [Rechercher des fichiers](/files/search-files)
- [Filtrer la recherche par type de fichier](/files/search-file-type)
