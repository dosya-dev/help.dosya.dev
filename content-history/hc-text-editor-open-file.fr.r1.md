---
{
  "articleId": "hc-text-editor-open-file",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir un fichier dans l’éditeur de texte dosya",
  "summary": "Ouvrez les fichiers texte compatibles de 2 Mio ou moins, distinguez l’éditeur pleine page texte/Markdown de l’éditeur superposé à la visionneuse et repérez les problèmes de chargement.",
  "category": "files",
  "articleSlug": "text-editor-open-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts et apps/api/src/pages/api/upload/init.ts le 2026-10-14. Le comportement en production n’a pas été interrogé ; cette révision attend sa publication. Vérification ciblée le 2026-10-23 dans apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts et le parcours d’initialisation des importations : distinction entre l’éditeur pleine page texte/Markdown et l’éditeur superposé, notamment le chargement du contenu actuel, les commandes d’enregistrement, les brouillons et les contrôles de conflit côté client. Date de vérification complète d’origine conservée ; la production n’a pas été interrogée.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "ouvrir un fichier dans l’éditeur de texte",
    "modifier du texte dans le navigateur",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "11424f9226d1cb779256aedbc6790a545b4384bcb69a631fe65441d0aacc311b"
}
---
L’aperçu et l’édition utilisent le même détecteur de texte lisible, mais **Modifier** impose deux conditions : le fichier ne dépasse pas 2 Mio et n’a pas de verrouillage complet.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" alt="Schéma en quatre étapes adapté au thème : choisir la version de l’aperçu texte, vérifier si elle est modifiable, choisir Modifier et vérifier que CodeMirror a chargé ces octets." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre l’éditeur superposé : la version choisie dans l’aperçu en lecture seule fournit le contenu initial. Le texte brut et Markdown ouvrent désormais un éditeur pleine page distinct avec le contenu actuel. <a class="workflow-map-full" href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Texte reconnu.** dosya accepte les extensions courantes de texte brut, Markdown, JSON, YAML, CSV/TSV, XML, HTML/CSS, JavaScript/TypeScript, Python, SQL, shell, configuration, sous-titres et code source. Il reconnaît aussi les types MIME texte et les noms sans extension comme `README`, `LICENSE`, `Dockerfile`, `Makefile` et `.env`.

## Étapes

1. Dans **Fichiers**, sélectionnez le nom du fichier. `.txt`, `.md` et `.markdown` utilisent l’éditeur pleine page, qui charge le contenu actuel quelle que soit la version de l’aperçu. Pour les autres textes lisibles reconnus, l’éditeur se superpose à la visionneuse : choisissez **Dernière**, ou une ancienne version si vous souhaitez partir de ses octets.
2. Vérifiez que la visionneuse affiche du texte, pas une carte de fichier incompatible. L’aperçu refuse les contenus de plus de 2 Mio et signale que le fichier est trop volumineux.
3. Repérez **Modifier** dans l’en-tête. Cette commande est absente au-delà de 2 Mio ou si le fichier lui-même est verrouillé en mode `full_lock`.
4. Choisissez **Modifier**. L’éditeur pleine page charge les détails actuels et revalide le contenu brut actuel. L’éditeur superposé charge les octets bruts de la version de l’aperçu choisie, même ancienne. Tous deux initialisent CodeMirror avec passage automatique à la ligne.
5. Vérifiez le nom du fichier. L’éditeur pleine page propose **Enregistrer** ; Markdown propose aussi **Côte à côte**, **Modifier** et **Aperçu**, avec Modifier et Aperçu sur écran étroit. L’éditeur superposé propose **Enregistrer la version** et charge la prise en charge syntaxique des langages reconnus.
6. Si le chargement échoue, l’éditeur pleine page reste sur une erreur avec **Réessayer**. L’éditeur superposé se ferme et affiche **Éditeur indisponible — Impossible d’ouvrir l’éditeur de texte.** Vérifiez l’accès et la connexion avant de réessayer.

**Encodage.** L’aperçu reconnaît les marques d’ordre des octets UTF-16 petit-boutiste et gros-boutiste. L’éditeur charge la réponse comme du texte via le navigateur : gardez une copie locale séparée avant de modifier un fichier sensible à l’encodage.

## Résultat attendu

L’éditeur pleine page ouvre le contenu texte brut ou Markdown actuel avec **Enregistrer**. L’éditeur superposé ouvre la version choisie dans l’aperçu avec **Enregistrer la version**. Un problème de chargement ne crée aucune version et s’affiche dans l’interface d’erreur de l’éditeur concerné.

## Guides associés

- [Suivre le processus d’édition de texte dosya](/files/edit-text)
- [Consulter l’historique des versions d’un fichier](/files/version-history)
