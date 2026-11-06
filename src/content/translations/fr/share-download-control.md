---
{
  "articleId": "hc-share-download-control",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir l’accès au téléchargement d’un lien de partage",
  "summary": "Choisissez le téléchargement normal, la lecture seule ou un nombre limité de téléchargements à la création d’un lien dosya, puis testez le résultat côté destinataire.",
  "category": "sharing",
  "articleSlug": "share-download-control",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Boîte Partager web actuelle, commandes de lecture seule et limite de téléchargement, liste Partagé, volet des statistiques, contrôles destinataires et API de création de liens vérifiés dans les sources locales et tests associés le 2026-10-14. Les liens web existants ne se modifient pas sur place : changer leur politique impose révocation et remplacement. La capture utilise un fichier d’exemple isolé. Correction ciblée vérifiée le 2026-10-23 dans apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts et src/components/share/ShareShell.astro. Champs de création des lots et fonctionnement ZIP corrigés. Consignes de téléchargement précisées pour ne promettre ni contrôles ignorés sur les lots ni dérivés pour toutes les images. La date de revue complète et les captures gardent leur portée initiale. Aucune action de partage en production.",
  "related": [
    "hc-create-link",
    "hc-share-disable-downloads",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "contrôle du téléchargement des fichiers partagés",
    "lien de partage en lecture seule",
    "limiter les téléchargements de fichiers",
    "partager des fichiers sans téléchargement",
    "partage sécurisé de fichiers cloud"
  ],
  "sourceRevision": 3,
  "sourceHash": "e33aa68d870f36455ba4ccd67b1e16b88b925364e9b3fb610c52a4a04288ece4"
}
---
dosya permet de choisir comment le destinataire reçoit un fichier ou dossier partagé. Définissez les règles de téléchargement avant de générer le lien, puis testez la page finale. L’application web actuelle ne modifie pas ces règles sur un lien actif : il faut une nouvelle URL.

## Avant de commencer

- Vérifiez l’espace de travail actif et le fichier ou dossier exact à partager. Les contrôles de ce processus de création ne s’appliquent pas aux lots : leur route ignore lecture seule et nombre de téléchargements. Utilisez un lien de fichier ou dossier, ou modifiez le lot créé sur mobile et vérifiez les contrôles enregistrés avant l’envoi.
- Décidez si le destinataire a besoin de l’original, d’un aperçu ou d’un nombre limité de téléchargements.
- Testez de nouvelles règles d’envoi avec du contenu non confidentiel.
- Excluez mots de passe et URL de partage non publiées des captures et messages à l’assistance.

## Choisissez le bon contrôle

| Paramètre | Effet pour le destinataire | Quand l’utiliser |
| --- | --- | --- |
| Lien normal | Le destinataire utilise les commandes de téléchargement disponibles. | Il a besoin d’une copie locale de l’original. |
| **Lecture seule** | Il ouvre le contenu pris en charge sans bouton de téléchargement. Selon le format, les décodeurs produisent des aperçus réduits ou les octets d’origine s’affichent directement. | La consultation suffit et vous ne voulez pas que dosya propose l’original au téléchargement. |
| **Limite de téléchargement (facultative)** | Les téléchargements cessent une fois le nombre entier fixé pour le lien atteint. | La diffusion doit cesser après un nombre de sessions logiques de transfert d’octets ; les aperçus admissibles peuvent aussi en consommer une. |

Vous pouvez combiner une limite de téléchargement avec les autres paramètres de création. Ne choisissez pas **Lecture seule** si le destinataire doit télécharger l’original.

## Définissez les téléchargements d’un nouveau lien

1. Dans **Fichiers**, vérifiez l’espace de travail actif et sélectionnez le fichier ou dossier exact.
2. Choisissez **Partager**, puis **Par lien** ou **Par e-mail**.
3. Définissez l’expiration et les destinataires désignés nécessaires.
4. Ouvrez **Options avancées**.
5. Pour limiter l’accès à l’aperçu, cochez **Lecture seule**. L’explication doit indiquer l’absence de bouton de téléchargement et la possibilité de capturer le contenu visible.
6. Pour autoriser un nombre fixe de téléchargements, laissez **Lecture seule** décoché et saisissez un entier d’au moins 1 dans **Limite de téléchargement (facultative)**. Un champ vide ne fixe aucune limite de nombre.
7. Vérifiez les paramètres de mot de passe, métadonnées, titre et message, puis générez ou envoyez le lien.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp"><img src="/screenshots/share-password-2026-10-10.webp" alt="Boîte Partager de dosya, Options avancées ouvertes, avec Mot de passe et la case Lecture seule avant création du lien." width="454" height="748" loading="lazy" decoding="async" /></a>
  <figcaption>Développez <strong>Options avancées</strong> avant de générer le lien. Cochez <strong>Lecture seule</strong> pour que dosya retire la commande de téléchargement du destinataire. <a href="/screenshots/share-password-2026-10-10.webp">Agrandir la capture</a>.</figcaption>
