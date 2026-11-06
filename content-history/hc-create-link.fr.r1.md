---
{
  "articleId": "hc-create-link",
  "locale": "fr",
  "revision": 1,
  "title": "Créer un lien de partage de fichier sécurisé",
  "summary": "Créez et testez un lien de fichier cloud : destinataires, mot de passe, expiration et téléchargements, selon les règles de l’espace de travail.",
  "category": "sharing",
  "articleSlug": "create-link",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/web/src/components/share-modal.tsx, apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/files/[id]/share.ts, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/expiry.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/downloads.ts, apps/api/src/lib/share/download-session.ts, apps/api/src/lib/share/egress.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/lib/share/view-only-image.ts, apps/api/src/lib/share/view-only-image.unit.test.ts, routes publiques et tests ciblés. Vérification des libellés, droits de rôle et d’espace de travail, destinataires publics ou restreints, limites de mot de passe/expiration/téléchargement, comptage des sessions d’octets d’aperçu, images en lecture seule selon le format, plafonds gratuits, verrouillage configuré distinct du déverrouillage personnel, notifications, résultats distincts par lien et par e-mail, révocation immédiate et champs titre/message Par lien stockés pour la page partagée. Correction vérifiée le 2026-10-23 dans apps/web/src/components/share-modal.tsx:348-350,409-410 ; apps/api/src/pages/api/files/[id]/share.ts ; apps/api/src/lib/share/create.ts:91-93,214-216,373,435 ; et apps/api/src/lib/share/create.unit.test.ts:505-507. La requête Par lien actuelle conserve titre et message sans espaces aux extrémités. Les captures de création et de résultat ont été examinées et restent exactes.",
  "related": [
    "hc-password-link",
    "hc-named-recipients",
    "hc-share-disable-downloads",
    "hc-link-expiry",
    "hc-revoke-link",
    "hc-folder-link"
  ],
  "keywords": [
    "créer lien de partage de fichier sécurisé",
    "URL partage fichier cloud",
    "lien fichier protégé par mot de passe",
    "partager fichier avec expiration",
    "partage privé par destinataire",
    "lien fichier en lecture seule"
  ],
  "sourceRevision": 7,
  "sourceHash": "482bc24b474aea4d1041876d83b83fd27de5b164ba971cf7a4921bc05bd350ef"
}
---
Dans **Fichiers**, choisissez **Partager** sur un fichier terminé, puis **Par lien** pour une URL publique ou **Par e-mail** pour des destinataires désignés. Réglez les accès et testez le résultat en privé avant l’envoi.

## Avant de commencer

- Vérifiez l’espace de travail actif, le nom et la fin de l’importation. L’URL pointe vers l’élément sélectionné ; elle n’importe pas de remplacement.
- Votre rôle doit inclure le droit **Créer des liens de partage**. Un membre limité à un dossier ne partage que les cibles de sa sous-arborescence.
- Une cible masquée paraît indisponible au membre qui ne peut pas la voir. Si elle ou un parent est en **verrouillage complet**, aucun lien public ne peut être créé, même avec une autorisation personnelle de déverrouillage dans votre session.
- Décidez si l’URL peut être transférée. **Par lien** est public pour quiconque le détient, sous réserve du mot de passe, de l’expiration et des autres contrôles. **Par e-mail** peut restreindre l’accès aux adresses vérifiées.
- Ne publiez pas d’URL sensible ni de mot de passe dans les demandes d’assistance ou captures d’écran publiques.

## Étapes

### Choisissez qui peut ouvrir le partage

1. Ouvrez **Fichiers**, trouvez le fichier terminé et choisissez **Partager** depuis le menu de sa ligne/carte ou par clic droit.
2. Vérifiez le nom sous le titre **Partager**.
3. Choisissez le parcours adapté :
   - **Par lien** affiche **Toute personne disposant du lien peut accéder à ce fichier.** Il crée une URL accessible à quiconque la détient, sans invitation.
   - **Par e-mail** accepte jusqu’à 50 adresses valides distinctes. Laissez **Seules ces personnes peuvent l’ouvrir.** coché pour un lien privé. Chaque visiteur doit saisir une adresse invitée et le code à usage unique qu’elle reçoit.
