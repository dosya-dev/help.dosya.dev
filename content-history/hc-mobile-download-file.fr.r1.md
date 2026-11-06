---
{
  "articleId": "hc-mobile-download-file",
  "locale": "fr",
  "revision": 1,
  "title": "Télécharger un fichier dosya sur mobile",
  "summary": "Téléchargez un fichier cloud, suivez ou annulez les gros transferts et comprenez droits, limites du cache, reprises et destinations d’enregistrement.",
  "category": "files",
  "articleSlug": "mobile-download-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revue locale de apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/ViewerActions.tsx, apps/mobile/src/viewer/ViewerSheet.tsx, apps/mobile/src/files/byteStore.ts, apps/mobile/src/files/saveToDevice.ts, apps/api/src/lib/files/download-grant-core.ts, packages/test-harness/tests/roles-enforcement.int.test.ts. Comportement en production non testé lors de cette mise à jour. Libellé d’erreur vérifié le 2026-10-23 : apps/mobile/src/files/byteStore.ts:265,357 formate common.error.downloadFailedStatus en Téléchargement impossible : 403 pour HTTP 403 ; aucune affirmation de transfert modifiée.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "télécharger un fichier sur mobile",
    "actions sur fichiers mobiles",
    "aide dosya",
    "stockage cloud",
    "sauvegarde de fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "0cfccd8c9870543e6bb67c9c02402f0890119f3b29a0db26b291954509d61b93"
}
---
Sur mobile, **Télécharger** récupère la version cloud actuelle dans le cache dosya, puis confie la copie au parcours d’enregistrement du téléphone, sans retirer ni déplacer le fichier cloud.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-download-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-download-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" alt="Visionneuse de fichier mobile dosya avec états de Téléchargement, de Préparation à Enregistré." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La visionneuse conserve un transfert par fichier et propose progression, annulation et reprise depuis la même action. <a class="workflow-map-full" href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-download-file-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Ouvrez le fichier depuis **Fichiers** et confirmez espace et version actuelle dans la visionneuse.
- La disponibilité de **Télécharger** dépend du verrou : **Lecture seule** le désactive et affiche « Le propriétaire a désactivé le téléchargement de ce fichier. Vous pouvez le consulter et partager un lien, mais pas en enregistrer une copie. ». Un **verrouillage complet** le bloque jusqu’à obtention d’un jeton de déverrouillage actuel par mot de passe.
- L’action ne précontrôle pas le rôle. Après pression, l’API d’autorisation de téléchargement exige accès au fichier, adhésion et respect du périmètre, puis `download_files`. Un refus de rôle conserve **You don't have download permission**.
- Prévoyez de la place pour fichier et copie de destination. Le cache des fichiers ordinaires est limité à 1 Gio et évince les moins récemment utilisés ; la copie exportée occupe du stockage séparément.

## Étapes

1. Dans la visionneuse, touchez **Télécharger**. Le libellé passe par **Préparation…**, **Téléchargement…**, **Enregistrement…** et **Enregistré**.
2. À partir de 25 Mio, lisez octets transférés, vitesse moyenne et temps restant estimé. Les plus petits fichiers gardent l’indicateur circulaire.
3. Touchez l’action active pour réafficher le panneau. **Annuler** arrête un transfert natif en cours.
4. À l’enregistrement, terminez l’étape système :
   - Images et vidéos demandent l’accès d’ajout à Photos ou Galerie pour s’y enregistrer.
   - Sur Android, les autres fichiers jusqu’à 64 Mio inclus ouvrent un sélecteur et sont écrits dans le dossier choisi.
   - Sur iOS, les fichiers non multimédias ouvrent le partage système : choisissez **Save to Files**.
   - Au-delà de 64 Mio, les fichiers Android non multimédias passent aussi par le partage système en flux, plutôt qu’une écriture directe en mémoire tampon.
5. Ouvrez le résultat depuis Photos, Galerie, Fichiers, Téléchargements, carte SD ou fournisseur choisi. Comparez nom et contenu à l’élément dosya.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartes des clients dosya iPhone et Android utilisés par le processus de téléchargement." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Android et iOS terminent le même téléchargement cloud avec des commandes natives de destination différentes. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le téléphone reçoit une copie en clair à l’emplacement externe choisi. Objet cloud, versions, partages et stockage de l’espace restent inchangés. Le cache peut garder une copie sans restriction de la version actuelle pour rouvrir plus vite, jusqu’à éviction, vidage du cache ou déconnexion.

## Dépannage

**Télécharger est grisé.** Le fichier est en mode **Lecture seule**, ou son **verrouillage complet** n’a pas de jeton de déverrouillage actuel. L’absence de `download_files` ne grise pas cette commande ; une pression sur la commande renvoie **You don't have download permission**. Faites modifier ce droit par un propriétaire de l’espace ou gestionnaire des rôles.

**La progression indique « Arrêt à … · toucher pour reprendre. »** Touchez **Réessayer**. L’interface conserve le nombre d’octets reçus ; la poursuite dépend de la tâche native avec reprise et de l’URL serveur. Vérifiez le fichier final sans considérer une copie partielle comme complète.

**Refus API avant transfert d’octets.** La demande d’URL conserve le texte serveur, comme **You don't have download permission**, **This file is locked. Enter the lock password to access it.** ou **Invalid or expired unlock token. Please re-enter the password.** Corrigez le rôle ou verrou indiqué avant reprise.

**Vous voyez « Téléchargement impossible : 403 »** Le transfert natif a reçu HTTP 403 après obtention d’une URL, par exemple parce que l’URL présignée était invalide ou expirée. Ce n’est pas un refus de rôle ni de jeton manquant. Actualisez le fichier pour obtenir une nouvelle URL, puis relancez le téléchargement.

**Aucune destination n’apparaît.** Sur Android, ne choisir aucun dossier produit « Aucun dossier choisi. ». Pour photo ou vidéo, un accès refusé à la photothèque produit « dosya doit avoir l’autorisation d’ajouter des photos à votre galerie. ». Accordez l’autorisation dans les paramètres système ou utilisez une autre voie compatible.

**Enregistré s’affiche, mais le fichier reste introuvable.** La galerie indique **Enregistré dans la galerie**, l’écriture dans un dossier Android **Enregistré sur le téléphone**, le partage système **Choisir où l’enregistrer**. Dans ce dernier cas, l’enregistrement n’est terminé qu’après choix d’une destination dans le panneau système.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Autorisations mobiles](/account/mobile-permissions)
