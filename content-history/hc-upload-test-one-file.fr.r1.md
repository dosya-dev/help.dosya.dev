---
{
  "articleId": "hc-upload-test-one-file",
  "locale": "fr",
  "revision": 1,
  "title": "Testez l’importation avec un seul fichier",
  "summary": "Envoyez un échantillon au nom unique dans le dossier final. Attendez Terminé, puis utilisez Voir le fichier et Détails du fichier pour vérifier destination, nom et taille.",
  "category": "uploading",
  "articleSlug": "upload-test-one-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-15. Le comportement en production n’a pas été testé pour cette révision. Vérification dans : apps/web/src/router.tsx, apps/web/src/pages/uploads.tsx, apps/web/src/lib/upload-runner.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/web/src/components/file-detail-panel.tsx.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "tester l’importation d’un fichier",
    "préparation et test d’importation",
    "aide dosya",
    "importation de fichiers"
  ],
  "sourceRevision": 5,
  "sourceHash": "93d09dc9f537b292895d1a27f65eb4862ae97bc45affadfb89cabcabbf4f5d8b"
}
---
Un test avec un seul fichier vérifie l’espace de travail réel, le dossier, le rôle, les contrôles de stockage, la règle d’extension, le chemin de transfert et la confirmation de fin avant une grosse importation. Utilisez un petit fichier représentatif au nom unique. Un nom identique dans la destination peut créer une nouvelle version de l’élément existant.

La route **Importations** exige `access_upload` et la zone d’importation exige `upload_files`. Les paramètres de l’espace de travail peuvent aussi limiter l’extension, la taille, le stockage par membre, les importations simultanées ou le dossier de destination. Au-delà de 50 Mio, les fichiers utilisent des parties de 10 Mio avec reprise. Un petit test ne vérifie donc pas ce chemin multipart.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" alt="Test d’un fichier en quatre étapes : échantillon sans conflit de nom, choix du dossier de destination final, suivi jusqu’à la fin et vérification du chemin et des octets téléchargés." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Utilisez un fichier représentatif dans la destination finale, arrêtez-vous en cas d’erreur, puis vérifiez son chemin stocké et ses octets téléchargés avant d’augmenter le volume. <a class="workflow-map-full" href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Créez ou choisissez un petit fichier source dont l’extension correspond au lot prévu et dont le nom n’existe pas dans la destination.
2. Ouvrez **Importations**, confirmez l’espace de travail actif et réglez **Dossier**, sous **Options d’importation**, sur l’emplacement final exact.
3. Choisissez **Choisir des fichiers**, ajoutez seulement l’échantillon et vérifiez que **File d’importation** affiche un fichier avec le nom et la taille attendus.
4. Gardez l’onglet ouvert pendant que la ligne passe de **Dans la file d’attente** à une progression en pourcentage, puis à **Terminé**. Examinez toute **Erreur** avant d’ajouter d’autres sources.
5. Choisissez **Voir le fichier** sur la ligne terminée, ouvrez **Détails du fichier** et comparez le nom stocké et la taille affichée à ceux de l’échantillon local.
6. Choisissez **Aller à l’emplacement** et vérifiez que le fichier est dans le dossier final. Téléchargez-le et ouvrez-le si le test doit aussi vérifier la récupération des octets.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Vue Fichiers de dosya avec le contenu de destination et le bouton Importer mis en évidence avant un test avec un seul fichier." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Vérifiez l’absence de conflit de nom dans la destination avant d’utiliser l’action <strong>Importer</strong> mise en évidence. <a href="/screenshots/files-upload-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’échantillon atteint **Terminé**, s’ouvre depuis sa ligne terminée et apparaît dans le dossier choisi de l’espace de travail, avec le nom et la taille attendus. Le fichier source local reste intact.

**Votre rôle n’autorise pas l’importation de fichiers** signifie que la page est visible, mais que `upload_files` manque. Demandez de l’aide à un propriétaire ou à un admin. Un refus de taille ou d’extension par l’espace de travail indique le paramètre exact. Un petit test réussi valide le chemin d’importation ordinaire d’un fichier, la destination et les droits. Avant un transfert sans surveillance d’un lot de production dépassant 50 Mio par fichier, testez aussi un gros échantillon multipart.

## Guides associés

- [Importez des fichiers et dossiers dans dosya](/uploading/files-and-folders)
- [Interprétez les états de la file de l’échantillon](/uploading/progress-and-states)