4. Pour l’accès restreint par e-mail, le code reste valide 15 minutes et permet cinq erreurs. Une vérification réussie autorise l’accès du destinataire pendant 30 minutes au maximum. Transférer seulement l’URL n’ajoute pas d’adresse.

<figure class="help-screenshot">
  <a href="/screenshots/share-by-link-2026-10-10.webp">
    <img src="/screenshots/share-by-link-2026-10-10.webp" alt="Boîte Partager de project-notes.txt : Par lien, Expire dans sur 7 jours et bouton Générer le lien prêt." width="454" height="394" loading="lazy" decoding="async" />
  </a>
  <figcaption>Utilisez <strong>Par lien</strong> pour une URL publique accessible à son détenteur, vérifiez <strong>Expire dans</strong> et confirmez la cible affichée avant de générer le lien. <a href="/screenshots/share-by-link-2026-10-10.webp">Agrandir la capture d’écran</a>.</figcaption>
</figure>

### Réglez l’expiration et les téléchargements

1. Vérifiez **Expire dans**. Le web propose **1 heure**, **24 heures**, **7 jours**, **30 jours**, **90 jours**, **Date personnalisée…** et **Jamais**.
2. Une date personnalisée doit se situer entre une minute et 3 650 jours dans le futur. L’espace de travail peut raccourcir silencieusement une durée supérieure et fournir la valeur initiale : vérifiez donc l’expiration stockée après création.
3. Ouvrez **Options avancées** et n’activez que les contrôles utiles :
   - **Mot de passe (facultatif)** exige au moins huit caractères après retrait des espaces aux extrémités. Il est indépendant de la vérification de l’adresse e-mail.
   - **Lecture seule.** bloque le téléchargement habituel en pièce jointe et fournit les aperçus intégrés admissibles. JPEG, PNG et HEIC sont réencodés en WebP, avec le plus grand côté limité à 1 600 px. WebP, AVIF, GIF, SVG, BMP et ICO n’ont pas ce décodeur serveur et peuvent être affichés avec leurs octets originaux : la lecture seule ne garantit pas leur retrait dans chaque aperçu. Tout contenu visible reste capturable.
   - **Retirer les métadonnées des photos.** retire lieu, appareil photo et date/heure de prise de vue des photos livrées, sans modifier l’original de l’espace de travail.
   - **Limite de téléchargement (facultative)** accepte un entier de 1 à 10 000. La première session d’octets d’aperçu ou de téléchargement admissible consomme une place, même en lecture seule. Les requêtes Range suivantes du même fichier pendant sa session signée d’une heure réutilisent cette place ; un autre navigateur ou une session ultérieure peut en consommer une autre.
4. La boîte affiche aussi **Titre (facultatif)**. La requête **Par lien** conserve **Titre (facultatif)** et le message sans espaces aux extrémités et les affiche au destinataire. Donnez un titre clair si le nom de fichier n’identifie pas assez la livraison ; vérifiez les valeurs enregistrées dans **Partagé**.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp">
    <img src="/screenshots/share-password-2026-10-10.webp" alt="Options avancées du lien de fichier sécurisé : mot de passe, Lecture seule, retrait des métadonnées et limite de téléchargement." width="454" height="748" loading="lazy" decoding="async" />
  </a>
  <figcaption>Ouvrez <strong>Options avancées</strong> pour combiner mot de passe, aperçu en lecture seule, retrait des métadonnées photo et plafond chiffré de téléchargements avant de créer l’URL. <a href="/screenshots/share-password-2026-10-10.webp">Agrandir la capture d’écran</a>.</figcaption>
</figure>

### Créez et vérifiez la livraison

