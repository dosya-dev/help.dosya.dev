---
{
  "articleId": "hc-mobile-file-details",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner les détails et actions d’un fichier mobile",
  "summary": "Ouvrez la fiche mobile, distinguez les métadonnées de l’aperçu des détails développés et comprenez les lignes affichées seulement si les données existent.",
  "category": "files",
  "articleSlug": "mobile-file-details",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/ViewerSheet.tsx, apps/mobile/src/viewer/ViewerDetails.tsx, apps/mobile/src/viewer/ViewerMoreSheet.tsx, apps/mobile/src/viewer/viewerModel.ts. Comportement en production non testé ; révision en attente de publication. Libellé du pied vérifié le 2026-10-23 : apps/mobile/src/viewer/ViewerActions.tsx:61 utilise ringLabel issu de apps/mobile/src/files/downloadModel.ts:171 ; l’action inactive est Télécharger, distincte du recours Enregistrer de l’étape vidéo. Comportement inchangé.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "détails de fichier mobile",
    "outils de fichiers mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "29d24947a90640bc8117d114d828f327288b0854d6c63f5c0b3718acae4bb40a"
}
---
La visionneuse sépare une courte ligne de métadonnées du relevé développé **Détails**. Les champs inconnus sont omis plutôt qu’affichés comme **Inconnu** : deux fichiers peuvent avoir des lignes différentes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" alt="Processus des détails mobiles : panneau de visionneuse, ligne de métadonnées, Détails du fichier, lignes développées et fichiers voisins du dossier, si disponibles." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus des détails mobiles : ouvrez le fichier, lisez résumé et badge de verrou, développez **Détails du fichier**, inspectez les lignes et vérifiez le nom avant action. <a class="workflow-map-full" href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le résumé commence par taille et type lisible, tel **Image JPEG**, **PDF**, **Markdown** ou **Document Word**, puis ajoute les données mesurées propres au type et la date d’ajout.

## Étapes

1. Ouvrez le fichier depuis **Fichiers** et confirmez son nom en bas.
2. Lisez le badge : **Verrouillé** exige un mot de passe ; **Lecture seule** permet de voir sans enregistrer.
3. Lisez taille, type et date d’ajout. Une image peut ajouter ses dimensions, un média sa durée, un document ses pages ou lignes, des contacts leur nombre et un livre la progression de lecture.
4. Tirez le panneau inférieur vers le haut, ou choisissez **Plus** → **Détails du fichier** quand il est replié.
5. Inspectez les lignes présentes : **Type**, **Taille**, **Ajouté** et, éventuellement, **Modifié**, **Ajouté par**, **Stocké dans**, **Version**, **Liens**, **Extension**.
6. Revérifiez nom et aperçu avant Télécharger, Lien, Versions, Plus ou une action destructive.

### Règles des détails

**Modifié** apparaît seulement si sa valeur diffère de celle de **Ajouté**. **Stocké dans** nomme la ville de stockage, pas un chemin de dossier. **Version** apparaît au-delà de la version 1, et **Liens** dès qu’au moins un lien de partage actif existe.

Depuis une liste de dossier, développer Détails peut aussi montrer les miniatures **Dans ce dossier**. En choisir une change le fichier affiché sans ajouter de route à l’historique arrière. Un lien profond ou résultat de recherche peut ne pas avoir ce voisinage.

### Actions de Plus

Le menu peut proposer **Renommer**, **Déplacer vers un dossier**, **Créer une copie**, **Partager via…**, **Restaurer sur le téléphone** pour VCF, **Détails du fichier**, **Modifier le document** pour Office, **Commentaires** et **Mettre à la corbeille**. Cela dépend du type de fichier, du verrou, de l’état développé et des droits. Lors de la mise à la corbeille de l’image fixe d’une Live Photo, l’application demande si sa vidéo associée doit aussi être supprimée.

## Résultat attendu

La fiche développée identifie le fichier avec toutes les métadonnées fournies par l’API, les valeurs absentes restant cachées. Toute action porte sur le fichier dont le nom est affiché dans la visionneuse et le panneau Plus.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Examiner les doublons](/files/review-duplicates)
