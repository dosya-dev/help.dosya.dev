---
{
  "articleId": "hc-workspace-roles",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir les rôles intégrés et personnalisés d’un espace de travail",
  "summary": "Comparez les accès Propriétaire, Admin, Membre et Lecteur, créez un rôle personnalisé et attribuez un rôle sans accorder plus de droits que nécessaire.",
  "category": "workspaces",
  "articleSlug": "roles",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Contrôles Équipe, guide des rôles, éditeur de rôles personnalisés et plafond de droits vérifiés dans l’application web et l’API locales actuelles le 12/10/2026. Données de capture isolées et représentatives ; aucun rôle de production modifié.",
  "related": [
    "hc-invite-team",
    "hc-workspace-invite-links",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "rôle d’espace de travail",
    "rôle personnalisé",
    "droits",
    "propriétaire",
    "administrateur",
    "membre",
    "lecteur"
  ],
  "sourceRevision": 1,
  "sourceHash": "5b036554159ae6229d88797de5ce33bbc73c4514078043a9d594b6e1c9f6caae"
}
---
Un rôle d’espace de travail détermine les pages et actions accessibles au membre. Choisissez d’abord le rôle intégré adapté le moins puissant. Créez un rôle personnalisé si les choix intégrés accordent des droits inutiles ou omettent un droit nécessaire.

L’accès aux dossiers est une limite distincte. Le rôle définit ce que la personne peut faire ; la restriction de dossier définit la partie de l’espace qu’elle peut voir.

## Avant de commencer

- Choisissez le bon espace de travail et ouvrez **Équipe**.
- **Gérer les rôles** est requis pour créer des rôles personnalisés, changer le rôle d’autrui ou fixer l’accès aux dossiers.
- N’accordez que les droits que vous avez. Cette règle vaut aussi pour les rôles personnalisés et liens d’invitation.
- Vous ne pouvez changer votre propre rôle ni attribuer **Propriétaire** depuis le sélecteur de membre. Transférez la propriété depuis les paramètres de l’espace au besoin.
- Vérifiez les besoins réels : fichiers, dossiers, partage, **Équipe**, paramètres et protocoles.

## Rôles intégrés

Le **Guide des rôles** d’**Équipe** résume les rôles intégrés :

- **Propriétaire** a le contrôle total, la responsabilité de facturation et le droit de supprimer l’espace. Chaque espace de travail a un seul propriétaire.
- **Admin** gère les membres et fichiers de l’espace. Ce rôle opérationnel est puissant.
- **Membre** peut importer, partager et gérer son propre travail selon les règles de l’espace.
- **Lecteur** sert à consulter et télécharger, sans droit d’écriture.

La matrice de droits dans **Paramètres → Rôles et autorisations** fait référence pour l’espace actuel. Consultez-la si votre décision dépend d’une action précise.

## Étapes : changer le rôle d’un membre

1. Ouvrez **Équipe** et trouvez la personne sous **Membres**.
2. Ouvrez le sélecteur de rôle de sa ligne.
3. Choisissez le nouveau rôle intégré ou personnalisé.
4. Attendez la confirmation **Rôle mis à jour**.
5. Vérifiez le nouveau rôle dans la ligne du membre.
6. Demandez-lui d’actualiser ou rouvrir la page concernée. Les caches de droits peuvent mettre un peu de temps à se stabiliser entre sessions actives.

Un rôle dépassant vos propres droits reste indisponible. La ligne du propriétaire affiche un badge, car la propriété passe par le processus de transfert.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-team-overview-2026-10-12.webp">
    <img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Page Équipe dosya : rôles intégrés et personnalisés des membres, et guide des rôles Propriétaire, Admin, Membre et Lecteur." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Utilisez le sélecteur sur la ligne d’un autre membre. Le **Guide des rôles**, à droite, résume les choix intégrés et mène à l’éditeur de rôles personnalisés. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : créer un rôle personnalisé

