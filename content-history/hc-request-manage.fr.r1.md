---
{
  "articleId": "hc-request-manage",
  "locale": "fr",
  "revision": 1,
  "title": "Modifier ou fermer une demande de fichiers",
  "summary": "Modifiez les consignes, le mot de passe, l’échéance, la destination ou les limites d’une demande de fichiers, puis révoquez-la en conservant les fichiers déjà reçus.",
  "category": "sharing",
  "articleSlug": "manage-file-request",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans les sources locales le 14/10/2026 : apps/web/src/pages/file-request-detail.tsx, apps/web/src/pages/file-requests.tsx, apps/web/src/components/file-request-edit-dialog.tsx, apps/api/src/pages/api/file-requests/[id].ts, apps/api/src/lib/access/manage-own.ts, apps/api/src/lib/upload-request/guard.ts, apps/api/src/lib/notifications/requests.ts et tests ciblés des routes de demandes. Vérification des libellés propriétaire, droits par rôle, champs modifiables, notifications d’échéance, refus de destination hors périmètre, masquée ou en verrouillage complet, compteur de fichiers incluant les places réservées en cours et différence entre suppression par le propriétaire dans la corbeille et retrait public définitif, révocation définitive, titre de la page fermée et erreur API distincte, déverrouillages personnels d’une heure liés au compte, conservation des fichiers et de la destination enregistrée des sessions multipart existantes. Les captures existantes de modification et de révocation ont été examinées et restent exactes.",
  "related": [
    "hc-file-request",
    "hc-request-limits",
    "hc-request-change-destination",
    "hc-request-recipients",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "modifier les paramètres d’une demande de fichiers",
    "fermer une demande d’importation client",
    "révoquer un lien de demande de fichiers",
    "changer la destination d’une demande de fichiers",
    "prolonger une demande de fichiers",
    "arrêter les importations clients"
  ],
  "sourceRevision": 2,
  "sourceHash": "8a061cbcd2e6923d86ab3f61f08779ae68c97ef5f64592dc992b1fff8166298c"
}
---
Ouvrez **Demandes de fichiers** et choisissez la demande. Utilisez **Modifier** pour les prochains envois ou **Révoquer** pour fermer définitivement l’URL d’importation. Les fichiers reçus sont des fichiers ordinaires de l’espace : aucune de ces actions ne les déplace ni ne les supprime.

## Avant de commencer

- Vérifiez le statut de la demande : **Active**, **Expiré** ou **Révoqué**.
- Attendez la fin des transferts à conserver. Chaque étape multipart revérifie la demande : sa révocation ou son expiration peut interrompre une grosse importation inachevée.
- Notez la destination actuelle et le compteur d’importations côté serveur. **Fichiers max.** inclut les envois terminés et les places réservées aux importations en cours. Les lignes de fichiers reçus peuvent donc être moins nombreuses que le total pris en compte.
- Un rôle autorisé à gérer tous les partages peut modifier les demandes des collègues. Un rôle limité à ses propres partages ne gère que ses demandes. Un Lecteur ne voit normalement aucune des deux actions.
- Modifier l’échéance, le mot de passe, la destination ou les règles d’importation exige aussi **Importer**, car ces paramètres délèguent le droit d’importer à des visiteurs extérieurs. Si le créateur perd ce droit, il peut encore modifier le titre ou le message, ou révoquer sa demande.

## Étapes

### Modifiez la demande

1. Ouvrez **Demandes de fichiers**, sélectionnez le titre et vérifiez l’espace de travail visé.
2. Sélectionnez **Modifier**. Une demande révoquée ne propose pas cette action.
3. Modifiez les champs applicables aux prochaines tentatives :
   - **Titre (facultatif)** et **Message (facultatif)** remplacent les consignes publiques.
   - **Mot de passe** accepte un nouveau mot de passe d’au moins huit caractères. Laissez le champ **Laisser vide pour conserver** vide pour conserver le secret, ou cochez **Retirer le mot de passe** pour retirer la protection.
   - **Expire** propose selon le cas **Garder la date actuelle**, **Jamais**, **1 jour**, **7 jours**, **30 jours** et **90 jours**. Changer l’échéance envoie une notification aux destinataires enregistrés. Les autres modifications n’envoient pas cette notification.
   - **Destination de l’importation** dirige les nouvelles importations vers le dossier choisi. Une session multipart déjà initialisée garde sa destination d’origine et peut y finir. Les fichiers déjà reçus restent aussi à leur emplacement.
   - **Options avancées** contient **Extensions autorisées**, **Taille maximale du fichier (Mo)** et **Fichiers max.**. Effacer une valeur retire cette limite propre à la demande. Le forfait du propriétaire et le plafond total de stockage de l’espace s’appliquent encore.
