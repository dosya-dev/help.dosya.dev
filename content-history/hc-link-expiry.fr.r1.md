---
{
  "articleId": "hc-link-expiry",
  "locale": "fr",
  "revision": 1,
  "title": "Définir l’expiration d’un lien et vérifier sa date effective",
  "summary": "Choisissez une durée ou une date, comprenez les plafonds de l’espace de travail et du forfait, puis vérifiez quand le lien cessera de fonctionner.",
  "category": "sharing",
  "articleSlug": "link-expiry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Boîte Partager anglaise actuelle, page publique de lien expiré, vues Partagé et statistiques, code source web/API et tests d’expiration ciblés vérifiés le 2026-10-12. Captures issues de données locales isolées de l’API actuelle et d’un fichier fictif. Vérification des durées, date personnalisée et Jamais, du minimum d’une minute, du plafond de dix ans, des valeurs par défaut et maximales de l’espace de travail, du plafond gratuit de sept jours, de la réponse 410 au destinataire et de la conservation du fichier original. Aucun lien de production n’a été laissé expirer pendant l’examen.",
  "related": [
    "hc-create-link",
    "hc-named-recipients",
    "hc-link-activity",
    "hc-revoke-link"
  ],
  "keywords": [
    "expiration lien de partage",
    "expiration personnalisée",
    "lien expiré",
    "expiration effective",
    "limite partage forfait gratuit",
    "plafond expiration espace de travail",
    "ne jamais expirer"
  ],
  "sourceRevision": 1,
  "sourceHash": "dafc7f986fb155c857e7bb725bc2a674d3172dc0f02ec7d25a88ff941f053712"
}
---
Choisissez **Expire dans** à la création, puis vérifiez le lien terminé dans **Partagé**. La valeur choisie est une demande : le maximum de l’espace de travail ou le plafond gratuit de sept jours peut la réduire. Fiez-vous à la date affichée après création.

L’expiration arrête les nouveaux accès par cette URL. Elle ne supprime pas le fichier original de son espace de travail et ne retire pas une copie déjà téléchargée.

## Avant de commencer

- Terminez l’importation du fichier et vérifiez votre droit de créer des liens de partage.
- Décidez à quel moment bloquer les nouveaux accès des destinataires. Prévoyez assez de temps selon leur fuseau horaire et leurs horaires de travail.
- Testez en tant que destinataire dans un nouveau navigateur. Voir un contenu déjà téléchargé ne prouve pas qu’une requête ultérieure fonctionnera.
- Examinez la règle de l’espace de travail avec un propriétaire si les liens expirent souvent trop tôt.

## Choisissez une expiration

1. Ouvrez **Fichiers**, trouvez l’élément et choisissez **Partager**.
2. Choisissez **Par lien** pour une URL ordinaire, ou restez sur **Par e-mail** pour les destinataires désignés. Les deux parcours utilisent **Expire dans**.
3. Choisissez **1 heure**, **24 heures**, **7 jours**, **30 jours**, **90 jours**, **Date personnalisée…** ou **Jamais**.
4. Pour **Date personnalisée…**, saisissez une date et une heure locales postérieures d’au moins une minute à l’instant présent. L’application convertit cette valeur locale en horodatage exact stocké pour le lien.
5. Examinez séparément les paramètres de mot de passe, lecture seule et limite de téléchargement, puis générez ou envoyez le lien.

<figure class="help-screenshot">
  <a href="/screenshots/share-custom-expiry-2026-10-12.webp"><img src="/screenshots/share-custom-expiry-2026-10-12.webp" alt="Boîte Partager du PDF fictif Launch review : Par lien, Date personnalisée sous Expire dans et champ de date et heure visible." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Choisissez Date personnalisée si aucune durée ne convient. La valeur utilise la date et l’heure locales du navigateur ; l’accès des destinataires dépend de l’instant stocké. <a href="/screenshots/share-custom-expiry-2026-10-12.webp">Agrandir la capture d’écran</a>.</figcaption>
</figure>

## Vérifiez l’expiration effective

