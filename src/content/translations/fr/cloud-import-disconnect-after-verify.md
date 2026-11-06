---
{
  "articleId": "hc-cloud-import-disconnect-after-verify",
  "locale": "fr",
  "revision": 1,
  "title": "Déconnectez un compte cloud après vérification",
  "summary": "Vérifiez le résultat importé avant de retirer l’accès au fournisseur, puis déconnectez le compte en conservant les copies dosya terminées et l’espace de stockage qu’elles occupent.",
  "category": "integrations",
  "articleSlug": "cloud-import-disconnect-after-verify",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/api/src/pages/api/cloud/accounts/[id].ts, apps/api/migrations/0148_control_plane_fks_to_object_tables.sql. Le comportement en production du guide « Déconnectez un compte cloud après vérification » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "déconnexion d’importation cloud après vérification",
    "vérification du résultat d’importation cloud",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "24daef95b7f68269f789b8eadabed262a3eb9108bb0c219c8c16a710634c021c"
}
---
Déconnectez seulement après la notification finale de la tâche et l’ouverture de résultats représentatifs. Supprimer un compte connecté efface aussi en cascade les enregistrements de ses importations cloud. Vous perdez donc la trace côté serveur et tout travail inachevé.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : attendre le résultat final de l’importation sans déconnecter un transfert actif, vérifier les noms de dossiers, les nombres d’éléments et un fichier, retrouver l’adresse e-mail exacte du fournisseur dans les Paramètres, puis rouvrir la copie dosya vérifiée après retrait du compte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma commence par « Attendre un résultat final d’importation, sans déconnecter un transfert actif » et se termine par « Rouvrir la copie dosya vérifiée après retrait du compte ». <a class="workflow-map-full" href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Attendez **Importation terminée**, **Importation impossible** ou **Importation annulée**. Ne déconnectez pas si la carte affiche encore **Préparation de l’importation** ou **Fichiers en cours d’importation**.
2. Ouvrez la racine de l’espace de travail d’importation cloud. Comparez les dossiers de premier niveau, les noms de fichiers et le contenu d’un fichier à leurs équivalents chez le fournisseur.
3. Résolvez les omissions, les échecs dus aux noms en doublon et les refus liés aux règles avant de retirer le compte nécessaire pour les parcourir à nouveau.
4. Ouvrez **Paramètres → Intégrations**, repérez le groupe fournisseur et vérifiez l’adresse e-mail exacte utilisée par l’importation.
5. Choisissez **Déconnecter** sur cette ligne et attendez **Compte déconnecté — Le compte a été retiré.**
6. Revenez dans Fichiers et rouvrez l’échantillon vérifié, pour confirmer que la copie dosya reste indépendante de la connexion fournisseur.

Une déconnexion volontaire supprime le compte et les jetons enregistrés dans dosya sans notification de déconnexion involontaire. Elle ne supprime pas les fichiers terminés, ne libère pas leur stockage et ne retire pas l’autorisation de l’application dans le tableau de bord de sécurité du fournisseur. Reconnectez le compte si une autre importation devient nécessaire.

## Résultat attendu

L’adresse e-mail choisie disparaît de **Comptes connectés**. Cette ligne ne permet plus de parcourir le fournisseur, mais les fichiers dosya terminés restent lisibles. L’historique des anciennes tâches d’importation n’est plus disponible après suppression de la ligne du compte.

## Guides associés

- [Suivez la progression d’importation](/integrations/import-progress)
- [Vérifiez la structure des dossiers](/integrations/cloud-import-verify-folders)