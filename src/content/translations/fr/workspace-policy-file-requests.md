---
{
  "articleId": "hc-workspace-policy-file-requests",
  "locale": "fr",
  "revision": 1,
  "title": "Examiner les contrôles des demandes de fichiers de l’espace de travail",
  "summary": "Contrôlez l’exposition des demandes de fichiers par les droits des rôles et les limites de chaque demande. Vérifiez dossier, nombre, taille, type et expiration pour les importations des invités.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-file-requests",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérification locale le 14/10/2026 à partir de apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/file-requests/index.ts et packages/test-harness/tests/file-requests.int.test.ts. Aucune demande de production créée.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "politique de demandes de fichiers d’espace de travail",
    "application des politiques d’espace de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "0b5541eeb69b6b77186a7008c5e27607b0148581e9bba5805475db24c7b1b82a"
}
---
dosya n’a pas d’interrupteur désactivant toutes les demandes de fichiers d’un espace de travail. Contrôlez ce canal d’importation public par les droits des rôles, le périmètre de destination et les limites de chaque demande.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" alt="Politique de demandes de fichiers en quatre étapes : droits des rôles, destination sûre et limitée, protections par demande, vérification de l’importation autorisée puis révocation." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Accordez les droits minimaux et fixez des limites explicites. Les nombres de fichiers négatifs ou non entiers sont refusés avant le test de l’URL publique jetable. <a class="workflow-map-full" href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Créer une demande exige **Importer** : son URL délègue des droits d’importation à des invités non authentifiés.
- Lister les demandes exige **Voir ses propres liens partagés** ou **Voir tous les liens partagés**. La restriction à un dossier filtre aussi les destinations visibles.
- Utilisez une destination jetable hors de Vault et de tout dossier entièrement verrouillé.

## Étapes

1. Ouvrez l’éditeur de rôles personnalisés. Décidez quels rôles peuvent détenir **Importer** et examiner leurs propres partages ou tous les partages.
2. Enregistrez le rôle aux droits minimaux, puis rechargez la session d’un membre de test qui le détient.
3. Ouvrez **Demandes de fichiers** et créez une demande jetable vers un dossier actif dans le périmètre du membre.
4. Fixez un titre clair et, au besoin, l’expiration, le maximum de fichiers, leur taille maximale, les extensions autorisées, le mot de passe et les adresses des destinataires.
5. Ouvrez l’URL obtenue destinée aux invités en navigation privée. Importez un échantillon autorisé et un autre conçu pour dépasser une limite choisie.
6. Vérifiez que seule l’importation autorisée apparaît dans la destination, puis révoquez la demande pour que son URL publique n’accepte plus de fichiers.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Illustration des contrôles des demandes de fichiers : politiques de partage, de sécurité et d’actions des membres dans un espace de travail dosya." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Illustration des contrôles des demandes de fichiers : politiques de partage, de sécurité et d’actions des membres dans un espace de travail dosya. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Limites appliquées

Un mot de passe doit compter au moins huit caractères. Expirations ou tailles négatives et nombres de fichiers négatifs ou non entiers sont refusés. Jusqu’à 100 adresses de destinataires valides sont traitées. Les adresses de service réservées sont rejetées, sans être ignorées silencieusement.

Une demande refuse une destination absente, hors espace, masquée, dans Vault ou totalement verrouillée. Un créateur limité à un dossier reste dans sa sous-arborescence. Les importations des invités subissent les contrôles d’extension, taille de fichier, stockage, simultanéité et verrouillage de l’espace.

## Résultat attendu

Le membre autorisé ne peut créer et voir que les demandes prévues. Le fichier valide de l’invité arrive dans la sous-arborescence choisie, l’échantillon invalide est refusé et la révocation ferme l’URL.

## Dépannage

**You don’t have upload permission in this workspace.** Ajoutez **Importer** seulement si le rôle doit déléguer des importations aux invités.

**Destination folder not found** ou **folder_locked.** Choisissez une destination visible et active hors de Vault et non entièrement verrouillée.

**La liste des demandes du membre est vide.** Il n’a ni **Voir ses propres liens partagés** ni **Voir tous les liens partagés**, ou son périmètre de dossiers exclut ces destinations.

## Guides connexes

- [Définir les politiques d’espace de travail](/workspaces/policies)
- [Choisir les rôles](/workspaces/roles)
