---
{
  "articleId": "hc-mobile-share",
  "locale": "fr",
  "revision": 1,
  "title": "Partager un fichier dosya depuis votre téléphone",
  "summary": "Créez un lien dosya protégé sur iPhone ou Android, vérifiez ses paramètres actifs, puis transmettez l’URL à une autre application avec la feuille de partage du téléphone.",
  "category": "sharing",
  "articleSlug": "mobile-share",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans les sources locales le 14/10/2026 : apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/expiry.ts, apps/mobile/src/share/api.ts et apps/api/src/lib/share/create.ts. Production : aucun lien actif créé ni envoyé.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-unavailable-link"
  ],
  "keywords": [
    "partager depuis un téléphone",
    "lien de partage mobile",
    "envoyer un fichier sur mobile",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "1200fc541dd8f6361752ca40bd249fb6ea9a04a5560d9ccf671aa2e67d611c02"
}
---
L’application dosya pour iPhone et Android crée d’abord l’URL avec ses contrôles d’accès. Le bouton final **Partager** la transmet à la feuille de partage du téléphone. Messages, Mail ou l’application choisie reçoit un lien, pas une seconde copie du fichier.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-share-workflow-map-2026-10-14.webp" alt="Partage mobile : commande Partager du fichier dosya, choix des règles du lien, puis feuille de partage système de l’iPhone ou d’Android." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Créez l’URL avec ses règles d’accès dans dosya, puis choisissez la conversation ou l’application qui la transmettra. <a class="workflow-map-full" href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Prérequis et choix

Votre rôle doit autoriser **Créer des liens de partage**, et le fichier doit se trouver dans une partie de l’espace de travail accessible à ce rôle. Un administrateur peut désactiver les liens, imposer un mot de passe d’au moins huit caractères ou une durée maximale. Avec le forfait gratuit, vous pouvez avoir cinq liens actifs. Une durée demandée supérieure à sept jours est ramenée à sept jours.

L’onglet mobile **Obtenir un lien** propose **1 heure**, **24 heures**, **7 jours**, **30 jours**, **90 jours**, **Choisir la date** et **Jamais**. La durée par défaut de l’espace est présélectionnée. Sans ce réglage, l’application choisit sept jours. Le plafond de l’espace ou du forfait gratuit peut avancer l’expiration enregistrée par rapport à votre choix.

Les options incluent **Protéger par mot de passe**, **Lecture seule sans téléchargement**, **Supprimer les métadonnées des photos** et **Limite de téléchargements**. La limite doit être un entier d’au moins 1. La lecture seule masque la commande de téléchargement et fournit des aperçus d’image réduits. Le contenu visible à l’écran peut toujours être capturé.

## Étapes

1. Ouvrez le fichier ou dossier voulu dans l’application mobile dosya et touchez **Partager**.
2. Gardez **Obtenir un lien** sélectionné. Utilisez **Envoyer par e-mail** uniquement pour faire envoyer l’e-mail aux destinataires par dosya.
3. Sous **Expire**, choisissez une durée prédéfinie, **Choisir la date** ou **Jamais**. Vérifiez la valeur par défaut de l’espace avant de la modifier.
4. Activez la protection adaptée à cet envoi. Si **Protéger par mot de passe** est activé, saisissez au moins huit caractères. Pour **Limite de téléchargements**, saisissez un entier d’au moins 1.
5. Touchez **Créer un lien**. Attendez la confirmation **Lien actif**, qui résume l’expiration, le mot de passe, la lecture seule et le traitement des métadonnées.
6. Utilisez **Copier** pour coller l’adresse vous-même, faites scanner le code QR pour la transmettre en personne, ou touchez **Partager** pour ouvrir la feuille de partage iOS ou Android.
7. Choisissez-y l’application et le destinataire. Annuler cette feuille laisse le lien dosya actif, même si aucun message n’a été envoyé.
8. Touchez **Terminer** une fois l’URL acceptée par l’application destinataire.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Page des applications mobiles dosya proposant les téléchargements distincts pour iPhone et Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Le même processus de création de lien est disponible dans les applications iPhone et Android publiées. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Ouvrir la capture en grand</a>.</figcaption></figure>

## Si la création est refusée

- **Saisissez un mot de passe ou désactivez cette protection.** apparaît si la protection est activée sans valeur. Une valeur trop courte déclenche le message **Le mot de passe doit comporter au moins 8 caractères.**
- **La limite de téléchargement doit être un nombre entier d’au moins 1.** s’affiche pour zéro, les décimales et le texte non numérique.
- **Choisissez une date d’expiration pour le lien ou l’une des options proposées.** indique qu’aucune date n’a été enregistrée pour le choix du calendrier.
- **Share links are disabled for this workspace** exige qu’un administrateur modifie les règles de partage de l’espace de travail.
- **The free plan allows 5 active share links at a time. Revoke one, let one expire, or upgrade for unlimited links.** indique que la création du lien s’est arrêtée avant l’ouverture de la feuille de partage système.

## Résultat attendu

dosya affiche **Lien actif**, et l’application destinataire reçoit l’URL affichée près du code QR. Le destinataire a uniquement l’accès autorisé par l’expiration, le mot de passe, les paramètres de téléchargement et de métadonnées enregistrés pour ce lien.

## Guides associés

- [Créer un lien de partage](/sharing/create-link)
- [Ajouter un mot de passe](/sharing/password-link)
- [Dépanner les liens indisponibles](/sharing/unavailable-link)