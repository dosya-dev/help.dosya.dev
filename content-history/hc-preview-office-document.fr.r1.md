---
{
  "articleId": "hc-preview-office-document",
  "locale": "fr",
  "revision": 1,
  "title": "Prévisualiser un document Office dans dosya",
  "summary": "Ouvrez les documents Office compatibles en PDF converti sur le web, utilisez l’éditeur si vous y êtes autorisé et comprenez les limites de taille du fichier source et du rendu.",
  "category": "files",
  "articleSlug": "preview-office-document",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/web/src/components/office-preview.tsx, apps/web/src/components/file-viewer.tsx, apps/api/src/pages/api/files/[id]/preview-pdf.ts, apps/api/src/lib/onlyoffice/formats.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "aperçu de document Office",
    "aperçus de documents et données",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "4ac983cd0765d0bcd0c8604b813ab5dc0fc5471bfb144bb0c9d378b81e426c0e"
}
---
La visionneuse web Fichiers convertit les documents Office compatibles en PDF à la demande. DOCX, XLSX et PPTX sont éditables dans ONLYOFFICE ; DOC, XLS, PPT, ODT, ODS, ODP et RTF passent aussi par l’aperçu converti en lecture seule. CSV s’ouvre d’abord en tableau dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" alt="Processus Office web : ouvrir un fichier compatible, attendre le chargement ou la préparation, lire le PDF converti et choisir Ouvrir dans l’éditeur ou Télécharger si cela convient." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus Office web : ouvrez un fichier compatible, attendez le chargement ou la préparation, lisez le PDF converti et choisissez Ouvrir dans l’éditeur ou Télécharger si cela convient. <a class="workflow-map-full" href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La source de conversion est limitée à 50 Mo ; le composant web n’intègre pas de PDF converti de plus de 20 Mo. L’aperçu dépend de la version choisie du fichier : le rendu actuel est mis en cache, une ancienne version est convertie temporairement.

## Étapes

1. Ouvrez le fichier Office depuis **Fichiers** et vérifiez le nom et la version dans la visionneuse.
2. Attendez **Chargement de l’aperçu…** puis, si la conversion est déjà en cours, **Préparation de l’aperçu…**.
3. Lisez un titre de section, une valeur de cellule ou un titre de diapositive pour confirmer la bonne version.
4. Utilisez la barre PDF pour les pages ; l’aperçu ne modifie pas le document source.
5. Choisissez **Ouvrir dans l’éditeur** si le type et les droits permettent l’édition ; enregistrer crée une nouvelle version.
6. En cas de repli vers la carte du fichier, choisissez **Télécharger** et ouvrez l’original dans une application Office compatible.

L’aperçu web réessaie deux fois une réponse 503, avec **Retry-After** du serveur ou 3 secondes par défaut. Toute erreur de récupération, réponse non réussie, source de plus de 50 Mo ou PDF rendu de plus de 20 Mo ramène à la carte du fichier. Une source en lecture seule ou verrouillée n’est pas convertie en dérivé conservé.

## Résultat attendu

Un document compatible et accessible apparaît en PDF lisible pour la version choisie. L’édition reste une action explicite distincte ; les erreurs de taille, d’accès ou de conversion laissent la commande Télécharger disponible pour accéder à l’original.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Examiner une archive](/files/archive-preview)
