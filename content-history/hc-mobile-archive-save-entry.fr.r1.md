---
{
  "articleId": "hc-mobile-archive-save-entry",
  "locale": "fr",
  "revision": 1,
  "title": "Enregistrer un élément d’archive sur mobile",
  "summary": "Enregistrez un élément d’archive pris en charge dans dosya mobile. Choisissez une destination autorisée et vérifiez le plafond de 4 Gio, les collisions, les droits et le quota.",
  "category": "files",
  "articleSlug": "mobile-archive-save-entry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/app/file/[id]/archive.tsx, apps/mobile/app/pick-archive-destination.tsx, apps/mobile/src/archive/archiveSave.ts et apps/api/src/pages/api/files/[id]/archive/save.ts. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "enregistrer un élément d’archive mobile",
    "outils de fichiers mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "8fc48fc96e9663d44e2eda6ef4880ee257f007520a5c62a603fe8a0481488523"
}
---
dosya mobile peut enregistrer comme nouveau fichier cloud un élément d’un ZIP, ISO ou IMG stocké. L’archive reste inchangée. Le fichier extrait consomme du stockage dans l’espace de travail de destination.

<figure class="help-screenshot"><a href="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp" alt="Processus sombre en quatre étapes : élément d’archive, Enregistrer, choix de destination, vérification du résultat et actualisation." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le processus montre l’ouverture d’une archive mobile, le choix d’un élément et d’une destination, son enregistrement, puis la réouverture du résultat. <a href="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Admissibilité et accès**

L’élément doit utiliser STORE ou DEFLATE et ne pas être chiffré. Sa taille décompressée ne doit pas dépasser 4 Gio. Il faut le droit d’importer vers la destination et l’accès au contenu source de l’archive par le contrôle d’aperçu. Une source bloquée ou en lecture seule peut empêcher l’extraction, même si le point de terminaison n’exige pas séparément le droit de téléchargement.

## Étapes

1. Ouvrez l’archive dans dosya mobile et trouvez le fichier. Les lignes protégées par mot de passe indiquent **Cet élément est protégé par un mot de passe et ne peut pas être ouvert.** Une compression non prise en charge indique **Cette entrée utilise une méthode de compression que l’application ne peut pas ouvrir.**
2. Ouvrez l’action **Importer _filename_ dans dosya** de la ligne. L’écran de destination s’intitule **Importer dans…** et indique **Importation de _filename_ depuis archive**.
3. Choisissez un dossier où importer. Une destination entièrement verrouillée, une limite de racine assignée, un droit d’importation absent, une politique de taille ou un stockage insuffisant peuvent empêcher l’enregistrement.
4. Choisissez **Enregistrer ici** et attendez **Import de _name_ dans dosya**. En cas de collision, le nom reçoit un suffixe numérique sûr sans écraser le fichier existant.
5. Ouvrez le nouveau fichier à destination et comparez son nom et sa taille en octets à l’élément d’archive.


**Échecs et reprise**

L’API peut renvoyer **This entry is larger than 4 GiB. Download the archive to extract it.**, **No such entry in this archive.**, **This entry's data does not match its declared size; the archive is malformed.** ou **Could not write the extracted file to storage**. Corrigez le problème signalé de destination, d’accès, de quota ou d’archive et réessayez.

Enregistrer un dossier est une opération distincte, limitée à 500 fichiers admissibles. Annuler ou échouer ensuite peut laisser les fichiers déjà enregistrés. Un échec sur un élément seul ne devrait pas créer d’enregistrement utilisable à destination. Supprimer ensuite le fichier extrait ne retire pas sa source de l’archive.

## Résultat attendu

Un élément admissible est transmis en flux au dossier choisi comme fichier dosya distinct, avec un nom évitant les collisions si nécessaire. L’archive source reste intacte.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Examiner les doublons](/files/review-duplicates)
