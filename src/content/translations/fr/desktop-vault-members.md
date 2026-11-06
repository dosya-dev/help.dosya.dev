---
{
  "articleId": "hc-desktop-vault-members",
  "locale": "fr",
  "revision": 1,
  "title": "Consulter les membres de Vault dans l’application de bureau",
  "summary": "Consultez les membres de Vault, invitez un utilisateur dosya existant, révoquez un accès avec rotation de clé et comprenez les autorisations et les limites associées.",
  "category": "desktop",
  "articleSlug": "desktop-vault-members",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale effectuée avec apps/desktop/src/renderer/components/vault/VaultMembers.tsx, apps/desktop/src/renderer/lib/vault/engine.ts, packages/e2ee-client/src/workspace.ts et apps/api/src/pages/api/e2ee/role-gates.unit.test.ts. Le comportement en production n’a pas été testé et aucune action de production n’a été effectuée.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "membres de Vault sur ordinateur",
    "Vault dans l’application de bureau",
    "Aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 6,
  "sourceHash": "97f52ea45d08fc6f8de660c77947a6773acf807c7924865f1d92794bc04069e4"
}
---
La boîte de dialogue **Membres** liste les comptes dont les clés de chiffrement permettent d’ouvrir l’espace sélectionné. Le partage scelle la clé de l’espace avec la clé publique de chiffrement d’un utilisateur dosya existant ; dosya stocke cette autorisation scellée sans connaître la clé de l’espace.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp" alt="Processus de gestion des membres de Vault sur ordinateur : liste, invitation par e-mail et confirmation de révocation." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vérifiez le nom de l’espace sélectionné et l’adresse e-mail du membre avant d’accorder ou de révoquer l’accès chiffré. <a href="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Déverrouillez Vault et ouvrez l’espace voulu ; le titre de la boîte de dialogue est **Members: _Space name_**.
- La personne doit avoir un compte dosya et une identité de chiffrement E2EE. Si l’annuaire de clés ne contient pas d’identité pour cette adresse e-mail, l’application affiche **Cet utilisateur n’a pas encore configuré le chiffrement**.
- Pour un espace Vault rattaché à un espace de travail de stockage, la consultation exige **view_team_members**, l’invitation exige **invite_members** et la révocation de l’accès d’une autre personne exige **manage_roles**. Les anciens espaces sans périmètre utilisent l’appartenance à l’espace chiffré, car aucun rôle d’espace de travail n’existe.
- Vault n’est pas soumis à une restriction de forfait distincte. Les rôles de l’espace de travail et l’appartenance actuelle à l’espace contrôlent ces actions.

## Étapes

1. Cliquez sur **Membres** dans l’espace ouvert. Repérez votre adresse e-mail ; la liste l’identifie par **vous** et n’affiche pas de bouton de révocation pour cette ligne.
2. Pour inviter, saisissez l’adresse e-mail exacte du compte dans le champ **collegue@exemple.com**, puis choisissez **Inviter**. La touche Entrée a le même effet.
3. Vérifiez son identité par un autre canal avant de partager. La boîte de dialogue affiche l’avertissement suivant : **L’accès repose sur la confiance à la première utilisation. Vérifiez l’identité d’un contact par un autre canal. La protection automatique par transparence des clés sera ajoutée.**
4. Vérifiez que la nouvelle adresse apparaît dans la liste. Après l’actualisation de la liste des membres dans son application de bureau, le destinataire trouve l’espace sous **Partagés avec moi** ; aucun fichier en texte en clair n’est envoyé par e-mail.
5. Pour retirer un autre membre, sélectionnez **Révoquer l’accès**, lisez **Révoquer l’accès ?**, puis choisissez **Révoquer** uniquement après avoir vérifié l’adresse e-mail et le nom de l’espace.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vue d’ensemble de Vault montrant les clés de l’espace chiffré scellées séparément pour chaque membre autorisé." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Chaque membre autorisé reçoit une autorisation scellée d’accès à la clé, plutôt que la clé de chiffrement de l’espace en texte en clair. <a href="/screenshots/vault-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Ce que la révocation modifie

La révocation déclenche une rotation de la clé de l’espace et scelle à nouveau les enregistrements des fichiers et des dossiers pour chaque membre restant. Le traitement d’un espace volumineux peut donc prendre un certain temps ; laissez dosya ouvert jusqu’à l’actualisation de la liste. Le contenu futur est illisible pour la personne supprimée, mais tout ce qu’elle a téléchargé auparavant reste en sa possession et ne peut pas être récupéré.

Le membre connecté ne peut pas révoquer son propre accès : l’interface de bureau omet **Révoquer l’accès** sur la ligne de ce membre, et le client de chiffrement rejette la révocation de son propre accès avant de lancer une rotation. Un autre membre actuel peut sélectionner le créateur de l’espace dans la liste ; le point de terminaison de rotation rejette cette demande avec **The creator of this workspace cannot be revoked**. La révocation est une opération sensible pour la sécurité et n’est pas annulée automatiquement : si la révocation était une erreur, l’accès doit être accordé de nouveau avec une nouvelle clé scellée.

## Résolution des problèmes

- **You don’t have permission to view members of this workspace** : demandez **view_team_members** à un administrateur de l’espace de travail.
- **You don’t have permission to add members to this workspace** : un propriétaire ou un gestionnaire des rôles doit accorder **invite_members** ou envoyer l’invitation.
- **You don’t have permission to remove members from this workspace** : le rôle actuel ne dispose pas de **manage_roles**.
- Si **Révocation impossible** s’affiche, l’appartenance existante est conservée. Réessayez une fois la connectivité ou les autorisations rétablies ; ne supposez pas que la rotation des clés est terminée.
- **No members yet** peut signifier que la demande de liste n’a renvoyé aucune ligne visible. Après avoir confirmé que vous en êtes toujours membre, rouvrez l’espace avant de tenter d’accorder un accès.

## Résultat attendu

La liste reflète une attribution ou une révocation terminée. L’utilisateur invité reçoit un accès chiffré au moyen de ses propres clés. Un compte révoqué perd tout accès ultérieur à l’espace après une rotation réussie des clés, tandis que les copies exportées précédemment restent hors du contrôle de dosya.

## Guides associés

- [Comprendre Vault](/files/vault-overview)
- [Récupérer Vault](/files/vault-recovery)