</figure>

## Testez l’accès du destinataire

1. Ouvrez le lien final dans une fenêtre privée sans connexion au compte propriétaire.
2. Effectuez les vérifications de mot de passe ou de destinataire désigné.
3. Pour **Lecture seule**, vérifiez que l’élément s’ouvre sans bouton de téléchargement.
4. Pour un lien limité, ne testez avec un contenu anodin que si vous pouvez consommer un téléchargement. Vérifiez sa fin, puis les statistiques du lien.
5. Ouvrez à nouveau **Partagé**, puis le lien exact et le volet **Paramètres du lien** à droite. Il doit afficher **Téléchargements : Lecture seule** ou **Téléchargements : Autorisé**, selon le cas.

## Résultat attendu

Le lien final s’ouvre pour le destinataire prévu et applique les règles choisies à la création. En lecture seule, il n’affiche pas de commande de téléchargement. Sinon, il fournit le fichier jusqu’à la limite éventuellement définie. Le détail du lien indique le statut de téléchargement correspondant.

## Modifiez un lien existant

L’application web enregistre les règles de téléchargement à la création. Pour modifier un lien actif :

1. Ouvrez **Partagé → Par moi** et repérez le lien par sa ressource, sa date de création et son URL.
2. Notez les autres contrôles à conserver : destinataires, mot de passe, expiration, retrait des métadonnées, limite de téléchargement et titre.
3. Révoquez l’ancien lien.
4. Créez-en un autre depuis l’élément d’origine, avec les nouvelles règles et les contrôles requis.
5. Testez les deux URL. L’ancienne doit être indisponible ou révoquée, la nouvelle doit offrir l’accès prévu au destinataire.
6. Envoyez la nouvelle URL aux destinataires et précisez que l’ancienne a été retirée.

## Limites et précisions

- **Lecture seule** supprime les voies de téléchargement prises en charge par dosya. Les captures, photos, vidéos d’écran et copies manuelles du contenu visible restent possibles.
- La limite compte les sessions logiques de transfert d’octets, y compris les aperçus admissibles. Elle ne prouve pas l’enregistrement local d’un fichier complet. Votre test en tant que destinataire peut entamer ce quota.
- Les aperçus et formats pris en charge varient. Si dosya ne peut afficher le format, un lien en lecture seule peut être moins utile que prévu.
- Révoquer et remplacer crée une nouvelle URL. Raccourcis et messages contenant l’ancienne ne sont pas actualisés automatiquement.
- Politique de l’espace de travail, verrous, expiration, restrictions destinataires et limites du forfait peuvent ajouter des contrôles.

## Dépannage

**Lecture seule manque.** Vérifiez que vous créez un lien dans l’application web actuelle, puis développez **Options avancées**. Si la commande reste absente, vérifiez votre rôle et la politique de partage de l’espace de travail.

**Le destinataire voit encore Download.** Vérifiez qu’il a ouvert la nouvelle URL, pas un ancien lien. Ouvrez le lien depuis **Partagé** et vérifiez son statut **Téléchargements**.

**Le téléchargement s’arrête trop tôt.** Vérifiez la limite et les statistiques du lien. Les tests du propriétaire ou l’activité répétée des destinataires peuvent avoir épuisé le nombre disponible.

**Aucun aperçu du fichier.** Créez un lien de test vers un fichier anodin du même format. Si l’aperçu est impossible, choisissez un mode d’envoi adapté au destinataire sans promettre une consultation en lecture seule.

## Guides associés

- [Créer un lien de partage](/sharing/create-link)
- [Désactiver les téléchargements d’un lien existant](/sharing/share-disable-downloads)
- [Tester un lien de partage en fenêtre privée](/sharing/share-preflight-private-window)