---
{
  "articleId": "hc-share-disable-downloads",
  "locale": "fr",
  "revision": 1,
  "title": "Désactiver les téléchargements d’un lien de partage",
  "summary": "Remplacez une URL de partage active par un lien en lecture seule, vérifiez le blocage des téléchargements de fichiers et dossiers, puis envoyez la nouvelle adresse.",
  "category": "sharing",
  "articleSlug": "share-disable-downloads",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources locales vérifiées le 2026-10-14 : apps/web/src/components/share-modal.tsx, apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/lib/share/access.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/lib/share/view-only-image.ts, apps/api/src/lib/share/view-only-image.unit.test.ts, apps/api/src/lib/share/download-session.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts et tests ciblés de téléchargement partagé. Confirmés : contrôle web réservé à la création, révocation immédiate et définitive, lecture seule effective de la cible, contrôles par famille d’aperçus, dérivés, transmission directe ou refus des images selon le format, refus des ZIP de dossiers, décompte des sessions d’octets d’aperçu, persistance des autorisations destinataires, parcours finaux distincts pour la génération de lien et l’envoi d’e-mail, et distinction entre verrous configurés et déverrouillages personnels. La capture réelle des Options avancées reste exacte. Correction ciblée vérifiée le 2026-10-23 dans apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts et src/components/share/ShareShell.astro. Champs de création de lots et fonctionnement ZIP corrigés. Consignes précisées pour ne promettre ni contrôles ignorés sur les lots ni dérivés pour toutes les images. La date de revue complète et les captures gardent leur portée initiale. Aucune action de partage en production.",
  "related": [
    "hc-create-link",
    "hc-folder-link",
    "hc-revoke-link",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "désactiver le téléchargement des fichiers partagés",
    "lien de fichier cloud en lecture seule",
    "partager un fichier sans bouton de téléchargement",
    "remplacer un lien autorisant le téléchargement",
    "partage de dossier en lecture seule",
    "lien d’aperçu sécurisé"
  ],
  "sourceRevision": 4,
  "sourceHash": "43918f00ce7c0ae3205667bb5c4bd3c44058d09ba516100e45ec3b1c4c87f68c"
}
---
L’application web définit **Lecture seule** à la création du lien. Pour retirer les téléchargements d’une URL existante, révoquez-la et créez un lien vers la même cible en cochant **Lecture seule**. Son adresse change : transmettez-la à chaque destinataire. Ce processus de création concerne un fichier ou dossier : la route actuelle des lots ignore la lecture seule. Pour un lot, définissez-la et vérifiez-la dans l’éditeur mobile avant l’envoi.

## Avant de commencer

- Repérez la ligne active exacte dans **Partagé → Par moi** et notez cible, destinataires, mot de passe, expiration et limite éventuelle de téléchargement. Ces paramètres ne sont pas recopiés automatiquement.
- Prévenez les destinataires que l’ancienne URL cessera aussitôt de fonctionner. La révocation est définitive.
- Vérifiez que le type de fichier s’ouvre dans l’aperçu dosya du navigateur. Un lien en lecture seule refuse les octets en pièce jointe : sans aperçu pris en charge, l’élément peut être inutilisable pour le destinataire.
- Retirer le bouton réduit les enregistrements ordinaires, mais les informations visibles restent photographiables, transcrivables ou capturables à l’écran.

## Étapes

1. Ouvrez **Partagé**, restez sur **Par moi** et repérez le lien dont il faut arrêter les téléchargements.
2. Ouvrez son détail et vérifiez que **Téléchargements** indique **Autorisé**. Copiez le nom de la cible comme repère, pas l’URL.
3. Revenez à la liste, choisissez **Révoquer** et confirmez. L’ancien jeton renvoie aussitôt **This share link has been revoked** et ne pourra jamais être restauré.
4. Ouvrez **Fichiers**, retrouvez le même fichier ou dossier et choisissez **Partager**.
5. Choisissez **Par lien** pour une URL publique. Utilisez **Par e-mail** et gardez **Seules ces personnes peuvent l’ouvrir.** coché si des adresses désignées doivent vérifier leur accès.
6. Vérifiez **Expire dans**, développez **Options avancées**, puis cochez **Lecture seule.** Cette option bloque les téléchargements ordinaires en pièce jointe. La boîte décrit les images comme des aperçus réduits, mais les octets fournis dépendent du format, comme expliqué plus bas.
7. Rétablissez mot de passe, expiration, mode destinataires désignés et choix de métadonnées requis d’après le détail dans **Partagé**. Aucun contrôle n’est transféré automatiquement.
8. Remplacez l’envoi révoqué avec **Générer le lien** ou **Envoyer** selon son mode destinataire :
   - Pour **Par lien**, choisissez **Générer le lien**, copiez l’adresse sous **Lien de partage créé**, choisissez **Terminer**, puis ouvrez cette copie en privé.
   - Pour **Par e-mail**, choisissez **Envoyer**, notez le nombre d’envois et les adresses en échec, puis laissez la boîte se réinitialiser et se fermer. Dans **Partagé → Par moi**, retrouvez la nouvelle ligne et récupérez son URL pour un test privé avec une boîte e-mail invitée. Le mode e-mail n’affiche pas de résultat de génération de lien.
