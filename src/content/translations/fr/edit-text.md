---
{
  "articleId": "hc-edit-text",
  "locale": "fr",
  "revision": 1,
  "title": "Modifier un fichier texte dans le navigateur",
  "summary": "Modifiez les fichiers texte compatibles jusqu’à 2 Mio en ligne dans dosya, enregistrez le contenu entier comme nouvelle version et récupérez votre travail en cas d’échec d’enregistrement.",
  "category": "files",
  "articleSlug": "edit-text",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts, apps/api/src/pages/api/upload/init.ts et apps/api/src/lib/upload/init-gates.ts. Le comportement en production n’a pas été retesté. Vérification ciblée le 2026-10-23 dans apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts et le parcours d’initialisation des importations : distinction entre l’éditeur pleine page texte/Markdown et l’éditeur superposé, notamment le chargement du contenu actuel, les commandes d’enregistrement, les brouillons et les contrôles de conflit côté client. Date de vérification complète d’origine conservée ; la production n’a pas été interrogée.",
  "related": [
    "hc-preview-files",
    "hc-version-history"
  ],
  "keywords": [
    "modifier un fichier texte",
    "éditeur web",
    "enregistrer du texte",
    "stockage cloud",
    "gestion de fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "46978778fbb89a7c778dc0e00dc3ad7dd89a49e154075d1a12115e8224f86cd9"
}
---
La visionneuse web peut modifier les fichiers texte reconnus de 2 Mio ou moins. L’enregistrement importe tout le contenu de l’éditeur comme nouvelle version du même fichier dosya ; il n’enregistre pas automatiquement chaque frappe.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-light-href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/edit-text-workflow-map-2026-10-14.webp" alt="Processus d’édition web : ouvrir un fichier texte compatible, l’enregistrer et vérifier sa nouvelle version." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Apportez un changement maîtrisé dans l’éditeur plein écran, enregistrez le document entier, puis vérifiez la version obtenue avant de terminer. <a class="workflow-map-full" href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-light-href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Fichiers compatibles et droits requis

Sont reconnues les extensions courantes de texte brut, code source, configuration, balisage, données, sous-titres, shell et différences. Les noms sans extension comme `README`, `LICENSE`, `Dockerfile`, `Makefile` et les fichiers cachés courants commençant par un point sont aussi admissibles, ainsi que les types MIME texte reconnus. L’éditeur propose des modes syntaxiques pour TypeScript et JavaScript, Python, JSON, Markdown, CSS, HTML, SQL, YAML, Rust et Go, avec le texte brut par défaut.

**Modifier** apparaît si le texte est reconnu, si la taille enregistrée ne dépasse pas 2 Mio et si le fichier n’est pas entièrement verrouillé. L’enregistrement reste soumis aux contrôles d’importation : qualité de membre de l’espace de travail, droit **Importer des fichiers**, restriction au dossier, destination active, règles de verrouillage, de taille et d’extension, quota de stockage et nombre de transferts simultanés. Un fichier en lecture seule ou restreint peut donc s’ouvrir dans l’éditeur sans pouvoir être enregistré.

## Étapes

1. Ouvrez le fichier depuis **Fichiers** dans un navigateur. Vérifiez le nom dans l’en-tête avant de choisir **Modifier**.
2. Pour `.txt`, `.md` et `.markdown`, Fichiers ouvre l’éditeur CodeMirror pleine page avec le contenu actuel, même après l’aperçu d’une ancienne version. Les autres textes lisibles reconnus ouvrent l’éditeur superposé sur la version choisie dans l’aperçu. Tous deux utilisent le renvoi automatique à la ligne ; le premier suit le thème de l’application, le second utilise un thème de code sombre.
3. Effectuez la modification voulue. Pour annuler une frappe non enregistrée, utilisez la commande d’annulation habituelle de l’éditeur.
4. Choisissez **Enregistrer** en pleine page ou **Enregistrer la version** dans l’éditeur superposé. Le bouton affiche **Enregistrement…** pendant l’envoi du texte entier. En pleine page, Ctrl+S ou Command+S enregistre aussi. Si le contrôle préalable signale une autre version, examinez le conflit avant de continuer.
5. En pleine page, **Enregistré comme nouvelle version** confirme le succès, actualise l’état d’enregistrement et laisse l’éditeur ouvert. L’éditeur superposé affiche **Enregistré — Nouvelle version du fichier enregistrée.**, se ferme et actualise la visionneuse.
6. Rouvrez le fichier, vérifiez le passage modifié, puis utilisez **Versions** pour comparer l’ancien contenu si nécessaire.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Référence de la visionneuse de fichier : emplacement de Modifier dans l’en-tête et vérification des versions dans l’inspecteur, au fil du processus web." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Cette référence montre l’éditeur superposé. Le texte brut et Markdown ouvrent désormais un éditeur pleine page distinct : utilisez sa commande Historique des versions ou revenez à Fichiers pour vérifier la version enregistrée. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Enregistrement et récupération

Fermer n’importe pas le contenu courant. En pleine page, si vous quittez avec des modifications non enregistrées, l’éditeur propose **Continuer à modifier** ou **Abandonner les modifications** ; l’éditeur demande au navigateur d’afficher un avertissement en cas de rechargement ou de fermeture de l’onglet. Si son stockage est disponible, l’éditeur garde des brouillons locaux et peut proposer **Restaurer** ou **Ignorer** à une ouverture ultérieure compatible, sans garantir leur récupération ni un enregistrement cloud automatique. L’éditeur superposé n’a ni confirmation dédiée ni récupération locale : copiez ailleurs tout texte important non enregistré avant de fermer.

Avant l’importation, l’éditeur pleine page vérifie l’existence d’une autre version et peut proposer **Annuler**, **Écraser** ou **Enregistrer une copie**. Écraser ajoute le brouillon comme nouvelle version actuelle ; Enregistrer une copie crée un fichier séparé dans le même dossier et l’ouvre. L’éditeur superposé n’a pas ce contrôle. Aucune requête n’inclut de contrôle atomique de version attendue : coordonnez les modifications simultanées même sans avertissement.

En pleine page, une erreur de chargement reste affichée avec **Réessayer** ; dans l’éditeur superposé, elle le ferme et affiche **Éditeur indisponible — Impossible d’ouvrir l’éditeur de texte.** Vérifiez l’accès et la connexion avant de rouvrir. Les échecs d’enregistrement affichent **Impossible d’ajouter ce fichier** en pleine page ou **Enregistrement impossible** dans l’éditeur superposé, avec des détails comme **Impossible de lancer l’importation** ou **Impossible d’enregistrer**. Gardez le contenu de l’éditeur et résolvez le problème de droits, de règles, de quota, de verrou ou de réseau. Après une réponse incertaine, vérifiez le contenu actuel avant de supposer qu’aucun enregistrement n’a eu lieu. Le nettoyage des sessions périmées récupère les sessions d’importation abandonnées ; l’interface ne garantit pas la libération immédiate des places de transfert retenues.

L’enregistrement ne modifie pas l’objet de stockage sur place : il inscrit une nouvelle version du même fichier. Les précédentes restent disponibles selon les durées et limites de conservation de l’espace et peuvent être restaurées tant qu’elles existent. Une restauration ultérieure est une opération distincte ; fermer sans enregistrer ne crée aucune version.

## Résultat attendu

Le contenu modifié se rouvre avec la même identité de fichier et une nouvelle version dans l’historique. Si l’enregistrement a été refusé avant toute écriture, l’ancienne version reste actuelle. Gardez le brouillon séparément et vérifiez le contenu actuel en cas de réponse incertaine.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Voir l’historique des versions](/files/version-history)
