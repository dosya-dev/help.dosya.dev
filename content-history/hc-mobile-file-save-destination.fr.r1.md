---
{
  "articleId": "hc-mobile-file-save-destination",
  "locale": "fr",
  "revision": 1,
  "title": "Enregistrer un fichier mobile dans le dossier choisi",
  "summary": "Enregistrez un fichier dosya à la bonne destination selon son type et la plateforme, avec le seuil Android de 64 Mio pour l’écriture directe et les cas d’annulation.",
  "category": "files",
  "articleSlug": "mobile-file-save-destination",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/saveToDevice.ts, apps/mobile/src/files/downloadModel.ts, apps/mobile/src/files/downloadControl.ts. Comportement en production non testé ; révision en attente de publication. Vérification ciblée du libellé inférieur le 2026-10-23 : apps/mobile/src/viewer/ViewerActions.tsx:61 utilise ringLabel de apps/mobile/src/files/downloadModel.ts:171 ; l’action au repos est Télécharger, distincte du recours à Enregistrer dans la vue vidéo. Comportement inchangé.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "destination d’enregistrement de fichier mobile",
    "gestion détaillée des fichiers mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "da0773e67259cb3f7d16630dadef373ef5dbb93d974830139ccb27592ddf144d"
}
---
L’action **Télécharger** de la visionneuse télécharge d’abord le fichier complet dans le cache de dosya, puis choisit une destination sur l’appareil selon son type, la plateforme et sa taille.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" alt="Processus mobile : téléchargement, écriture terminée dans la galerie ou un dossier Android, relais vers la feuille système pour les fichiers non multimédias iOS ou Android de plus de 64 Mio, puis vérification externe." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus mobile : lancez **Télécharger**, suivez le parcours de la plateforme, distinguez l’écriture terminée dans la galerie ou un dossier Android du relais vers la feuille système, puis vérifiez la copie externe. <a class="workflow-map-full" href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Photos et vidéos vont dans la photothèque sur les deux plateformes. Les autres fichiers Android de 64 Mio au plus utilisent le sélecteur de dossier. Au-delà, ou sur iOS hors médias, ils passent par la feuille de partage système.

## Étapes

1. Ouvrez le fichier et vérifiez son nom, sa taille, son type et son badge de verrouillage.
2. Touchez **Télécharger** dans les actions de la visionneuse. La commande reste désactivée en lecture seule.
3. Suivez la préparation, le téléchargement et l’enregistrement sur l’anneau. Touchez l’anneau actif pour revoir la progression sans doubler le transfert.
4. Pour une image ou vidéo, autorisez l’accès à la photothèque et cherchez dans Photos ou la galerie.
5. Pour un autre fichier, choisissez le dossier Android proposé, ou **Save to Files** ou une autre destination dans la feuille iOS/système.
6. Vérifiez les enregistrements terminés hors de dosya. Avec **Choisir où l’enregistrer**, terminez l’action dans la feuille système avant de vérifier la destination.

### Le seuil Android de 64 Mio

L’écriture via Storage Access Framework d’Android exige de garder une représentation base64 en mémoire JavaScript. Pour éviter un plantage par manque de mémoire, dosya n’écrit pas directement dans un dossier les fichiers de plus de 64 × 1024 × 1024 octets : la feuille de partage système en flux s’ouvre avec **Fichier trop volumineux pour l’enregistrement direct. Choisissez sa destination.**

Lors d’un enregistrement Android direct, annuler le sélecteur de dossier affiche **Aucun dossier choisi.** et efface la ligne de transfert. Pour un média, refuser l’autorisation affiche **dosya doit avoir l’autorisation d’ajouter des photos à votre galerie.**

### Commandes de transfert

Annuler pendant le téléchargement des octets arrête la tâche enregistrée. Toucher un état d’erreur relance le transfert. L’état terminé reste brièvement visible, puis l’action **Télécharger** réapparaît. Un fichier sans restriction déjà en cache peut éviter un second téléchargement réseau.

La copie exportée est indépendante de l’élément de l’espace de travail. La renommer, la modifier ou la supprimer sur l’appareil ne modifie pas dosya. Mettre le fichier cloud à la corbeille ne supprime pas la copie sur l’appareil.

## Résultat attendu

Le média choisi arrive dans la galerie, ou le fichier Android de 64 Mio au plus dans le dossier choisi. Pour les fichiers non multimédias iOS et ceux de plus de 64 Mio sur Android, dosya confirme seulement leur remise à la feuille système. Vérifiez la fin de l’enregistrement dans la destination externe. L’original cloud reste inchangé et accessible selon les droits de son espace de travail.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Télécharger un fichier sur mobile](/files/mobile-download-file)
