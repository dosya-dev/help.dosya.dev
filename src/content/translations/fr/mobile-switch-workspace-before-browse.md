---
{
  "articleId": "hc-mobile-switch-workspace-before-browse",
  "locale": "fr",
  "revision": 1,
  "title": "Changer d’espace de travail mobile avant de parcourir les fichiers",
  "summary": "Changez le contexte de Fichiers, repérez destinations de sauvegarde et rôles restreints, puis comprenez le chargement des requêtes propres à l’espace choisi.",
  "category": "files",
  "articleSlug": "mobile-switch-workspace-before-browse",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/WorkspaceSwitchSplash.tsx, apps/mobile/src/files/WorkspaceHeader.tsx, apps/mobile/src/files/workspaceStore.ts et apps/mobile/src/files/hooks.ts. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "changer d’espace mobile avant navigation",
    "navigation et recherche mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "f25a7d0de798cc454d8877a5868bdc3459cb0758c1535e825b806c61dfb334fa"
}
---
Le nom d’espace en haut de dosya détermine le contexte de Fichiers, Recherche, Sauvegarde et Paramètres. Changez d’espace avant navigation pour que recherches et actions visent l’espace de travail voulu.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" alt="Processus de changement d’espace mobile : ouvrir Espaces de travail, choisir la destination, vérifier nom et racine Fichiers, puis l’en-tête avant toute action." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de changement d’espace mobile : ouvrez Espaces de travail, choisissez la destination, vérifiez nom et racine Fichiers, puis l’en-tête avant toute action sur un fichier. <a class="workflow-map-full" href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le panneau s’intitule **Espaces de travail**. Une coche indique l’espace actif, un bouclier une destination de sauvegarde configurée, et une destination en cours peut afficher **Sauvegarde…**. Les espaces avec stockage affichent l’espace libre. Pour un membre restreint, l’en-tête nomme aussi rôle et dossier racine.

## Étapes

1. Touchez le nom d’espace actuel dans l’en-tête pour ouvrir **Espaces de travail**.
2. Comparez noms, coche active, rôle ou dossier racine, bouclier de sauvegarde et stockage disponible.
3. Touchez l’espace contenant les fichiers voulus ; toucher la ligne déjà active ne fait rien.
4. Attendez l’écran **Changement d’espace de travail…**, affiché deux secondes fixes pendant que les vues sélectionnent et chargent les requêtes liées au nouvel ID d’espace.
5. Confirmez le nom choisi dans l’en-tête et inspectez Fichiers à la racine.
6. Avant importation, suppression, partage ou recherche, revérifiez l’en-tête : ces actions utilisent l’espace actif.

Le changement met immédiatement à jour `activeId` et le conserve dans le stockage sécurisé. Les vues sélectionnent les clés de requête contenant le nouvel ID et chargent l’espace au besoin. Les entrées du précédent peuvent rester en cache, sans être la liste active. Un membre dont le rôle est restreint à un dossier peut arriver à sa racine nommée plutôt qu’à la racine globale. Changer d’espace ne déplace aucun fichier, ne modifie ni adhésion ni espaces destinataires des sauvegardes mobiles.

## Résultat attendu

Après la transition de deux secondes, en-tête et liste appartiennent à l’espace choisi. Les fichiers restent à leur place ; navigation et recherche utilisent le nouvel espace actif selon votre rôle et les limites de dossier racine qui s’y appliquent.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Changer de compte mobile](/account/mobile-switch-account)
