---
{
  "articleId": "hc-text-editor-version-conflict",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre un conflit de modification de texte",
  "summary": "Protégez le texte modifié si une autre version a pu être enregistrée : gardez le brouillon, rouvrez le contenu actuel, fusionnez les modifications voulues et enregistrez une fois.",
  "category": "files",
  "articleSlug": "text-editor-version-conflict",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts et apps/api/src/pages/api/upload/init.ts le 2026-10-14. Le comportement en production n’a pas été interrogé ; cette révision attend sa publication. Vérification ciblée le 2026-10-23 dans apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts et le parcours d’initialisation des importations : distinction entre l’éditeur pleine page texte/Markdown et l’éditeur superposé, notamment le chargement du contenu actuel, les commandes d’enregistrement, les brouillons et les contrôles de conflit côté client. Date de vérification complète d’origine conservée ; la production n’a pas été interrogée.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "conflit de version de texte",
    "modifier du texte dans le navigateur",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "1a4a529da8907cb9aaf34c268afbab12d7d8223377a10f54b1d598f60a5e8c39"
}
---
L’éditeur pleine page de `.txt`, `.md` et `.markdown` vérifie les détails actuels du fichier avant d’enregistrer et peut avertir : **Ce fichier a été modifié depuis son ouverture.** L’éditeur superposé des autres textes lisibles n’a pas ce contrôle préalable. Aucun n’envoie `expected_version` pour rendre l’écriture finale atomique : le contrôle pleine page n’exclut donc pas une modification entre la vérification et l’importation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" alt="Schéma en quatre étapes adapté au thème : copier le brouillon non enregistré, fermer sans enregistrer, rouvrir la dernière version et fusionner avant de choisir Enregistrer la version." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre comment garder le brouillon et fusionner manuellement : nécessaire dans l’éditeur superposé, ce processus reste utile avec le contrôle de conflit préalable de l’éditeur pleine page. <a class="workflow-map-full" href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Arrêtez de modifier dès qu’un autre client a enregistré le même fichier. Si l’éditeur pleine page signale un changement, choisissez **Annuler** pour l’examiner ; ne choisissez pas **Écraser** automatiquement.
2. Copiez tout le brouillon dans un éditeur local ou un fichier temporaire sûr. L’éditeur superposé garde le contenu non enregistré en mémoire seulement. L’éditeur pleine page stocke des brouillons locaux si le stockage du navigateur est disponible, sans garantir leur récupération ni un enregistrement cloud.
3. Examinez **Versions** et le contenu actuel. L’éditeur pleine page propose **Enregistrer une copie** pour garder le brouillon dans un fichier séparé du même dossier, puis ouvre cette copie. Sinon, gardez le brouillon localement avant de quitter. En pleine page, si vous quittez avec des modifications non enregistrées, l’éditeur propose **Continuer à modifier** ou **Abandonner les modifications** ; les abandonner efface aussi le brouillon local.
4. Rouvrez **Modifier** sur le contenu actuel et fusionnez seulement les changements voulus. L’éditeur pleine page charge toujours les octets actuels ; pour l’éditeur superposé, choisissez **Dernière** dans l’aperçu avant de rouvrir Modifier.
5. Choisissez **Enregistrer** en pleine page ou **Enregistrer la version** dans l’éditeur superposé. En pleine page, **Écraser** enregistre délibérément le brouillon comme nouvelle version actuelle après l’avertissement de conflit ; il ne fusionne pas les documents. En cas d’échec, gardez le brouillon et vérifiez le contenu actuel avant de réessayer après une réponse incertaine.
6. Rouvrez **Versions** et examinez la nouvelle ligne **Dernière** : elle doit contenir les changements acceptés et vos modifications fusionnées.

**Pourquoi se coordonner reste nécessaire.** L’API d’importation accepte `expected_version` et peut refuser les clients utilisant une ancienne version avec `409 version_conflict`, mais aucun éditeur web ne l’envoie. Le contrôle séparé avant enregistrement en pleine page aide sans garantir une écriture atomique ; l’éditeur superposé n’a pas d’avertissement équivalent. Coordonnez les modifications et vérifiez le résultat final.

**Après un enregistrement accidentel.** Tant qu’une ancienne version est conservée selon les durées et limites de conservation, prévisualisez-la et comparez-la à la ligne de la nouvelle version actuelle. Fusionnez dans une version suivante ou utilisez Restaurer, qui crée une autre version sans effacer l’historique.

## Résultat attendu

La dernière version contient les changements délibérément acceptés, ou le brouillon est gardé en copie séparée. Vous avez vérifié le contenu actuel sans traiter le contrôle de conflit côté client comme une garantie d’écriture atomique.

## Guides associés

- [Modifier du texte avec les commandes web actuelles](/files/edit-text)
- [Utiliser l’historique des versions de fichier par ajout](/files/version-history)
