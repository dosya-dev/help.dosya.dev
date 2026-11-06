---
{
  "articleId": "hc-lightroom-archive-xmp-sidecars",
  "locale": "fr",
  "revision": 1,
  "title": "Archiver les fichiers XMP associés aux originaux Lightroom",
  "summary": "Archivez les octets des photos originales avec leurs fichiers XMP associés actuels, vérifiez les règles d’exclusion et toute l’arborescence de dossiers Lightroom reproduite dans dosya.",
  "category": "integrations",
  "articleSlug": "lightroom-archive-xmp-sidecars",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Sources vérifiées localement le 14/10/2026 dans apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua, apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua, apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua. Le parcours « Archiver les fichiers XMP associés aux originaux Lightroom » n’a pas été testé en production ; cette révision attend sa publication.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "archiver les fichiers XMP associés Lightroom",
    "exportation et archivage Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "151bd87f51595f634878b3c85d7a13679282d1545f2363f074e0b7bb06881e5d"
}
---
Le service d’exportation **dosya Archive (originals)** saute le rendu et lit le chemin source de chaque original maître. Avec **Include XMP sidecar files**, il importe aussi le fichier `.xmp` voisin s’il existe ; les copies virtuelles sont ignorées car elles partagent un original maître.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" alt="Processus d’archivage des fichiers XMP associés aux originaux Lightroom : choisissez dosya Archive originals, vérifiez l’espace voulu. Réglez Folder in dosya et gardez Include XMP sidecar files coché. Choisissez les règles d’exclusion, exigez un contenu identique pour les XMP existants. Vérifiez chaque original et XMP actuel dans le dossier dosya en miroir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma va de « Choisissez dosya Archive originals et vérifiez l’espace de travail voulu » à « Vérifiez chaque original et XMP actuel dans le dossier dosya en miroir ». <a class="workflow-map-full" href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Dans Export de Lightroom Classic, choisissez **dosya Archive (originals)** et vérifiez que la connexion vise le bon espace de travail.
2. Définissez **Folder in dosya**, soit **Lightroom Originals** par défaut, et gardez **Include XMP sidecar files** coché.
3. Choisissez le réglage d’exclusion des fichiers existants : les originaux sont comparés selon leur nom et leur taille, les fichiers XMP associés exigent un hachage de contenu identique.
4. Pour actualiser un `.xmp` existant, comparez-le d’abord et renommez ou retirez l’ancien fichier XMP associé dans dosya ; l’archivage garde le nom original et ne peut pas l’écraser.
5. Lisez le bilan final **dosya archive** : fichiers archivés, déjà présents, en échec, copies virtuelles, photos dont l’archivage n’a pas été tenté et erreurs regroupées.
6. Ouvrez le dossier dosya en miroir et vérifiez chaque original concerné et son `.xmp` actuel, y compris tout fichier XMP associé actualisé dont vous aviez libéré le nom.

Les fichiers locaux ne sont jamais déplacés ni supprimés. Un fichier XMP associé absent n’ajoute simplement pas de seconde importation. Les noms originaux sont conservés : un fichier associé modifié dont le nom est occupé n’est pas ignoré comme identique ; son importation échoue avec un message précisant qu’aucune copie renommée n’a été créée. Après trois échecs réseau consécutifs, l’archivage des photos restantes est signalé comme non tenté ; elles peuvent être réexportées.

## Résultat attendu

Chaque original maître non virtuel traité avec succès est copié octet pour octet dans le chemin en miroir. Le bilan tient compte de chaque fichier XMP associé absent, identique ou dont le nom a été libéré. Il se termine par **Your local files were not changed.**

## Guides associés

- [Configurer la publication Lightroom](/integrations/lightroom-configure-publish-service)
- [Reprendre une importation interrompue](/uploading/progress-and-states)