---
{
  "articleId": "hc-workspace-role-file-access",
  "locale": "fr",
  "revision": 1,
  "title": "Accorder l’accès aux fichiers dans un rôle personnalisé",
  "summary": "Réglez les droits des fichiers, dossiers et pages d’un rôle personnalisé. Testez la navigation, l’importation, le téléchargement, le renommage et la suppression sans accès superflu.",
  "category": "workspaces",
  "articleSlug": "workspace-role-file-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 14/10/2026 à partir des fichiers apps/web/src/pages/role-create.tsx, apps/api/src/lib/permissions.ts, apps/web/src/hooks/use-files-listing.ts, packages/test-harness/tests/files.int.test.ts et packages/test-harness/tests/folders-crud.int.test.ts. Aucun rôle modifié en production.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "accès aux fichiers par rôle d’espace de travail",
    "rôles personnalisés des espaces de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "7fd63c9b6e5d00a380a55d8add2f2a1e8c9677271d6acc0f377c8616763a727b"
}
---
L’accès aux fichiers combine accès aux pages et droits d’action. **Accéder aux fichiers** ouvre la vue des fichiers, sans autoriser automatiquement l’importation, le téléchargement, le renommage, la création de dossiers ou la suppression.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" alt="Quatre étapes : accès aux pages, opérations distinctes sur fichiers et dossiers, suppression de ses fichiers ou de tous, puis test d’une action interdite." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Accordez explicitement l’accès à la page des fichiers et le droit d’effectuer chaque opération requise. Testez ensuite les limites des actions destructrices sur du contenu jetable. <a class="workflow-map-full" href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- L’éditeur doit avoir **Gérer les rôles** et ne peut activer que les droits qu’il détient.
- Utilisez un membre de test et une arborescence de fichiers jetable. Ancrages de dossier, éléments masqués, verrous et conditions du rôle restent applicables.
- Distinguez délibérément **Supprimer ses propres fichiers** de **Supprimer n’importe quel fichier**.

## Étapes

1. Ouvrez le rôle personnalisé dans **Modifier un rôle sur mesure**, puis descendez jusqu’à **Fichiers**, **Dossiers** et **Accès aux pages**.
2. Activez **Accéder aux fichiers** si le membre doit parcourir la page des fichiers.
3. Choisissez parmi **Importer des fichiers**, **Télécharger des fichiers**, **Renommer des fichiers**, **Créer des dossiers** et **Renommer des dossiers** selon le travail requis.
4. Activez **Supprimer ses propres fichiers** uniquement pour le contenu créé par le membre, ou **Supprimer n’importe quel fichier** pour une personne de confiance chargée du nettoyage.
5. Choisissez **Enregistrer**, attendez **Rôle mis à jour**, puis rechargez la session du membre de test après convergence des caches.
6. Testez la navigation et chaque opération prévue, puis une action interdite sur du contenu jetable pour vérifier le refus.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Référence « Accès aux fichiers dans un rôle personnalisé » : éditeur de rôles dosya avec droits de l’espace de travail avant attribution." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Référence « Accès aux fichiers dans un rôle personnalisé » : éditeur de rôles dosya avec droits de l’espace de travail avant attribution. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Contrôles indépendants

**Accéder aux importations** régit séparément la page d’importation. **Verrouiller des fichiers et dossiers** et **Masquer des fichiers et dossiers** sont des droits administratifs, non inclus dans la navigation des fichiers. L’accès aux protocoles exige aussi **Utiliser WebDAV**, **Utiliser la passerelle S3** ou **Accès SFTP**.

Modifier le rôle commun touche tous ses titulaires actuels. Retirer un droit n’annule pas les importations, renommages, partages ou mises à la corbeille déjà effectués.

## Résultat attendu

Le membre ne peut ouvrir que les pages prévues et réaliser les opérations choisies sur les fichiers et dossiers. Les commandes destructrices ou administratives restent absentes ou refusées.

## Dépannage

**Fichiers est indisponible.** Activez **Accéder aux fichiers** en plus des droits d’action nécessaires.

**Refus malgré Importer des fichiers.** Vérifiez **Accéder aux importations** pour le web, le quota de l’espace de travail, les règles de fichiers, limites du rôle et périmètre de dossier.

**Suppression limitée.** **Supprimer ses propres fichiers** dépend de l’auteur de l’importation. Réservez **Supprimer n’importe quel fichier** aux suppressions plus larges.

## Guides associés

- [Comprendre les rôles](/workspaces/roles)
- [Changer le rôle d’un membre](/workspaces/workspace-change-role)