1. Avec **Par lien**, générez et copiez l’URL ; avec **Par e-mail**, envoyez les invitations :
   - Pour **Par lien**, choisissez **Générer le lien**, attendez **Lien de partage créé**, utilisez l’icône de copie puis **Terminer**. La copie automatique réussie affiche **Lien copié — Lien de partage copié dans le presse-papiers.**
   - Pour **Par e-mail**, choisissez **Envoyer**. L’avis indique combien d’adresses ont reçu l’invitation et liste les échecs. La boîte se réinitialise et se ferme, sans **Lien de partage créé** ni résultat à copier.
2. Ouvrez **Partagé → Par moi** et examinez la ligne. Ses détails indiquent qui peut ouvrir le lien, l’expiration stockée, l’état du mot de passe et **Téléchargements : Autorisé** ou **Lecture seule**. Vous pouvez aussi y récupérer l’URL après fermeture de la boîte d’e-mail.
3. Ouvrez l’adresse publique copiée dans une fenêtre privée. Pour un envoi restreint, récupérez-la dans **Partagé → Par moi** et testez avec une boîte invitée pouvant recevoir son code unique.
4. Vérifiez cible, demande de mot de passe, contrôle du destinataire, expiration et téléchargement. Ne consultez pas les octets lors du test d’une livraison limitée à une place : même un aperçu intégré admissible la consomme. Prévoyez au moins deux places pour réussir le test en fenêtre privée puis une session destinataire.
5. Transmettez l’adresse **Par lien** après vérification, avec le mot de passe séparément si possible. **Par e-mail** a déjà envoyé les invitations : corrigez les adresses en échec et relancez les invitations correspondantes au lieu d’attendre un résultat de lien généré.

<figure class="help-screenshot">
  <a href="/screenshots/share-created-2026-10-10.webp">
    <img src="/screenshots/share-created-2026-10-10.webp" alt="Résultat Lien de partage créé avec URL générée, icône de copie et action Terminer." width="454" height="331" loading="lazy" decoding="async" />
  </a>
  <figcaption>Copiez l’adresse complète avant de choisir <strong>Terminer</strong>, puis utilisez cette même adresse pour le test privé du destinataire. <a href="/screenshots/share-created-2026-10-10.webp">Agrandir la capture d’écran</a>.</figcaption>
</figure>

## Résultat attendu

La ligne apparaît dans **Partagé → Par moi** avec cible, expiration finale, état du mot de passe, destinataires et mode de téléchargement. Le visiteur en fenêtre privée atteint le fichier voulu et passe tous les contrôles configurés avant de recevoir des octets protégés.

## Limites du forfait et de l’espace de travail

- Un créateur au forfait gratuit peut avoir cinq liens actifs, tous espaces de travail confondus. Le refus exact est **The free plan allows 5 active share links at a time. Revoke one, let one expire, or upgrade for unlimited links.**
- Les liens gratuits sont limités à sept jours, même avec **Jamais** ou une durée supérieure. Un maximum d’espace de travail plus strict prévaut.
- Les URL révoquées ou expirées ne comptent plus comme liens actifs.
- Les partages publics d’un compte gratuit disposent de 10 Gio par jour UTC. Une fois ce quota épuisé, le destinataire voit **This link's owner has reached their free plan's daily share-transfer allowance. Try again later - or the owner can upgrade for unmetered sharing.**
- L’espace de travail peut interdire les liens, exiger un mot de passe, imposer une expiration par défaut ou maximale.
- Un lien multifichier accepte de 1 à 100 fichiers. Une sélection de 101 est refusée avec **Maximum 100 files per share link**.

Ces limites concernent le résultat enregistré, pas seulement le formulaire. Vérifiez la ligne finale dans **Partagé** avant diffusion.

## Verrouillage, masquage et changements ultérieurs