4. Sélectionnez **Enregistrer** et attendez **Demande mise à jour — Vos modifications ont été enregistrées.**
5. Rechargez l’URL publique dans une fenêtre privée. Vérifiez les consignes visibles et, au besoin, préparez un fichier sans risque conforme aux nouvelles règles.

<figure class="help-screenshot">
  <a href="/screenshots/request-edit-controls-2026-10-12.webp">
    <img src="/screenshots/request-edit-controls-2026-10-12.webp" alt="Modifier la demande : consignes, mot de passe, échéance, destination d’importation, extensions autorisées, taille et nombre maximal de fichiers." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>La fenêtre du propriétaire <strong>Modifier la demande</strong> change les consignes et les règles des prochaines tentatives. Laisser le champ du mot de passe existant vide conserve celui-ci. <a href="/screenshots/request-edit-controls-2026-10-12.webp">Ouvrir la capture en grand</a>.</figcaption>
</figure>

### Fermez l’URL d’importation

1. Revenez dans l’en-tête du détail de la demande active. Sélectionnez **Révoquer** à côté de **Modifier**.
2. Attendez le statut **Révoqué**. Les destinataires enregistrés sont informés de la fin de la demande. L’envoi des e-mails peut finir après le changement de statut.
3. Collez l’URL dans une fenêtre privée. La page doit afficher **This request was closed** au lieu des commandes d’importation. La requête de métadonnées renvoie **This file request has been revoked**, que la page publique convertit en ce titre visible.
4. Examinez le tableau des importations et le dossier de destination. Conservez, déplacez, renommez ou supprimez les fichiers séparément selon vos besoins de conservation. La commande propriétaire **Supprimer** place le fichier dans **Supprimé**, sans rendre de place au compteur **Fichiers max.**.

<figure class="help-screenshot">
  <a href="/screenshots/request-revoked-owner-2026-10-12.webp">
    <img src="/screenshots/request-revoked-owner-2026-10-12.webp" alt="Détail côté propriétaire avec le statut définitif Révoqué et les fichiers clients déjà reçus toujours listés." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Une demande fermée conserve le registre des fichiers reçus, mais retire les commandes de modification et de révocation. Son jeton public ne peut pas être réactivé. <a href="/screenshots/request-revoked-owner-2026-10-12.webp">Ouvrir la capture en grand</a>.</figcaption>
</figure>

## Résultat attendu

La demande modifiée affiche les consignes et règles enregistrées après rechargement. Les nouvelles importations utilisent la destination actuelle. Une session multipart déjà initialisée peut finir dans son dossier d’origine. Une demande fermée affiche **Révoqué**, refuse toute nouvelle tentative d’importation et conserve les fichiers déjà reçus dans l’espace à la disposition du propriétaire.

## Effets de chaque modification

| Modification | Utilisation suivante | Éléments existants |
| --- | --- | --- |
| Titre ou message | Les chargements suivants affichent les nouvelles consignes | Aucun fichier ou dossier reçu n’est renommé |
| Mot de passe | Nouveau secret exigé au déverrouillage, ou aucun après retrait | Une autorisation déjà émise peut rester valide 30 minutes au plus |
| Expiration | La route publique s’ouvre ou se ferme à la nouvelle date | Les fichiers stockés ne changent pas |
| Destination | Les nouvelles importations arrivent dans le nouveau dossier | Les fichiers dont l’importation est terminée et les sessions multipart initialisées gardent leur destination |
| Extensions ou taille | Les contrôles suivants utilisent les nouvelles valeurs | Les fichiers dont l’importation est terminée ne sont pas revérifiés |
| Nombre maximal de fichiers | La capacité restante suit le compteur serveur : fichiers dont l’importation est terminée et places réservées en cours | Le réduire ne supprime rien. La mise à la corbeille par le propriétaire ne réduit pas le compteur |
| Révocation | Chaque étape future d’importation est refusée immédiatement | Les fichiers reçus et les enregistrements du propriétaire restent |