9. Vérifiez qu’un fichier affichable s’ouvre sans commande de téléchargement. Un aperçu admissible en lecture seule consomme malgré tout une utilisation de la limite configurée dès ses premiers octets. Les requêtes Range du fichier ne réutilisent cette utilisation que dans la même session signée d’une heure. Ne testez pas ces octets sur un lien à une seule utilisation destiné à autrui. Pour un dossier, parcourez son arborescence visible et vérifiez l’absence de **Download all**.
10. Distribuez manuellement le nouveau lien **Par lien**. Pour **Par e-mail**, les invitations ont été envoyées par **Envoyer** : corrigez les échecs signalés. Dans les deux cas, actualisez les messages, raccourcis ou documents pointant encore vers le jeton **Révoqué**.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp">
    <img src="/screenshots/share-password-2026-10-10.webp" alt="Options avancées de partage pour créer un nouveau lien, avec Lecture seule sous le champ de mot de passe." width="454" height="748" loading="lazy" decoding="async" />
  </a>
  <figcaption>Cochez <strong>Lecture seule.</strong> avant de générer la nouvelle URL. Ce paramètre appartient au nouveau lien et ne modifie aucun lien existant. <a href="/screenshots/share-password-2026-10-10.webp">Agrandir la capture</a>.</figcaption>
</figure>

## Résultat attendu

L’ancienne adresse est révoquée définitivement. Le nouveau lien ouvre les aperçus pris en charge sans commande de téléchargement de fichier ou d’archive de dossier, indique **Téléchargements : Lecture seule** dans le détail propriétaire et devient la seule URL envoyée pour les accès futurs.

## Accès attendu côté destinataire

- Un téléchargement normal est refusé avec **This file is view-only. Downloads are not allowed.**
- Une demande d’archive de dossier est refusée avec **This folder is view-only. Downloads are not allowed.**
- Les familles de documents, médias et images affichables restent accessibles dans le navigateur. Les JPEG, PNG et HEIC sont réencodés en WebP, avec un grand côté limité à 1 600 px.
- WebP, AVIF, GIF, SVG, BMP et ICO n’ont pas de décodeur serveur sur ce parcours. Le navigateur reçoit donc leurs octets d’origine pour les afficher. La lecture seule ne garantit pas que les octets originaux de toute image affichable restent inaccessibles.
- Les dossiers peuvent rester consultables sans action ZIP. Ouvrir un aperçu admissible d’un descendant consomme encore une utilisation si un plafond est défini : la lecture seule ne contourne pas ce compteur.
- Posséder l’URL ne rend pas téléchargeables les formats sans aperçu pris en charge.
- Les fichiers téléchargés avant révocation restent sur les appareils des destinataires. La lecture seule ne les retire pas.

Le verrou configuré sur la cible peut aussi déterminer le résultat. Un fichier placé en **Lecture seule** dans l’espace de travail reste en lecture seule même si le lien de partage n’a pas cette option. Le verrouillage complet d’une cible ou d’un parent rend le lien public indisponible, sans demander le mot de passe du verrou de l’espace de travail.

## Verrous et autorisations de déverrouillage

Le déverrouillage personnel d’un dossier ou fichier ne vaut que pour le membre connecté et n’affaiblit pas le partage public. Il ne rend pas partageable une cible sous verrouillage complet, n’autorise pas le téléchargement en lecture seule et ne réactive pas un lien tant que le verrou configuré reste en place.

Changer le verrou configuré est une action de l’espace de travail aux effets plus larges. Demandez à un propriétaire autorisé de décider s’il faut changer la cible, ou gardez-la protégée et partagez une copie adaptée.

## Dépannage

**Lecture seule manque.** Développez **Options avancées** dans la boîte **Partager** actuelle. Si la création de lien est indisponible, vérifiez le droit **Créer des liens de partage** de votre rôle et la politique de l’espace de travail.

**L’ancienne URL affiche encore du contenu dans un onglet ouvert.** Une page déjà affichée ne teste pas la révocation. Actualisez ou ouvrez l’URL exacte en privé : tout nouvel accès API doit être refusé.

**Un destinataire voit encore un bouton de téléchargement.** Comparez l’adresse entière au nouveau lien de **Partagé → Par moi**, puis vérifiez que son détail indique **Téléchargements : Lecture seule**. Plusieurs liens peuvent viser la même cible : en modifier un ne change pas les autres.

**Le destinataire ne peut afficher l’aperçu.** Le lien peut être en lecture seule sans moteur de rendu admissible pour ce format. Un fichier source JPEG, PNG ou HEIC de plus de 32 Mio ou indécodable est refusé, sans fournir l’original à la place. Si le téléchargement doit rester désactivé, convertissez le fichier ou fournissez une copie affichable.

**Le ZIP du dossier manque, mais les aperçus fonctionnent.** C’est normal en lecture seule. Chaque première session logique d’octets d’aperçu peut consommer une utilisation du lien. Sinon, vérifiez aussi le nombre de téléchargements, le quota de transfert du forfait gratuit et les plafonds de l’archive : 10 000 entrées et 5 Gio.

## Questions fréquentes

### Peut-on réactiver les téléchargements sur la même URL ?

Le processus web actuel ne modifie pas ce champ sur place. Révoquez et remplacez le lien en décochant **Lecture seule**. L’API de partage authentifiée permet davantage de modifications, mais cela n’élargit pas les commandes web actuelles.

### La lecture seule empêche-t-elle les captures d’écran ?

Non. Elle change les octets et les commandes fournis par dosya, sans empêcher de capturer le contenu affiché sur l’appareil.

### Le mot de passe désactive-t-il les téléchargements ?

Non. Le mot de passe contrôle l’entrée. Cochez séparément **Lecture seule** pour que le destinataire déverrouillé consulte l’aperçu sans télécharger.

## Guides associés

- [Créer et tester un lien de partage](/sharing/create-link)
- [Partager un dossier avec une URL](/sharing/folder-link)
- [Révoquer définitivement un lien de partage](/sharing/revoke-link)
- [Tester l’accès du destinataire en privé](/sharing/share-preflight-private-window)