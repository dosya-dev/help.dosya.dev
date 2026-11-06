---
{
  "articleId": "hc-cloud-import-review-duplicates",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier les noms en doublon après une importation cloud",
  "summary": "Vérifiez les noms identiques après importation, distinguez les dossiers fusionnés des fichiers en échec, et gardez les deux sources jusqu’à prouver que leur contenu est identique.",
  "category": "integrations",
  "articleSlug": "cloud-import-review-duplicates",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/lib/cloud-import/types.ts et apps/web/src/lib/cloud-import-toasts.ts. Le comportement en production de « Vérifier les noms en doublon après une importation cloud » n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "vérifier les doublons d’importation cloud",
    "vérifier les résultats d’une importation cloud",
    "aide dosya",
    "intégration du stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "e3ea9d05c4ef86ae5038563da95e92a97dc5e40526218647a0fccb7d567ede9b"
}
---
Vérifiez les doublons selon les deux règles du moteur : les dossiers actifs de même nom sous un même parent fusionnent ; un fichier de même nom dans le dossier de destination bloque le fichier importé. La notification finale donne les nombres, pas les noms des fichiers en conflit.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" alt="Processus de vérification des doublons en quatre étapes : relever le nombre final d’échecs avant de quitter le résultat d’importation ; comparer les enfants du fournisseur au contenu du dossier dosya fusionné ; inspecter la taille, la date et le contenu de chaque fichier de même nom à destination ; renommer délibérément, importer seulement la source manquante et la vérifier." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par « Relever le nombre final d’échecs avant de quitter le résultat d’importation » et se termine par « Renommer délibérément, importer seulement la source manquante et la vérifier ». <a class="workflow-map-full" href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Relevez les nombres de la notification finale, surtout les échecs, avant de quitter le résultat d’importation.
2. Ouvrez le dossier de premier niveau importé et repérez les endroits où un nom de dossier distant correspondait à un dossier déjà présent dans dosya.
3. Comparez la liste des enfants du fournisseur au contenu du dossier dosya fusionné. Vérifiez les noms et ouvrez le contenu, sans vous fier uniquement aux totaux.
4. Pour chaque fichier attendu absent, cherchez une ligne dosya de même nom dans ce dossier exact. Inspectez sa taille, sa date et son contenu.
5. Gardez la source du fournisseur et le fichier dosya existant jusqu’à décider de renommer la source ou la destination, ou de ne garder qu’un des deux fichiers.
6. Après avoir défini un nom unique, importez seulement la source manquante. Vérifiez que la seconde ligne s’ouvre avant de supprimer quoi que ce soit ailleurs.

Un conflit de nom de fichier est un échec d’élément, pas un reçu d’écrasement ; aucune copie de conflit n’est créée. Les dossiers réutilisés gardent leur identité et leurs dates. Seuls les nouveaux dossiers importés reçoivent les dates source fournies par le fournisseur. Dropbox ne fournit pas d’horodatage de dossier.

## Résultat attendu

Chaque fichier source attendu correspond à une copie dosya vérifiée ou à un échec dû à un conflit de nom. Aucun fichier existant n’a été remplacé. Les enfants réunis dans chaque dossier fusionné ont été examinés délibérément.

## Guides associés

- [Suivre la progression d’une importation](/integrations/import-progress)
- [Vérifier la structure des dossiers](/integrations/cloud-import-verify-folders)