1. Sur **Équipe**, sélectionnez **Créer un rôle sur mesure** dans **Guide des rôles**. Vous pouvez aussi ouvrir **Paramètres → Rôles et autorisations** et sélectionner **Ajouter un rôle**.
2. Saisissez un **Nom du rôle** clair, comme « Relecteur externe » ou « Coordinateur d’importation ». Nommez la responsabilité, pas la personne.
3. Examinez chaque groupe et n’activez que les actions requises.
4. Incluez les droits **Accès aux pages** nécessaires. Un droit sur les fichiers n’ouvre pas automatiquement la page **Fichiers**.
5. Vérifiez WebDAV, S3 et SFTP. Laissez chaque protocole désactivé sauf besoin du rôle.
6. Au besoin, fixez les conditions d’accès du rôle, telles que les IP autorisées ou les horaires.
7. Au besoin, fixez les limites d’usage : requêtes par minute, trafic sortant quotidien, taille de fichier ou transferts simultanés.
8. Sélectionnez **Créer un rôle**.
9. Revenez à **Équipe** et attribuez le rôle à un membre, une invitation par e-mail ou un lien d’invitation.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">
    <img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Création de rôle personnalisé dosya : nom External reviewer et groupes de droits sur les fichiers et dossiers." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Nommez la responsabilité, puis activez les droits par groupe. Parcourez tout le formulaire avant de créer le rôle. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

La ligne du membre montre le rôle attribué. Un nouveau rôle personnalisé apparaît dans la matrice de l’espace et les sélecteurs d’attribution ou d’invitation admissibles.

Le membre reçoit l’intersection des droits du rôle, des règles de l’espace, des restrictions de dossier et des conditions d’accès. Un rôle ne contourne pas ces limites supplémentaires.

## Limites et règles de droits

- **Propriétaire** se transfère ; il ne s’attribue pas par sélecteur ou invitation.
- Vous ne pouvez changer votre rôle depuis **Équipe**.
- Un rôle personnalisé appartient à l’espace où il a été créé.
- Vous ne pouvez accorder un droit que vous n’avez pas.
- Les rôles intégrés se consultent, sans s’éditer comme les rôles personnalisés.
- Supprimer un rôle personnalisé peut être refusé si des membres ou invitations l’utilisent. Attribuez-leur d’abord un autre rôle.
- Retirer un droit peut interrompre immédiatement le travail d’un membre. Vérifiez transferts et intégrations actifs avant un changement étendu.

## Dépannage

**Les contrôles de gestion des rôles manquent.** Votre rôle n’a pas **Gérer les rôles**, ou la page est restreinte. Demandez au propriétaire de faire la modification.

**Un interrupteur de droit est désactivé.** Vous n’avez pas ce droit et ne pouvez l’accorder. Un propriétaire ou administrateur suffisamment privilégié doit créer le rôle.

**Le rôle est enregistré, mais une page reste inaccessible.** Vérifiez **Accès aux pages** avec le droit d’action, puis l’accès aux dossiers, les règles de l’espace et les conditions du rôle.

**Le membre semble garder l’ancien accès.** Vérifiez le rôle dans sa ligne, puis demandez-lui d’actualiser l’application ou reconnecter le client. Si cela persiste, notez la page, l’action et le refus exact pour l’assistance privée.

**Le rôle ne peut être supprimé.** Attribuez un autre rôle aux membres, invitations en attente et liens d’invitation actifs qui l’utilisent, puis réessayez.

## Questions fréquentes

### Un rôle personnalisé peut-il dépasser les droits de son créateur ?

Non. Le serveur vérifie les droits de la personne qui crée ou attribue le rôle et refuse toute autorisation au-delà de ce plafond.

### Un Lecteur voit-il automatiquement tous les fichiers ?

Le rôle seul ne définit pas l’arborescence visible. Éléments masqués, verrous, règles de l’espace et restriction facultative de dossier peuvent encore limiter l’accès.

### Puis-je réutiliser un rôle personnalisé dans un autre espace ?

Non. Créez et examinez le rôle séparément dans chaque espace de travail.

## Guides associés

- [Inviter des personnes dans un espace de travail](/workspaces/invite-team)
- [Utiliser les liens d’invitation sans risque](/workspaces/invite-links)
- [Limiter un membre à un dossier](/workspaces/folder-access)
