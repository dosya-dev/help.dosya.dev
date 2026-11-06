---
{
  "articleId": "hc-image-editor",
  "locale": "fr",
  "revision": 1,
  "title": "Modifier une image dans l’application web",
  "summary": "Ouvrez l’éditeur d’images depuis un aperçu dosya, recadrez ou annotez l’image, enregistrez une nouvelle version et résolvez les problèmes de chargement ou d’enregistrement.",
  "category": "files",
  "articleSlug": "edit-image",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code vérifié le 2026-10-15 dans apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, le parcours des sessions d’importation et src/pages/image-editor.astro. L’éditeur n’a pas été utilisé sur des fichiers de production.",
  "related": [
    "hc-media-preview",
    "hc-version-history",
    "hc-preview-image-load-failure",
    "hc-web-command-search"
  ],
  "keywords": [
    "éditeur d’images en ligne",
    "modifier une image dans le stockage cloud",
    "recadrer une image en ligne",
    "annoter une image",
    "historique des versions d’image",
    "éditeur de photos web"
  ],
  "sourceRevision": 1,
  "sourceHash": "ab35c273347481f8556fda491eea5892b60adcd3a112fcfc5f27abdbf9fd87fb"
}
---
dosya peut modifier une image compatible depuis son aperçu web sans téléchargement puis importation. L’éditeur propose le recadrage, la rotation, le redimensionnement, les annotations, le dessin, les filtres, les réglages, les autocollants et les cadres. Un enregistrement réussi importe le résultat comme **nouvelle version du même fichier**.

L’aperçu web propose **Modifier** pour les fichiers aux extensions PNG, JPG/JPEG, GIF, WebP, AVIF, BMP, SVG, ICO, HEIC et HEIF. Le décodage dépend toujours du navigateur et des octets du fichier. TIFF et DNG ne s’ouvrent pas dans ce parcours d’édition.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-light-href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/image-editor-workflow-map-2026-10-15.webp" alt="Schéma d’édition d’image web : ouvrir l’aperçu du fichier, modifier puis vérifier la nouvelle version dans l’inspecteur." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez le nom du fichier, apportez une modification visuelle limitée et vérifiez la nouvelle version avant de partager le résultat ou de supprimer une version précédente. <a class="workflow-map-full" href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-light-href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : modifiez et enregistrez une image

1. Dans **Fichiers**, choisissez l’espace de travail et le dossier voulus, puis l’image pour ouvrir son aperçu.
2. Vérifiez le nom complet et la version actuelle dans la visionneuse avant de choisir **Modifier** en haut.
3. Attendez le chargement de l’image dans l’éditeur superposé, puis utilisez la commande voulue : recadrage, rotation, annotation, filtre, réglage, autocollant ou cadre.
4. Examinez l’image entière avec un zoom adapté et annulez toute modification accidentelle avant traitement.
5. Lancez une fois l’enregistrement ou le traitement, puis attendez **Enregistré — Nouvelle version de l’image enregistrée.**
6. Dans l’inspecteur, ouvrez **Versions**, choisissez l’entrée la plus récente et comparez-la à la version précédente avant de diffuser le fichier modifié.

## Enregistrement et conservation

L’enregistrement crée une session d’importation pour l’identifiant de fichier existant et envoie les octets de l’image rendue comme autre version. Le nom reste rattaché au même fichier. Les liens et l’emplacement dans l’espace de travail visent donc toujours ce fichier, tandis que son dernier aperçu change.

L’enregistrement n’efface pas immédiatement les anciens octets. Utilisez **Versions** pour examiner ou restaurer une entrée précédente. La conservation suit la politique du compte : les dix versions les plus récentes sont gardées par défaut ; Gratuit garde l’historique sept jours, tandis que les forfaits payants actuels n’ont pas de limite de durée. Les limites de stockage et d’importation s’appliquent aux nouveaux octets rendus.

Fermer l’éditeur avec son X avant traitement abandonne son état non enregistré. Si une retouche compte, enregistrez-la avant de fermer ou notez les paramètres pour pouvoir la reproduire.

## Résolvez les problèmes indiqués par les messages exacts

**Éditeur indisponible — Éditeur d’images indisponible.** Actualisez une fois et rouvrez le fichier. Si le détail cite un échec de chargement ou un statut HTTP, gardez-le pour l’assistance. Vérifiez que l’extension est compatible et que le compte actuel peut lire l’original.

**Échec de l’import — Impossible de lancer l’importation.** L’enregistrement du rendu n’a pas commencé. Vérifiez le droit d’importation, le stockage disponible, les règles de l’espace et tout verrou du fichier avant de réessayer.

**Enregistrement impossible — Impossible d’enregistrer.** Gardez si possible l’éditeur ouvert. Vérifiez la connexion et le stockage libre, puis réessayez après avoir confirmé l’absence de nouvelle version. Répéter un enregistrement terminé peut en créer une autre.

**Le nouvel aperçu semble inchangé.** Ouvrez **Versions** et comparez le numéro de version. Actualisez l’aperçu si la nouvelle entrée existe mais que les pixels en cache restent visibles.

## Résultat attendu

Les pixels modifiés apparaissent dans le dernier aperçu, Versions contient une entrée au numéro plus récent et l’ancienne image reste disponible pour comparaison ou restauration tant que la conservation le permet.

## Questions fréquentes

### L’édition crée-t-elle un fichier séparé ?

Non. L’image traitée devient une nouvelle version du fichier existant. Suivez d’abord un processus de copie si vous voulez deux fichiers nommés indépendamment.

### Puis-je restaurer l’image d’origine ?

Oui, tant que cette version est conservée selon la durée de conservation du compte. Examinez cette révision dans Versions avant de la restaurer.

## Guides associés

- [Commandes des aperçus d’image, audio et vidéo](/files/media-preview-controls)
- [Utiliser l’historique et restaurer une ancienne version](/files/version-history)
- [Dépanner un aperçu d’image qui ne se charge pas](/files/preview-image-load-failure)
- [Ouvrir la recherche globale avec Command-K ou Ctrl-K](/files/search-with-command-k)


