---
{
  "articleId": "hc-version-upload-replacement",
  "locale": "fr",
  "revision": 1,
  "title": "Importer un remplacement comme nouvelle version de fichier",
  "summary": "Utilisez Importer une nouvelle version, suivez le panneau d’importation, vérifiez le même ID de fichier avec un numéro supérieur et gérez les limites actuelles des opérations concurrentes.",
  "category": "files",
  "articleSlug": "version-upload-replacement",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification dans apps/web/src/pages/files.tsx, apps/web/src/lib/upload-runner.ts, apps/api/src/pages/api/upload/init.ts et apps/web/src/components/file-viewer.tsx le 14/10/2026. Comportement en production non interrogé ; révision en attente de publication.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "importation de version de remplacement",
    "opérations d’historique des versions",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "3181fad4f180153dc2db600034121cc973d0347c0e570af2b5da87da300c45ee"
}
---
**Importer une nouvelle version** transmet le fichier local choisi au moteur d’importation commun avec l’ID du fichier cloud existant. Dans ce parcours, le nom local ne crée pas de deuxième enregistrement cloud.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" alt="Carte en quatre étapes adaptée au thème : Importer une nouvelle version, choisir un fichier local, suivre le panneau d’importation et vérifier la nouvelle ligne Dernière." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le processus de remplacement garde l’enregistrement cloud tout en ajoutant ses nouveaux octets. <a class="workflow-map-full" href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans **Fichiers**, vérifiez le fichier cloud cible à partir de son nom, de son emplacement, de ses détails et de sa version courante. Il faut `upload_files` pour voir l’action du menu contextuel.
2. Ouvrez son menu et choisissez **Importer une nouvelle version**. Le sélecteur masqué accepte un fichier local pour cette cible.
3. Choisissez le remplacement. dosya affiche aussitôt **Importation de la version en cours — Importation de [nom local] en cours. Suivez-la dans le panneau d’importation.**
4. Gardez l’application ouverte et utilisez le panneau d’importation pour suivre, annuler ou reprendre. Le moteur commun utilise le mode multipart au-dessus du seuil configuré et applique les limites de forfait, de stockage, d’extension, de membre et de simultanéité.
5. Après la fin, rouvrez la cible et choisissez **Versions**. La nouvelle ligne au numéro maximal doit être **Dernière**, tandis que le fichier cloud garde son ID et son identité dans la liste.
6. Prévisualisez la nouvelle ligne et comparez la taille, le comportement MIME et le contenu. Si l’importation échoue, examinez le panneau avant de rechoisir le fichier local pour éviter une tentative en double inutile.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Panneau de versions : un fichier cloud avec v3 Dernière et deux lignes antérieures conservées." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Un remplacement réussi ajoute une ligne numérotée à l’historique de ce même fichier. <a href="/screenshots/file-versions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Limite de concurrence.** L’API d’importation prend en charge `expected_version` et peut refuser les clients périmés. Mais cette action Fichiers ne met en file que l’ID d’espace de travail, l’ID du fichier cible et le fichier choisi. Elle ne fixe pas la version vue avant l’ouverture du sélecteur ; revérifiez Dernière à la fin si des collaborateurs peuvent importer en même temps.

## Résultat attendu

L’enregistrement cloud existant gagne une révision Dernière, garde ses versions antérieures et reste accessible par le même ID de fichier. L’opération n’ajoute pas de ligne distincte de même nom.

## Guides associés

- [Examiner toutes les versions de la cible](/files/version-history)
- [Confirmer l’identité de l’enregistrement dans les détails du fichier](/files/file-details)
