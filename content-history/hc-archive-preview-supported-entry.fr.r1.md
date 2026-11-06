---
{
  "articleId": "hc-archive-preview-supported-entry",
  "locale": "fr",
  "revision": 1,
  "title": "Prévisualiser une entrée d’archive prise en charge",
  "summary": "Vérifiez le chemin, la compression, la taille et les limites du moteur de rendu avant de prévisualiser une entrée admissible, sans modifier l’archive cloud d’origine.",
  "category": "files",
  "articleSlug": "archive-preview-supported-entry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/pages/api/files/[id]/archive/entry.ts et apps/api/src/lib/container/refusals.ts. Le comportement d’aperçu en production n’a pas été testé à nouveau.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "archive aperçu entrée compatible",
    "Examen et extraction des archives",
    "Aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "2bf3ca65facb40a37c757b6aad703d9b609017c57d4fd0161af6fac37a55a994"
}
---
dosya prévisualise directement une entrée ZIP ou d’image disque compatible. L’aperçu lit cette entrée sans extraire l’archive dans le stockage cloud.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" alt="Processus d’aperçu d’entrée : choisir un fichier Store ou Deflate admissible, vérifier le chemin et la taille, ouvrir le moteur de rendu adapté et garder le conteneur source intact." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus d’aperçu d’entrée : choisissez un fichier Store ou Deflate admissible, vérifiez le chemin et la taille, ouvrez le moteur de rendu adapté et gardez le conteneur source intact. <a class="workflow-map-full" href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Avant de commencer

- Choisissez un fichier non chiffré. Les entrées ZIP doivent utiliser Store (0) ou Deflate (8). Les autres méthodes restent visibles mais indisponibles.
- La requête d’entrée hérite des droits de consultation de l’archive, en tenant compte des verrous des ancêtres et des chemins masqués.
- Les panneaux prennent en charge les images, les PDF, la vidéo, l’audio et le texte reconnu. Pour les médias, le décodage du navigateur conditionne aussi l’aperçu.

## Étapes

1. Ouvrez l’archive dans **Fichiers**, puis dépliez **Contenu de l’archive** jusqu’au bon dossier.
2. Choisissez le fichier terminal dont le chemin et la taille décompressée correspondent à l’élément voulu.
3. Vérifiez l’absence de verrou ou d’indicateur de compression incompatible sur la ligne. Sinon, téléchargez tout le conteneur et utilisez un outil local de confiance.
4. Attendez le panneau droit. Les images, PDF et fichiers audio ou vidéo s’ouvrent dans leur visionneuse. Un nom de fichier reconnu comme texte ouvre le panneau texte.
5. Comparez l’aperçu à la ligne choisie avant toute action **Télécharger** ou **Importer dans dosya**.


### Limites d’aperçu et dépannage

Le texte n’est récupéré pour l’affichage intégré que jusqu’à 2 Mio. Même sous cette limite, le moteur de rendu affiche au plus 200 000 caractères et indique **Affichage des 200 000 premiers caractères. Téléchargez le fichier pour voir la suite.** La détection utilise le nom ou l’extension : l’aperçu d’archive ne fournit aucun type MIME.

Une entrée admissible plus grande affiche **Trop volumineux pour l’aperçu intégré (size).** avec **Télécharger ce fichier**. Un type de contenu incompatible a aussi cette carte de téléchargement. **Impossible d’ouvrir cette entrée.** indique un échec de récupération de l’entrée choisie. Rouvrez le conteneur pour actualiser l’index et vérifiez que vous n’avez pas changé de version de fichier.

La protection par mot de passe produit un refus 409. Une compression incompatible produit une réponse 415 nommant la méthode. Un conteneur malformé ou modifié peut produire 422 même si son fichier existe encore.

## Résultat attendu

Le panneau affiche l’entrée choisie par index numérique, avec son nom nettoyé et sa taille. L’archive reste intacte octet pour octet. Aucun fichier dosya distinct n’existe tant que vous ne choisissez pas ensuite **Importer dans dosya**.

## Guides associés

- [Examiner une archive avant d’extraire des fichiers](/files/archive-preview)
- [Importer une entrée d’archive](/files/archive-save-entry)
