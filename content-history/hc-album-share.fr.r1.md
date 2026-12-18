---
{
  "articleId": "hc-album-share",
  "locale": "fr",
  "revision": 1,
  "title": "Partager un album avec votre équipe ou par lien",
  "summary": "Donnez aux membres de l’espace de travail un accès Lecteur, Contributeur ou Éditeur à un album, ou envoyez un lien public vers l’album avec mot de passe, expiration et commentaires.",
  "category": "files",
  "articleSlug": "album-share",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* et apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. La page publique de l’album vue par les visiteurs et le rythme des e-mails de commentaires n’ont pas été testés en production.",
  "related": [
    "hc-album-create",
    "hc-password-link",
    "hc-link-expiry",
    "hc-revoke-link"
  ],
  "keywords": [
    "partager un album",
    "lien vers un album",
    "partager des photos en famille",
    "droits sur un album",
    "contributeur",
    "commentaires d’album",
    "révoquer le lien d’un album"
  ],
  "sourceRevision": 1,
  "sourceHash": "0547652e9e064569fdc384a0ef71121d3b97e9312cf3c3eb76ec83382a9f4ac3"
}
---
Un album peut être partagé de deux façons. Les membres de votre espace de travail peuvent recevoir un rôle sur l’album et le retrouver sous **Partagés avec moi**. Les personnes extérieures à l’espace de travail peuvent l’ouvrir depuis un lien, si les liens sont activés pour l’espace de travail.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-share-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-share-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-share-help-workflow-2026-12-18.webp" alt="Quatre volets : ouvrir Partager sur un album, choisir les membres et leurs rôles, créer un lien et vérifier qui a accès." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Les membres voient l’album dans dosya. Un lien permet aux personnes extérieures à l’espace de travail de le consulter. <a class="workflow-map-full" href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-share-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Rôles des membres

- **Lecteur :** voit l’album et ses photos.
- **Contributeur :** peut en plus ajouter des photos et importer dans l’album.
- **Éditeur :** peut en plus le renommer, changer son type, retirer des photos, écrire des légendes et le partager.

Seul le propriétaire peut supprimer l’album. Les propriétaires et administrateurs de l’espace de travail ne voient pas l’album privé d’un autre membre : le partager est la seule façon de le leur montrer.

## Étapes

1. Ouvrez l’album et sélectionnez **Partager**. Vous devez en être le propriétaire ou un éditeur.
2. Activez **Tout le monde dans cet espace de travail** pour partager avec tous les membres, ou cochez les membres de votre choix.
3. Attribuez un rôle à chaque personne : **Lecteur**, **Contributeur** ou **Éditeur**.
4. Enregistrez, puis vérifiez la carte de l’album. Elle indique désormais « Partagé » avec le nombre de personnes.
5. Demandez à l’une de ces personnes d’ouvrir **Albums** et de sélectionner **Partagés avec moi**.
6. Vérifiez qu’elle voit l’album avec le rôle prévu, par exemple qu’un lecteur n’a pas de bouton **Ajouter des photos**.

Un album peut être partagé avec 100 entrées au plus. Si votre rôle ne permet pas de voir la liste des membres, la boîte de dialogue le signale, et vous pouvez toujours partager avec tout l’espace de travail.

## Partager par lien

Si l’espace de travail autorise les liens d’album, les propriétaires et éditeurs qui ont le droit de créer des liens de partage voient **Partager par lien…** dans le menu **⋯** de l’album. La boîte de dialogue **Partager cet album par lien** permet de choisir :

- **Autoriser les téléchargements** ou **Lecture seule**
- un **Mot de passe** et une durée **Expire**, de 1 heure à 90 jours, ou jamais
- une **Limite de téléchargement**
- **Retirer les métadonnées des photos**, activé par défaut, qui supprime des téléchargements les informations sur l’appareil photo et la position
- **Afficher les lieux**, qui nécessite de désactiver le retrait des métadonnées
- les **Commentaires** et les **Cœurs** des visiteurs, ainsi que **M’avertir des nouveaux commentaires**

Chaque lien propose **Copier le lien**, **Code QR** et **Révoquer le lien**. La révocation désactive le lien définitivement. Un album peut avoir 20 liens à la fois. **Activité du lien** liste les commentaires. **Bloquer le visiteur** masque les commentaires d’un visiteur pour tous les autres, sans l’en informer. Les e-mails de commentaires arrivent au plus une fois par heure et par album.

Si le dossier de l’album se trouve dans les éléments supprimés, ses liens sont suspendus jusqu’à la restauration du dossier.

## Résultat attendu

Les personnes choisies voient l’album avec les bonnes commandes, et le lien ne s’ouvre qu’avec le mot de passe et jusqu’à l’expiration que vous avez définie.

## Guides associés

- [Créer et gérer des albums](/files/album-create)
- [Révoquer un lien de partage](/sharing/revoke-link)
