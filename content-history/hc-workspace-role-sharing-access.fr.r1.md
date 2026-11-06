---
{
  "articleId": "hc-workspace-role-sharing-access",
  "locale": "fr",
  "revision": 1,
  "title": "Accorder les droits de partage dans un rôle personnalisé",
  "summary": "Réglez les droits d’un rôle personnalisé pour créer, voir, gérer et analyser les liens. Testez ensuite précisément les commandes dont dispose le membre.",
  "category": "workspaces",
  "articleSlug": "workspace-role-sharing-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans le dépôt local le 14/10/2026 : réglages de partage des rôles, accès aux pages Fichiers et Partagé, autorisation du créateur du partage, tests de statistiques et de révocation, notifications de rôle. Aucun lien actif modifié.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "droits de partage par rôle d’espace de travail",
    "droits de partage d’un rôle personnalisé",
    "accès aux statistiques des liens de partage",
    "partage de fichiers en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "7b2110e18332c44c3dd9357c6fc5d372c53650b1e649fc5aa2d48d6832f4d9c8"
}
---
Quatre réglages séparent les droits de partage. Un rôle peut permettre de créer des liens sans voir ceux des collègues, ou d’auditer tous les liens de l’espace de travail sans droits administratifs sur les fichiers. Configurez ces réglages ensemble et testez-les depuis un compte membre.

<figure class="help-screenshot"><a href="/screenshots/workspace-role-sharing-access-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-role-sharing-access-help-workflow-2026-10-14.webp" alt="Quatre réglages de partage d’un rôle personnalisé : actions depuis Fichiers, visibilité de la page Partagé, gestion et statistiques." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Combinez les droits de partage et l’accès à Partagé selon le rôle : créer, gérer ses propres liens ou auditer ceux de tous les membres. <a href="/screenshots/workspace-role-sharing-access-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Choisissez les droits

Dans **Créer un rôle sur mesure** ou **Modifier un rôle sur mesure**, les réglages utiles sont :

- **Créer des liens de partage** affiche les actions de partage et autorise la création de liens publics ou privés pour les fichiers et dossiers accessibles.
- **Voir ses propres liens partagés** permet au membre de voir les statistiques de ses liens, de les modifier ou de les révoquer.
- **Voir tous les liens partagés** expose les liens de tout membre de l’espace de travail et autorise leur gestion et la consultation de leurs statistiques, même lorsqu’ils ont été créés par une autre personne.
- **Accéder aux liens partagés** ouvre la page Partagé. Sans ce droit, la page est refusée même si un autre droit de partage est activé.

Les accès aux pages et aux actions sont indépendants. Avec **Accéder aux fichiers** et **Créer des liens de partage**, le membre peut utiliser **Partager** depuis Fichiers même si **Accéder aux liens partagés** est désactivé. À l’inverse, **Accéder aux liens partagés** seul n’affiche aucun lien : le rôle doit aussi avoir **Voir ses propres liens partagés** ou **Voir tous les liens partagés**.

Utilisez **Voir ses propres liens partagés** pour les créateurs ordinaires. Réservez **Voir tous les liens partagés** aux personnes chargées de vérifier tous les liens de l’organisation. Masquer une cible peut cacher son lien au membre ; un verrouillage complet peut rendre l’URL utilisée par le destinataire indisponible. Voir tous les partages ne contourne pas ces contrôles.

## Étapes

1. Ouvrez **Paramètres de l’espace**, trouvez le rôle personnalisé sous **Rôles existants** et choisissez **Modifier**.
2. Descendez au groupe **Partage** et activez **Créer des liens de partage**, **Voir ses propres liens partagés** ou **Voir tous les liens partagés** selon les responsabilités décrites.
3. Dans **Accès aux pages**, activez **Accéder aux liens partagés** si le membre doit utiliser le tableau de bord des liens de l’espace de travail.
4. Examinez séparément **Accéder aux fichiers** et **Télécharger des fichiers**. Les droits de partage n’autorisent pas automatiquement la navigation ou le téléchargement des fichiers.
5. Choisissez **Enregistrer** et vérifiez l’affichage de **Rôle mis à jour — Le rôle et ses autorisations ont été enregistrés.**
6. Dans la session d’un membre ayant ce rôle, rechargez dosya et ouvrez **Fichiers** et **Partagé**.
7. Créez un lien jetable uniquement si **Créer des liens de partage** doit être autorisé. Vérifiez ensuite si la session peut consulter ses statistiques, le modifier et le révoquer.
8. Si **Voir tous les liens partagés** est prévu, vérifiez un lien de test créé par un autre membre. Sinon, confirmez son absence ou son refus.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Éditeur de rôle personnalisé avec groupes Partage et Accès aux pages pour autoriser création de liens, visibilité et ouverture de Partagé." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Les droits de partage régissent les opérations sur les liens. Accéder aux liens partagés contrôle l’ouverture de la page qui les liste. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Règles et effets administratifs

Modifier un rôle personnalisé exige **Gérer les rôles**. Les droits nouvellement activés ne peuvent dépasser ceux de la personne qui effectue la modification. Un enregistrement refusé renvoie **You can't grant permissions you don't hold yourself: ...**, identifie les lignes rejetées et n’applique pas ces droits.

Modifier le rôle touche tous ses titulaires actuels dans l’espace de travail. Si au moins un droit change, ils reçoivent dans l’application **Your permissions in _workspace_ changed**, avec l’auteur du changement, le rôle et les capacités gagnées ou retirées. Perdre un droit de partage peut interrompre un travail en cours. Demandez aux membres de recharger avant de vérifier les commandes.

Un autre gestionnaire de rôles autorisé peut annuler le changement, mais les droits sont appliqués entre-temps. Révoquer un lien de partage pendant un test est irréversible : la même URL publique ne peut être restaurée. Créez donc un lien jetable plutôt que d’utiliser un lien actif destiné à des tiers.

## Dépannez le test

- Si **Partager** manque, **Créer des liens de partage** est généralement désactivé ou la page Fichiers est indisponible.
- Une page **Partagé** vide ou refusée peut signifier que **Accéder aux liens partagés** est désactivé ou qu’aucun droit de visibilité n’est présent.
- Les statistiques des liens du membre exigent **Voir ses propres liens partagés** ou le droit plus large **Voir tous les liens partagés**.
- Modifier, analyser ou révoquer le lien d’un autre membre exige **Voir tous les liens partagés**. Être créateur avec **Voir ses propres liens partagés** ne couvre que ses propres liens.
- Si les anciennes commandes restent après enregistrement, rechargez la session du membre et réessayez après actualisation du cache de droits.

## Résultat attendu

Le membre de test peut créer des liens, ouvrir Partagé, voir les statistiques et gérer les entrées uniquement selon les quatre réglages choisis. Les liens des autres restent cachés, sauf si la visibilité de tout l’espace de travail a été accordée.

## Guides associés

- [Comprendre les rôles](/workspaces/roles)
- [Changer le rôle d’un membre](/workspaces/workspace-change-role)
