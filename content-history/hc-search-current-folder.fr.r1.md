---
{
  "articleId": "hc-search-current-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Rechercher dans le bon dossier",
  "summary": "Recherchez les noms de fichiers et dossiers dans un dossier dosya, comprenez le périmètre non récursif et le délai de 300 ms, puis retrouvez les résultats attendus s’ils manquent.",
  "category": "files",
  "articleSlug": "search-current-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 2026-10-14 dans apps/web/src/pages/files.tsx, apps/web/src/lib/files-request.ts, apps/api/src/pages/api/files/index.ts et apps/api/src/lib/repo/repo-d1/listing.ts ; aucune donnée de recherche en production consultée. Correction ciblée vérifiée le 2026-10-22 avec apps/api/src/lib/listing/folder-listing-core.ts et apps/api/src/pages/api/files/index.search-sort.unit.test.ts : la recherche par nom dans le dossier actuel filtre les dossiers comme les fichiers, sans rechercher récursivement leurs descendants. La date de revue de l’article complet et les captures conservent leur périmètre d’origine. Aucune recherche en production effectuée.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "rechercher dans le dossier actuel",
    "recherche tri et vues",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "a484922c74ee241190fd97c64fe3d81bfca75f8a66c1ebac5111866a146d7d5b"
}
---
Le champ ordinaire **Rechercher des fichiers…** recherche les noms de fichiers et dossiers directement dans le dossier du fil d’Ariane. Aucun sélecteur de périmètre distinct n’existe ; les résultats des sous-dossiers ne sont pas inclus.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" alt="Processus dans le dossier actuel : fil d’Ariane, saisie du nom, mise à jour après 300 millisecondes, enfants directs et pagination." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Accédez d’abord au dossier, puis cherchez parmi ses fichiers directs. Vérifiez le fil d’Ariane si un résultat imbriqué reste hors périmètre. <a class="workflow-map-full" href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans **Fichiers** sur le web, utilisez le fil d’Ariane ou ouvrez les dossiers jusqu’au dossier voulu. Pour un membre limité à un dossier, la racine apparente est le dossier attribué : la recherche ne peut pas remonter au-dessus.
2. Cliquez sur **Rechercher des fichiers…** et saisissez une partie du nom. La recherche ignore la casse pour le texte ASCII ; % et _ sont des caractères ordinaires, pas génériques.
3. Attendez 300 millisecondes après la dernière frappe. dosya écrit la recherche dans q dans l’URL et rétablit la page 1.
4. Examinez les fichiers et dossiers correspondants directement dans ce dossier. Le nom filtre aussi les dossiers ; les fichiers d’un sous-dossier correspondant restent exclus jusqu’à son ouverture.
5. Utilisez **Précédent** ou **Suivant** si **Page X sur Y** apparaît. Le web demande 100 lignes par page ; l’API accepte des tailles de page de 10 à 500.
6. Pour chercher ailleurs, accédez à un autre dossier en conservant la recherche. La navigation conserve q, relance la recherche sur les nouveaux enfants directs et réinitialise la pagination.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Résultats Fichiers de dosya avec les noms correspondants, le fil d’Ariane actuel et les commandes de pagination." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Vérifiez le fil d’Ariane actuel et chaque nom renvoyé : les sous-dossiers visibles servent à naviguer, pas à rechercher récursivement les fichiers. <a href="/screenshots/search-files-results-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le résultat contient les lignes de fichiers listés, non supprimés, dont le nom contient la recherche et dont l’identifiant de dossier correspond exactement à l’emplacement actuel. Un élément peut rester affiché avec accès restreint si son verrou est `full_lock` : déverrouillez-le avant d’accéder à son contenu. À la racine de l’espace, la même règle s’applique aux fichiers racine. La recherche n’examine ni le texte des documents, ni les tags audio, ni les commentaires, ni les autres métadonnées.

L’opération ne modifie rien. Elle respecte l’accès à la page Fichiers, la restriction à un dossier, les règles de masquage et de visibilité du verrouillage complet : vider la recherche ne révèle rien au-delà des droits du membre.

## Dépannage

- **Un résultat d’un sous-dossier manque.** Ouvrez ce sous-dossier et laissez la recherche conservée s’y exécuter : la recherche du dossier actuel est volontairement non récursive.
- **Des dossiers apparaissent près des fichiers correspondants.** Le nom filtre les lignes de fichiers et de dossiers. Un dossier correspondant permet de naviguer ; il n’est pas un résultat récursif pour ses fichiers.
- **Aucun fichier ne correspond à votre recherche s’affiche.** Retirez la ponctuation ou raccourcissez le fragment du nom, puis attendez le délai de recherche.
- **Impossible de charger ce dossier. s’affiche.** Lisez l’erreur précise en dessous et appuyez sur **Réessayer**. Si l’accès a changé, revenez à un dossier dans votre périmètre attribué.

## Guides associés

- [Rechercher des fichiers](/files/search-files)
- [Organiser les fichiers](/files/organize-files)
