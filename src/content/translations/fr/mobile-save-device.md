---
{
  "articleId": "hc-mobile-save-device",
  "locale": "fr",
  "revision": 1,
  "title": "Enregistrer un fichier dosya sur l’appareil",
  "summary": "Enregistrez un fichier cloud dans Photos, Fichiers, Téléchargements, un dossier Android ou un autre fournisseur sans modifier l’original cloud ni sa version.",
  "category": "files",
  "articleSlug": "mobile-save-device",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revue locale de apps/mobile/src/files/saveToDevice.ts, apps/mobile/src/files/download.ts, apps/mobile/src/files/cachePolicy.ts, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/lock.ts, apps/api/src/lib/files/download-grant-core.ts. Comportement en production non testé lors de cette mise à jour documentaire.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "enregistrer sur appareil mobile",
    "actions sur fichiers mobiles",
    "aide dosya",
    "stockage cloud",
    "sauvegarde de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "083fd2a3dadc9603da0e7e6351be562478d3e48cc9530440cbd3c0cff499addf"
}
---
Enregistrer crée une copie en clair sur l’appareil. L’application mobile choisit la destination selon le type et la taille du fichier cloud dosya et le système utilisé ; il n’existe pas de dossier Téléchargements commun à toutes les plateformes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" alt="Choix par plateforme : enregistrer un fichier dans Galerie, un dossier Android ou le partage système iOS." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La destination varie pour les médias, les documents Android, les documents iOS et les fichiers Android dépassant 64 Mio. <a class="workflow-map-full" href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Confirmez le fichier et l’espace dans la visionneuse. L’enregistrement dépend du verrou, pas d’un rôle en cache : **Lecture seule** le désactive ; un verrouillage complet exige un jeton de déverrouillage actuel.
- Après une pression sur la commande, le serveur exige l’accès au fichier, l’adhésion et le respect du périmètre, puis le droit `download_files`. Un refus affiche **You don't have download permission**, même si la commande était disponible.
- Prévoyez du stockage pour le cache temporaire ou conservé et la copie exportée.
- La destination est hors protection dosya. D’autres applications, sauvegardes de l’appareil, synchronisations de galerie ou le fournisseur cloud choisi peuvent accéder à la copie selon ses paramètres.

## Étapes

1. Ouvrez le fichier et touchez **Télécharger** dans la rangée d’actions. Si l’action principale de la visionneuse est l’enregistrement, le bouton plein démarre le même processus.
2. Attendez le passage de **Préparation…** et **Téléchargement…** à **Enregistrement…**.
3. Terminez l’étape système affichée pendant **Enregistrement…** :
   - Pour une image ou une vidéo, autorisez la photothèque. dosya écrit dans Photos ou Galerie.
   - Pour un autre fichier Android de 64 Mio ou moins, choisissez un dossier système. dosya y crée le fichier avec son nom et son type MIME d’origine.
   - Pour un fichier non multimédia iOS, choisissez **Save to Files** ou une autre cible de partage.
   - Pour un fichier non multimédia Android de plus de 64 Mio, choisissez une destination en flux dans le partage système. L’écriture directe utilise du base64 en mémoire et est volontairement évitée au-delà de ce seuil.
4. Lisez **Enregistré dans la galerie**, **Enregistré sur le téléphone** ou l’invite de destination, puis ouvrez la copie externe dans l’application ou le dossier choisi.
5. Si le contenu est sensible, retirez la copie de cette destination dès qu’elle est inutile : supprimer plus tard l’élément cloud ne rappelle pas les copies exportées.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartes des clients dosya iPhone et Android représentant les deux parcours natifs de destination." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Utilisez la destination nommée par l’invite système sans attendre des commandes identiques sur iOS et Android. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

**Enregistré dans la galerie** signifie qu’une photo ou vidéo a rejoint la photothèque. **Enregistré sur le téléphone** confirme l’écriture dans un dossier Android. **Choisir où l’enregistrer** et **Fichier trop volumineux pour l’enregistrement direct. Choisissez sa destination.** exigent encore le choix d’une destination système. L’original cloud reste inchangé dans tous les cas.

## Dépannage

**Enregistrement indisponible.** Le fichier est en mode **Lecture seule** ou son **verrouillage complet** n’a pas été déverrouillé dans cette visionneuse. Le rôle ne décide pas de l’affichage du bouton. Si une pression renvoie **You don't have download permission**, faites accorder `download_files` par un propriétaire de l’espace ou un gestionnaire des rôles ; les autorisations de l’appareil ne changent pas cette décision serveur.

**Accès à la galerie refusé.** dosya affiche « dosya doit avoir l’autorisation d’ajouter des photos à votre galerie. ». Autorisez l’ajout à la photothèque dans les paramètres du téléphone, rouvrez le fichier et réessayez.

**Android indique « Aucun dossier choisi. »** Le sélecteur a été fermé ou l’accès refusé. Recommencez et choisissez un dossier accessible en écriture, par exemple dans Téléchargements, sur une carte SD ou chez un fournisseur compatible.

**Vous voyez « Le partage n’est pas disponible sur cet appareil. »** Le partage des fichiers non multimédias sur iOS ou des gros fichiers sur Android ne peut ouvrir de cible. Mettez à jour le système et le client ou enregistrez depuis un autre appareil compatible.

**Le fichier exporté ne se met plus à jour.** C’est une copie indépendante. Enregistrer une version dosya plus récente crée une autre copie ; le fichier externe existant n’est pas synchronisé.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Autorisations mobiles](/account/mobile-permissions)
