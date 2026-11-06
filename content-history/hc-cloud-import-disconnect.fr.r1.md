---
{
  "articleId": "hc-cloud-import-disconnect",
  "locale": "fr",
  "revision": 1,
  "title": "Déconnectez un compte d’importation cloud",
  "summary": "Retirez un compte cloud lié sans confondre retrait des jetons et annulation des copies. Terminez ou annulez d’abord ses transferts actifs.",
  "category": "integrations",
  "articleSlug": "disconnect-cloud-account",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/api/src/pages/api/cloud/accounts/[id].ts, apps/api/migrations/0148_control_plane_fks_to_object_tables.sql. Le comportement en production du guide « Déconnectez un compte d’importation cloud » n’a pas été testé. Cette révision attend sa publication. Correction ciblée de source vérifiée le 23/10/2026 sur apps/api/src/pages/api/cloud/accounts/[id].ts et apps/api/migrations/0148_control_plane_fks_to_object_tables.sql. Le retrait du compte lié et des tâches/éléments en cascade est explicitement conditionné à la réussite de la déconnexion. La date de revue complète et les captures gardent leur portée initiale. Aucune action en production.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress",
    "hc-import-google-drive",
    "hc-sessions"
  ],
  "keywords": [
    "déconnexion Google Drive",
    "déconnexion OneDrive",
    "déconnexion Dropbox",
    "retrait de compte cloud",
    "révocation d’accès d’importation",
    "comptes connectés",
    "stockage cloud"
  ],
  "sourceRevision": 7,
  "sourceHash": "2586853984daea0c48a1bd3ce9abb6e23ded9390ea8dd67233b5eefe87b03704"
}
---
**Déconnecter** retire immédiatement une identité fournisseur liée, sans fenêtre de confirmation. Les tâches d’importation référencent ce compte avec suppression en cascade. Terminez ou annulez donc le travail actif avant cette action.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" alt="Processus en quatre étapes : chercher une importation active liée à l’adresse e-mail, la terminer ou l’annuler et attendre la notification finale, choisir Déconnecter une fois puis attendre pendant que le contrôle est désactivé, exiger Compte déconnecté et vérifier que la ligne disparaît." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par « Chercher une importation active liée à l’adresse e-mail du compte » et se termine par « Exiger Compte déconnecté et vérifier que la ligne disparaît ». <a class="workflow-map-full" href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Dans **Fichiers** et sur la page du fournisseur, cherchez une carte d’importation active liée à l’adresse e-mail à retirer.
2. Laissez la tâche finir ou choisissez **Annuler** sur sa carte et attendez **Importation annulée**.
3. Ouvrez **Paramètres → Intégrations**, trouvez le groupe Google Drive, OneDrive ou Dropbox et vérifiez l’adresse e-mail entière.
4. Choisissez **Déconnecter** une fois sur la ligne. Pendant la requête, le contrôle est désactivé avec un indicateur de chargement.
5. Exigez la notification **Compte déconnecté** avec **Le compte a été retiré.** et vérifiez la disparition de la ligne.
6. Ouvrez un fichier déjà importé. Si vous voulez aussi révoquer l’autorisation de l’application dosya chez le fournisseur, visitez séparément ses paramètres de sécurité.

Si la suppression échoue, dosya affiche **Impossible de déconnecter le compte** avec le message API ou **Impossible de déconnecter le compte.** Le serveur renvoie **Account not found** pour un identifiant périmé ou appartenant à un autre utilisateur. Après une déconnexion réussie, les fichiers terminés restent des objets dosya ordinaires. Le compte lié, ses lignes de tâches d’importation et les enregistrements d’éléments inachevés sont supprimés.

## Résultat attendu

L’adresse e-mail choisie disparaît des Paramètres et de la page du fournisseur. Les copies existantes restent lisibles. La prochaine importation exige de reconnecter un compte.

## Guides associés

- [Connectez un compte cloud](/integrations/connect-cloud-account)
- [Suivez une importation](/integrations/import-progress)
- [Importez depuis Google Drive](/integrations/google-drive)
- [Vérifiez les sessions dosya actives](/account/sessions)