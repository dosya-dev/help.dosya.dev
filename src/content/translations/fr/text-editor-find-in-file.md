---
{
  "articleId": "hc-text-editor-find-in-file",
  "locale": "fr",
  "revision": 1,
  "title": "Rechercher du texte dans un fichier dosya",
  "summary": "Recherchez un terme dans l’éditeur CodeMirror, passez d’une occurrence à l’autre sans déclencher les raccourcis de Fichiers. Le document reste inchangé tant qu’il n’est pas enregistré.",
  "category": "files",
  "articleSlug": "text-editor-find-in-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts et apps/api/src/pages/api/upload/init.ts le 2026-10-14. Le comportement en production n’a pas été interrogé ; cette révision attend sa publication. Vérification ciblée le 2026-10-23 dans apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts et le parcours d’initialisation des importations : distinction entre l’éditeur pleine page texte/Markdown et l’éditeur superposé, notamment le chargement du contenu actuel, les commandes d’enregistrement, les brouillons et les contrôles de conflit côté client. Date de vérification complète d’origine conservée ; la production n’a pas été interrogée.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "rechercher dans un fichier texte",
    "modifier du texte dans le navigateur",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "0bfed7c62dac15ec193de988adb6ed1b9e68ebc7043e122c565b03a845dc44c9"
}
---
Les éditeurs web dosya utilisent la recherche CodeMirror. Depuis Fichiers, `.txt`, `.md` et `.markdown` ouvrent l’éditeur pleine page ; les autres textes lisibles reconnus ouvrent l’éditeur superposé. La recherche change seulement la sélection et la zone affichée ; elle ne crée pas de version.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" alt="Schéma en quatre étapes adapté au thème : ouvrir un fichier texte compatible, lancer la recherche dans l’éditeur, parcourir les occurrences et fermer la recherche sans enregistrer." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le processus distingue la recherche dans l’éditeur du champ de recherche de la page Fichiers. <a class="workflow-map-full" href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant la recherche.** Le bouton **Modifier** apparaît uniquement si le nom ou le type MIME correspond à du texte reconnu, si le fichier ne dépasse pas 2 Mio et s’il n’est pas en mode `full_lock`.

## Étapes

1. Ouvrez le fichier texte dans Fichiers et choisissez **Modifier** dans l’en-tête de la visionneuse. Attendez l’affichage de la barre de nom et du document modifiable. L’éditeur pleine page charge le contenu actuel ; l’éditeur superposé utilise la version choisie dans l’aperçu.
2. Appuyez sur Ctrl+F sous Windows/Linux ou Command+F sous macOS. L’éditeur pleine page ouvre sa barre de recherche, même depuis l’aperçu Markdown, et réaffiche le volet source. Dans l’éditeur superposé, cliquez d’abord dans le document pour donner le focus à CodeMirror.
3. Saisissez un mot ou une expression distinctifs dans le panneau de recherche CodeMirror. Utilisez la ponctuation exacte ou les options de casse seulement si elles sont proposées et nécessaires.
4. Passez à l’occurrence suivante ou précédente avec les commandes ou raccourcis affichés. Regardez la sélection active du document plutôt que le compteur de recherche du navigateur.
5. Sans résultat, raccourcissez le terme et vérifiez les espaces, la ponctuation et le contenu chargé. Choisir une ancienne ligne des versions ne fournit les anciens octets qu’à l’éditeur superposé ; l’éditeur pleine page charge le contenu actuel.
6. Fermez le panneau une fois terminé. Si vous n’avez fait que lire, fermez l’éditeur. Enregistrez les modifications voulues avec **Enregistrer** en pleine page ou **Enregistrer la version** dans l’éditeur superposé.

**Distinguez les deux recherches.** **Rechercher des fichiers…** recherche les noms de fichiers et dossiers dans la liste Fichiers. Ctrl/Command+F recherche dans le document chargé une fois le focus dans l’éditeur. Hors de CodeMirror, la recherche de page du navigateur peut s’afficher.

## Résultat attendu

L’éditeur passe d’une occurrence à l’autre du terme recherché sans modifier le fichier. La recherche ne crée aucune version. Pour enregistrer, utilisez **Enregistrer** en pleine page ou **Enregistrer la version** dans l’éditeur superposé.

## Guides associés

- [Modifier du texte compatible dans le navigateur](/files/edit-text)
- [Consulter les versions avant modification](/files/version-history)
