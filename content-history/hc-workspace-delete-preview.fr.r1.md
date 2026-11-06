---
{
  "articleId": "hc-workspace-delete-preview",
  "locale": "fr",
  "revision": 1,
  "title": "Prévisualiser les effets de la suppression d’un espace de travail",
  "summary": "Vérifiez les décomptes et blocages avant de demander le code par e-mail valable 15 minutes, pour éviter de supprimer irréversiblement un espace de travail par erreur.",
  "category": "workspaces",
  "articleSlug": "workspace-delete-preview",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 2026-10-14 dans apps/web/src/components/delete-workspace-dialog.tsx, apps/api/src/pages/api/workspaces/[id]/delete-preview.ts, delete-request.ts, index.ts, workspace-operations/service.ts et les tests de suppression. Rien n’a été supprimé en production.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "aperçu de suppression d’espace de travail",
    "tableau de bord et membres d’espace de travail",
    "supprimer un espace de travail de stockage cloud",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "f69cf57662db5f5e6987f22d611a3e4b1d0b6675a553d05e36e5305c8d339226"
}
---
L’aperçu est la première des trois étapes de suppression d’un espace de travail dans dosya. Sans rien supprimer, il compte les données concernées et indique les blocages avant l’envoi de tout code de confirmation.

Seul le propriétaire de l’espace de travail peut ouvrir ce processus. Un Admin ou un membre au rôle personnalisé ne peut le supprimer, même avec les droits des paramètres. Prévisualiser puis annuler ne change rien.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" alt="Aperçu de suppression d’un espace de travail : décomptes, blocages, code envoyé par e-mail et confirmation par le nom exact." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Arrêtez-vous à l’examen pour vérifier fichiers, stockage, dossiers et personnes. **Annuler** ferme la boîte de dialogue sans émettre de code ni supprimer de contenu. <a class="workflow-map-full" href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Ce que l’aperçu compte

- **Fichiers supprimés définitivement** comprend les fichiers actifs et ceux encore dans la corbeille.
- **Stockage libéré** est leur total en octets, exprimé dans une unité lisible.
- **Dossiers supprimés** comprend l’arborescence de dossiers de l’espace de travail supprimée en cascade.
- **Membres de l’équipe perdant l’accès** compte les autres membres, sans le propriétaire qui a ouvert la boîte de dialogue.
- Les liens de partage, demandes de fichiers, commentaires et historiques de versions liés à l’espace sont aussi supprimés.

La suppression est bloquée s’il reste un autre membre ou s’il s’agit du dernier espace de travail du propriétaire. L’aperçu traduit **has_members** par une demande de retrait des membres ou de transfert de propriété, et **last_workspace** par l’obligation de créer d’abord un autre espace de travail.

## Étapes

1. Passez à l’espace de travail exact à examiner, puis ouvrez **Paramètres → Actions sensibles**.
2. Choisissez **Supprimer** à côté de **Supprimer l’espace de travail**. N’utilisez pas **Quitter l’espace de travail** ou **Transférer la propriété** à la place : leurs effets diffèrent.
3. Attendez la fin de **Décompte des éléments à supprimer…**. Si l’aperçu échoue, suivez l’erreur affichée et rechargez-le, sans vous fier à votre mémoire.
4. Comparez nom de l’espace, nombre de fichiers, total en octets, nombre de dossiers et d’autres membres à votre inventaire. Ces totaux incluent la corbeille.
5. Lisez chaque blocage rouge. **Continuer** reste désactivé jusqu’au chargement de l’aperçu et à la levée de tous les blocages.
6. Choisissez **Annuler** pour un simple examen des effets. Aucun code par e-mail n’est créé et l’espace reste accessible.
7. Pour supprimer l’espace, exportez ou copiez d’abord tout ce qui doit être conservé et vérifiez les octets à destination. Retirez les autres membres et créez un autre espace dont vous êtes propriétaire si c’est le dernier.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Page Équipe de l’espace de travail pour repérer chaque autre membre empêchant sa suppression par le propriétaire." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Utilisez Équipe pour lever le blocage **autres membres** avant de revenir à Actions sensibles. Après transfert de propriété, l’ancien propriétaire ne peut plus supprimer cet espace de travail. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Si vous poursuivez après l’aperçu

1. **Continuer** demande l’envoi d’un code à six chiffres à l’adresse e-mail du compte propriétaire. Le message nomme l’espace de travail et reprend les nombres de fichiers et de membres et la taille.
2. **Validité et limites de renvoi :** le code expire après 15 minutes. Il faut attendre 60 secondes entre deux demandes, dans la limite de cinq demandes de code de suppression par heure. Toute nouvelle demande invalide tout ancien code non utilisé.
3. Saisir les six chiffres mène au contrôle du nom. Le serveur ne valide le code qu’à l’envoi de **Supprimer définitivement**.
4. Tapez le nom exact de l’espace. Une différence renvoie **The workspace name you typed does not match.** sans consommer de tentative de code.
5. **Limite d’essais :** chaque envoi de six chiffres consomme un essai avant comparaison. Le cinquième invalide le jeton et est refusé même si sa valeur est correcte. Demandez ensuite un nouveau code.
6. **Supprimer définitivement** lance la suppression logique. L’espace devient aussitôt indisponible. Le nettoyage des objets peut continuer en arrière-plan ; l’interface affiche alors **Suppression de l’espace de travail lancée**.

L’action est irréversible. Ni le propriétaire ni l’assistance dosya.dev ne peuvent restaurer fichiers, dossiers, corbeille, versions, partages, demandes de fichiers, commentaires ou adhésions. Les preuves d’audit sont conservées séparément pour préserver l’intégrité des investigations.

## Résolvez les blocages et erreurs

**Cet espace de travail compte encore d’autres membres.** Retirez chaque membre non propriétaire ou transférez la propriété et laissez le nouveau propriétaire décider. Le serveur revérifie ce point juste avant la suppression.

**C’est votre seul espace de travail. Créez-en d’abord un autre.** Créez un espace distinct dont vous êtes propriétaire. Être membre de l’espace d’un tiers ne satisfait pas cette obligation.

**A code was just sent. Check your inbox, or wait a minute to request another.** Utilisez le dernier message ou attendez 60 secondes. Chaque nouvelle demande invalide les codes précédents.

**Your confirmation code has expired. Request a new one.** Revenez à l’étape de vérification et demandez un nouveau code après le délai d’attente.

**Workspace ownership or membership changed. Review the workspace and try again.** Le contrôle atomique de suppression a détecté une modification concurrente. Fermez la boîte de dialogue, rechargez l’aperçu et revérifiez les décomptes.

**Failed to delete workspace. Please try again.** Le lot de suppression n’a pas abouti. Rechargez le compte : une nouvelle tentative renvoie le reçu existant, en attente ou terminé, sans lancer une seconde suppression.

## Résultat attendu

Pour un simple aperçu, fermer la boîte de dialogue laisse l’espace de travail et chaque ressource comptée intacts. Si le propriétaire valide toutes les étapes, l’espace devient inaccessible et ses données irrécupérables. Le nettoyage en arrière-plan peut finir après acceptation de la demande.

## Guides associés

- [Rôles d’espace de travail](/workspaces/roles)
- [Inviter des membres dans l’équipe](/workspaces/invite-team)
