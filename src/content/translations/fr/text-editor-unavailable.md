---
{
  "articleId": "hc-text-editor-unavailable",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre l’impossibilité d’ouvrir un fichier texte en édition",
  "summary": "Diagnostiquez l’absence de Modifier ou le message Éditeur indisponible : limite de 2 Mio, détection du type, verrouillage, accès brut et règles d’importation.",
  "category": "files",
  "articleSlug": "text-editor-unavailable",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts et apps/api/src/pages/api/upload/init.ts le 2026-10-14. Le comportement en production n’a pas été interrogé ; cette révision attend sa publication. Vérification ciblée le 2026-10-23 dans apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts et le parcours d’initialisation des importations : distinction entre l’éditeur pleine page texte/Markdown et l’éditeur superposé, notamment le chargement du contenu actuel, les commandes d’enregistrement, les brouillons et les contrôles de conflit côté client. Date de vérification complète d’origine conservée ; la production n’a pas été interrogée.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "éditeur de texte indisponible",
    "modifier du texte dans le navigateur",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "506d03c09a99a62f220f82e86e73bc31ad30600257779c01cdca32abb3c579a0"
}
---
L’absence de **Modifier** dépend généralement du type texte, de la taille ou du mode de verrouillage du fichier. Un problème de chargement apparaît sur un écran d’erreur pleine page pour le texte brut et Markdown, et dans la notification **Éditeur indisponible** de l’éditeur superposé pour les autres textes lisibles.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" alt="Schéma en quatre étapes adapté au thème : vérifier le type texte, le seuil de 2 Mio, le verrou du fichier et l’erreur de chargement Éditeur indisponible." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma distingue les conditions d’ouverture des problèmes rencontrés après le choix de Modifier. <a class="workflow-map-full" href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Vérifiez la taille dans **Détails**. L’aperçu texte et l’édition sont limités à exactement 2 × 1024 × 1024 octets ; au-delà, téléchargez le fichier et modifiez-le localement.
2. Vérifiez l’extension ou le type MIME. Les formats binaires incompatibles n’ont pas d’éditeur de texte même si leur nom contient des caractères lisibles.
3. Vérifiez le mode de verrouillage propre au fichier. Un fichier `full_lock` n’a pas de commande **Modifier**, même après déverrouillage avec un mot de passe valide.
4. Si **Modifier** est présent, choisissez-le une fois. Pour `.txt`, `.md` et `.markdown` ouverts depuis Fichiers, un échec de chargement laisse l’écran d’erreur pleine page avec **Réessayer**. Pour les autres textes lisibles, l’éditeur superposé se ferme et affiche **Éditeur indisponible — Impossible d’ouvrir l’éditeur de texte.** si la récupération brute ou l’initialisation échoue.
5. Rétablissez la connexion, actualisez la visionneuse et réessayez. Si l’aperçu normal échoue aussi, testez **Télécharger** : les droits d’accès, les éléments masqués, le verrou d’un parent ou un fichier introuvable peuvent bloquer l’accès aux octets bruts.
6. Si l’ouverture réussit mais pas l’enregistrement, traitez ce problème séparément. **Impossible d’ajouter ce fichier** en pleine page ou **Enregistrement impossible** dans l’éditeur superposé peuvent venir de `upload_files`, du stockage, des règles d’extension, de simultanéité, de destination ou de sauvegarde verrouillée.

**Verrouillage complet.** Le déverrouillage donne accès aux octets sans changer le mode `full_lock` enregistré, toujours exclu de l’éditeur. Si vous y êtes autorisé, retirez ou changez le verrouillage complet avant de rouvrir la visionneuse ; sinon, téléchargez le fichier et modifiez-le localement.

**Ce que l’interface ne diagnostique pas.** Éditeur indisponible regroupe les erreurs de récupération et d’initialisation de l’éditeur superposé. L’éditeur pleine page affiche son erreur de chargement et une commande pour réessayer. Aucun de ces messages ne prouve que le fichier est endommagé. Aucun bouton ne réinitialise le cache de l’éditeur.

## Résultat attendu

Vous ouvrez le fichier dans CodeMirror ou identifiez le blocage précis : texte non reconnu, plus de 2 Mio, verrouillage complet du fichier inchangé, accès aux octets impossible ou problème temporaire de chargement de l’éditeur.

## Guides associés

- [Modifier des fichiers texte lisibles](/files/edit-text)
- [Consulter les versions après un problème d’enregistrement](/files/version-history)