1. Ouvrez **Partagé** après création.
2. Trouvez l’élément et lisez **Expiration** et **État**. Une échéance proche affiche **Expire bientôt**.
3. Choisissez le lien pour ouvrir ses détails. Le panneau **Paramètres du lien** indique le temps restant ou **Jamais**.
4. Si la date précède celle demandée, retenez la date affichée. Ne promettez pas la durée supérieure aux destinataires.
5. Copiez et testez l’URL finale seulement après cette vérification.

L’application valide les dates personnalisées jusqu’à dix ans après création. L’espace de travail peut imposer un maximum inférieur. Avec le forfait gratuit, tout nouveau lien est limité à sept jours, même avec **30 jours**, **90 jours** ou **Jamais**. La limite la plus stricte l’emporte.

## Limites et comportement à l’échéance

L’API compare l’horodatage stocké à l’heure actuelle. Une fois l’échéance passée, les requêtes vers l’URL reçoivent une réponse d’expiration et la page affiche **Link expired**. Un destinataire qui n’a pas déjà enregistré le fichier ne peut pas lancer une nouvelle consultation ou un téléchargement par ce lien.

<figure class="help-screenshot">
  <a href="/screenshots/share-link-expired-2026-10-12.webp"><img src="/screenshots/share-link-expired-2026-10-12.webp" alt="Page publique dosya indiquant Link expired et expliquant que le lien n’est plus disponible." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Une URL expirée ne fournit plus l’élément partagé. Le fichier original de l’espace de travail reste inchangé. <a href="/screenshots/share-link-expired-2026-10-12.webp">Agrandir la capture d’écran</a>.</figcaption>
</figure>

La valeur est un horodatage exact : deux personnes dans des fuseaux différents peuvent voir des heures différentes pour le même instant. Choisissez l’échéance en tenant compte du lieu du destinataire.

## Résultat attendu

Le lien reste utilisable jusqu’à son expiration stockée, sous réserve des autres paramètres d’accès. Ensuite, le destinataire voit **Link expired** et le propriétaire voit le lien expiré dans **Partagé**. Fichier, versions, commentaires et autres liens restent dans l’espace de travail.

## Dépannage

**L’expiration précède la date choisie.** Vérifiez le lien créé dans Partagé. Le maximum de l’espace de travail ou le plafond gratuit de sept jours peut raccourcir silencieusement une demande, même **Jamais**.

**Date personnalisée est refusée.** Choisissez une date locale valide située au moins une minute dans le futur. L’API actuelle refuse toute date au-delà de 3 650 jours après création.

**Le destinataire signale une expiration prématurée.** Comparez l’expiration stockée, son fuseau horaire et l’URL complète utilisée. Vérifiez qu’il n’a pas ouvert un ancien lien vers le même fichier.

**La page indique révoqué plutôt qu’expiré.** Une personne autorisée a fermé le lien manuellement. La révocation est un état final distinct, qui peut précéder l’expiration prévue.

**Le destinataire conserve une copie.** L’expiration contrôle les futurs accès à dosya. Elle ne supprime ni les octets téléchargés ni une capture d’écran faite quand le lien était actif.

## Questions fréquentes

### Pourquoi l’expiration précède-t-elle la date choisie ?

Le maximum de l’espace de travail ou les sept jours du forfait gratuit ont réduit la durée demandée. Vérifiez le résultat dans **Partagé**.

### Un lien expiré supprime-t-il le fichier original ?

Non. Seule cette URL devient inactive. Le fichier et les autres liens restent dans l’espace de travail jusqu’à leur modification ou suppression.

### Que signifie Jamais ?

Ce choix demande l’absence d’expiration prévue. Le maximum de l’espace de travail ou le forfait gratuit peut le remplacer par une date ; le propriétaire peut aussi révoquer le lien à tout moment.

## Guides associés

- [Créer un lien de partage](/sharing/create-link)
- [Partager par e-mail avec des destinataires désignés](/sharing/named-recipients)
- [Lire l’activité d’accès et de téléchargement](/sharing/link-activity)
- [Révoquer un lien de partage](/sharing/revoke-link)