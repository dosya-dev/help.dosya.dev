---
{
  "articleId": "hc-text-editor-save-changes",
  "locale": "fr",
  "revision": 1,
  "title": "Enregistrer les modifications d’un fichier texte",
  "summary": "Enregistrez le texte modifié comme nouvelle version, distinguez Enregistrer et Enregistrer la version, puis vérifiez le contenu après succès ou réponse incertaine.",
  "category": "files",
  "articleSlug": "text-editor-save-changes",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts et apps/api/src/pages/api/upload/init.ts le 2026-10-14. Le comportement en production n’a pas été interrogé ; cette révision attend sa publication. Vérification ciblée le 2026-10-23 dans apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts et le parcours d’initialisation des importations : distinction entre l’éditeur pleine page texte/Markdown et l’éditeur superposé, notamment le chargement du contenu actuel, les commandes d’enregistrement, les brouillons et les contrôles de conflit côté client. Date de vérification complète d’origine conservée ; la production n’a pas été interrogée.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "enregistrer les modifications de texte",
    "modifier du texte dans le navigateur",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "59f64828fe9145213f78fa51e75e37abf9d6af963694b5c1aa40a6bbaca36e18"
}
---
Les éditeurs importent le document modifié entier comme nouvelle version du même fichier. Le texte brut et Markdown ouverts depuis Fichiers utilisent **Enregistrer** dans l’éditeur pleine page, qui reste ouvert après succès. Les autres textes lisibles reconnus utilisent **Enregistrer la version** dans l’éditeur superposé, qui se ferme après succès.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" alt="Schéma en quatre étapes adapté au thème : relire le texte, choisir Enregistrer la version, attendre la fin de l’enregistrement et rouvrir la dernière version." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre le processus Enregistrer la version de l’éditeur superposé. L’éditeur pleine page texte/Markdown utilise Enregistrer et reste ouvert après l’enregistrement. <a class="workflow-map-full" href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Accès requis.** Il faut être membre de l’espace de travail, accéder à Fichiers, avoir `upload_files`, une destination accessible en écriture et assez de stockage dans le forfait/l’espace. Les règles d’extension d’importation, de taille par fichier, de quota du membre, de simultanéité, de périmètre masqué et de sauvegarde verrouillée s’appliquent aussi.

## Étapes

1. Ouvrez un fichier compatible avec **Modifier** et apportez le changement minimal voulu. Le passage à la ligne des longues lignes ne signifie pas qu’elles ont été reformatées.
2. Relisez les lignes voisines. dosya envoie tout le document, pas un correctif partiel : toute suppression involontaire ailleurs serait incluse.
3. Choisissez **Enregistrer** en pleine page ou **Enregistrer la version** dans l’éditeur superposé. Le bouton désactivé affiche **Enregistrement…** pendant la requête. L’éditeur pleine page peut d’abord signaler un changement du fichier : annulez et fusionnez, enregistrez une copie ou écrasez délibérément après examen du conflit.
4. Gardez l’onglet ouvert jusqu’à la fin. Les brouillons locaux en pleine page aident à récupérer le texte si le stockage du navigateur est disponible ; ce ne sont pas des enregistrements cloud terminés. L’éditeur superposé garde le texte non enregistré en mémoire uniquement.
5. En pleine page, **Enregistré comme nouvelle version** confirme le succès ; l’éditeur reste ouvert avec l’état d’enregistrement à jour. L’éditeur superposé affiche **Enregistré — Nouvelle version du fichier enregistrée.**, se ferme et actualise la visionneuse.
6. Vérifiez le texte modifié et la ligne de la version la plus récente. L’éditeur pleine page peut ouvrir **Historique des versions** ; l’éditeur superposé revient à la visionneuse. En cas d’échec, gardez une copie locale avant de réessayer. Après une réponse réseau incertaine, vérifiez le contenu actuel.

**Messages d’échec.** L’éditeur pleine page affiche **Impossible d’ajouter ce fichier** avec les détails ; l’éditeur superposé affiche **Enregistrement impossible**. L’initialisation ou le transfert d’octets peuvent fournir un message serveur, `Impossible de lancer l’importation` ou `Impossible d’enregistrer`. Gardez le brouillon et résolvez la cause. Si le serveur a enregistré le texte mais que sa réponse s’est perdue, l’échec signalé ne prouve pas l’absence de nouvelle version.

## Résultat attendu

Un enregistrement confirmé garde l’identifiant et le nom du fichier et fait du texte modifié le contenu actuel. Les versions précédentes restent soumises aux durées et limites de conservation. En pleine page, **Enregistrer une copie** crée plutôt un fichier nommé séparément. Après un échec signalé, vérifiez le contenu actuel avant de supposer qu’aucune écriture n’a eu lieu.

## Guides associés

- [Quels fichiers texte peut-on modifier ?](/files/edit-text)
- [Ouvrir et consulter l’historique des versions](/files/version-history)