La création publique ignore volontairement le déverrouillage temporaire du membre. Si le fichier ou un parent est en **verrouillage complet**, modifiez ou retirez ce verrouillage avec les droits requis, ou partagez une copie de livraison distincte. Un fichier masqué est déclaré introuvable à un rôle qui ne peut pas le voir.

Si la cible passe en **verrouillage complet** ou devient masquée au créateur du lien après création, l’accès public est bloqué à l’ouverture. Retirer cet état peut rétablir un lien inchangé et non révoqué. La révocation, elle, invalide définitivement le jeton.

Une cible en **Lecture seule** rend aussi le lien effectivement en lecture seule, même si les téléchargements y étaient autorisés. Un déverrouillage personnel ne contourne jamais ces décisions d’accès public.

## Révocation et conséquences irréversibles

Ouvrez **Partagé → Par moi**, trouvez la ligne exacte, choisissez **Révoquer le lien de partage** et confirmez **Révoquer**. Les requêtes suivantes reçoivent aussitôt **This share link has been revoked**. L’URL ne peut pas être réactivée ; créez-en une autre pour rétablir l’accès.

Révoquer ne supprime pas le fichier source, ne retire pas les copies téléchargées ni les e-mails livrés et ne modifie pas les autres URL actives de la cible. Examinez toutes les lignes pour cesser tout partage de l’élément.

## Dépannage

**Générer le lien signale un partage interdit ou un mot de passe requis.** Respectez la règle indiquée par le message exact. Seul un administrateur autorisé de l’espace de travail doit modifier ces contrôles.

**L’expiration est plus courte dans Partagé.** Les plafonds du forfait gratuit et de l’espace de travail réduisent les choix trop longs. L’horodatage stocké fait foi.

**Le formulaire signale un fichier verrouillé ou absent.** Vérifiez sa visibilité pour votre rôle et l’absence de verrouillage complet sur lui ou ses parents. Ressaisir un mot de passe de déverrouillage personnel n’autorise pas un jeton public persistant.

**Un destinataire privé ne peut pas continuer.** Il doit utiliser l’adresse invitée exacte. Les codes expirent après 15 minutes et sont remplacés à chaque nouvel envoi. Après cinq erreurs, demandez un autre code.

**La limite de téléchargement est atteinte trop tôt.** Votre aperçu ou téléchargement privé peut consommer une place. Les requêtes Range du même fichier dans sa session signée d’une heure comptent ensemble ; un autre navigateur, fichier ou une session ultérieure peut consommer une autre place.

**Le destinataire voit un message de quota gratuit.** Attendez sa remise à zéro au jour UTC suivant ou faites changer le forfait du propriétaire. Un nouveau lien du même propriétaire gratuit ne crée pas de quota distinct.

## Questions fréquentes

### Un destinataire public a-t-il besoin d’un compte dosya ?

Non. Le visiteur **Par lien** accède à la page publique selon les contrôles configurés. L’accès restreint **Par e-mail** vérifie la maîtrise d’une boîte de réception invitée, sans exiger l’adhésion à l’espace de travail.

### Puis-je modifier l’URL après l’envoi ?

L’API authentifiée permet de modifier plusieurs paramètres en place ; le parcours web actuel crée et révoque les liens. Utilisez les commandes présentes dans votre interface et retestez après chaque changement.

### Un mot de passe de partage équivaut-il au verrouillage complet ?

Non. Le mot de passe protège cette URL. Le **verrouillage complet** est configuré sur la cible de l’espace de travail ou l’arborescence de dossiers et bloque création ou accès public, quel que soit le déverrouillage temporaire d’un membre.

## Guides associés

- [Protéger un lien par mot de passe](/sharing/password-link)
- [Restreindre un lien à des destinataires désignés](/sharing/named-recipients)
- [Désactiver les téléchargements en lecture seule](/sharing/share-disable-downloads)
- [Définir et vérifier l’expiration](/sharing/link-expiry)
- [Révoquer une URL de partage](/sharing/revoke-link)
- [Partager un dossier cloud](/sharing/folder-link)