Une demande expirée reste modifiable. Réglez **Expire** sur une échéance future ou **Jamais** pour rouvrir l’importation. Le web n’affiche **Révoquer** que pour une demande active. Rouvrir la demande expirée rend cette commande disponible.

## Verrouillage et visibilité de la destination

La destination doit être active, visible pour l’éditeur et dans la sous-arborescence autorisée d’un membre limité à un dossier. Un dossier masqué ou absent renvoie **Folder not found in workspace**. Un **verrouillage complet** configuré sur la destination ou un parent renvoie `folder_locked` et bloque la modification.

Déverrouiller le dossier pour votre navigateur n’autorise pas un canal d’importation publique. L’autorisation personnelle est liée au compte connecté et dure une heure. Elle est ignorée à la création, au déplacement et à l’utilisation d’une demande. Un propriétaire autorisé doit retirer ou changer le verrouillage configuré, ou choisir une autre destination.

## Dépannage

**Modifier ou Révoquer manque.** Vérifiez que la demande est la vôtre ou que votre rôle gère tous les partages. Une demande révoquée ne se modifie plus. Une demande expirée garde **Modifier**, mais l’application web masque **Révoquer** jusqu’au report de l’échéance.

**L’enregistrement des règles d’accès exige le droit d’importation.** Votre rôle peut encore modifier le texte ou révoquer, mais pas étendre l’importation publique. Demandez l’aide d’un Propriétaire ou Admin ayant les droits de rôle personnalisé adaptés.

**La page publique montre les anciennes consignes.** Rechargez l’URL. Une page déjà ouverte peut afficher un texte en cache, mais chaque appel d’importation applique les règles serveur actuelles.

**Aucune place après réduction du nombre maximal de fichiers.** Le compteur serveur inclut les fichiers dont l’importation est terminée et les places réservées en cours. Relevez le maximum, videz le champ pour retirer cette limite ou créez une autre demande. Supprimer un fichier depuis **Fichiers** le place dans **Supprimé** sans rendre de place. Seule l’action **Remove** du visiteur public d’origine réduit le compteur. Elle purge définitivement le fichier, sans récupération dans la corbeille dosya.

**Les fichiers arrivent dans deux destinations.** C’est normal après déplacement de la demande. Repérez les envois dans le registre d’importation, puis organisez les deux dossiers. La modification ne migre aucun fichier.

**Un client importait lors de la fermeture.** Une progression partielle ne prouve pas la création d’un fichier utilisable. Vérifiez le registre du propriétaire et la destination. Sans reçu de livraison terminée, créez une autre demande si le client doit réessayer.

## Questions fréquentes

### Peut-on rouvrir une demande révoquée ?

Non. La révocation de ce jeton est irréversible. Créez une autre demande et envoyez sa nouvelle URL.

### Fermer une demande libère-t-il du stockage dans l’espace ?

Non. La commande propriétaire ordinaire **Supprimer** place les fichiers dans **Supprimé**. Ils occupent encore le stockage de l’espace jusqu’à leur suppression à l’issue de la durée de conservation ou lors d’une purge ultérieure. L’action publique **Remove** purge définitivement l’envoi et réduit aussitôt le compteur de la demande.

### Changer le mot de passe chiffre-t-il les anciens fichiers ?

Non. Le mot de passe contrôle l’accès à la page publique. Il ne chiffre pas rétroactivement les fichiers de l’espace de travail.

## Guides associés

- [Créer une demande de fichiers client](/sharing/file-request)
- [Définir types, tailles et nombre de fichiers](/sharing/request-limits)
- [Changer la destination d’une demande](/sharing/request-change-destination)
- [Inviter des personnes et suivre leurs importations](/sharing/request-recipients)
- [Résoudre un refus d’importation par demande](/sharing/troubleshoot-file-request)