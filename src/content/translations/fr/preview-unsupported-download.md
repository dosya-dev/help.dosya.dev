---
{
  "articleId": "hc-preview-unsupported-download",
  "locale": "fr",
  "revision": 1,
  "title": "Gérer un type de fichier sans aperçu dans dosya",
  "summary": "Utilisez les choix exacts Ouvrir en tant que texte et Télécharger pour un aperçu incompatible, comprenez l’illisibilité du binaire et conservez l’original cloud intact.",
  "category": "files",
  "articleSlug": "preview-unsupported-download",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/download.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "aperçu incompatible et téléchargement",
    "aperçus de documents et données",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9951ffc6d16988d48aa3d9a9e0316ab5235ce216be1b92ae552040fc85131c10"
}
---
Sans visionneuse spécialisée pour un fichier, dosya affiche son extension et indique **Aucun aperçu n’est disponible pour ce type de fichier. Vous pouvez l’ouvrir en texte brut. Les données binaires seront illisibles.**

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" alt="Processus de fichier incompatible : vérifier les détails, interpréter l’affichage illisible du binaire, valider un téléchargement inconnu et ouvrir la copie intacte dans une application adaptée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de fichier incompatible : vérifiez les détails, interprétez l’affichage illisible du binaire, validez un téléchargement inconnu et ouvrez la copie intacte dans une application adaptée. <a class="workflow-map-full" href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Ouvrir en tant que texte** est un diagnostic choisi explicitement, pas une conversion. La visionneuse texte refuse les fichiers de plus de 2 Mo et signale normalement la présence d’octets binaires ; en choisissant cette action, vous acceptez leur éventuelle illisibilité. **Télécharger** conserve les octets stockés si le mode et les droits l’autorisent.

## Étapes

1. Vérifiez le nom du fichier, son extension, son type MIME et la version choisie dans les détails.
2. Choisissez **Ouvrir en tant que texte** seulement si le format peut contenir du texte lisible ou pour un diagnostic brut volontaire.
3. Ne prenez pas les caractères binaires illisibles de cette vue pour une source endommagée.
4. Choisissez **Télécharger** pour obtenir l’original intact destiné à son application native.
5. Analysez ou validez le téléchargement selon les règles de votre organisation avant d’ouvrir un exécutable ou une archive inconnus.
6. Ouvrez la copie dans une application compatible et vérifiez le contenu ; gardez la source cloud intacte jusqu’à confirmation du format.

Un fichier en verrouillage complet doit être déverrouillé avant lecture des octets. La lecture seule n’autorise que les voies d’aperçu intégrées prévues et peut interdire le téléchargement en pièce jointe. Si aucune action n’apparaît, vérifiez le verrou et l’accès plutôt que de renommer l’extension.

## Résultat attendu

Le fichier incompatible est examiné volontairement comme texte ou téléchargé octet pour octet pour une application compatible. Aucun aperçu ne réécrit l’original ni ne promet la lisibilité humaine du binaire.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Examiner une archive](/files/archive-preview)
