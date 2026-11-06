---
{
  "articleId": "hc-folder-choose-lock-or-restriction",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir entre un verrou et une restriction de rôle",
  "summary": "Choisissez un mot de passe de dossier, la lecture seule, un rôle d’espace ou une racine attribuée selon les personnes qui doivent accéder au contenu et les actions autorisées.",
  "category": "files",
  "articleSlug": "folder-choose-lock-or-restriction",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/web/src/components/lock-modal.tsx, apps/web/src/pages/teams.tsx, apps/web/src/pages/role-create.tsx et apps/api/src/lib/folder-lock-gate.unit.test.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication. Contrôle ciblé du code le 2026-10-23 : filesBlockedByFolderLock et blockedDownloadFileIds dans apps/api/src/lib/workspace-do/repo/gates.ts, plus apps/api/src/lib/download-guard.ts : les parcours de parents évaluent tous les ancêtres verrouillés applicables, pas seulement le plus proche. Date de revue de l’article complet conservée ; aucun changement d’accès en production.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "choisir verrou ou restriction de dossier",
    "détails de protection et d’accès des dossiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "637f103cdab2bbcda2b9a15f3e194d8a49a1e2d6adc84a50f10522d1e8afd834"
}
---
Le verrou de dossier, le rôle d’espace et la racine attribuée répondent à des problèmes d’accès différents. Décidez de la limite nécessaire avant de modifier un dossier actif.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" alt="Schéma de décision clair : identifier le dossier, choisir la limite d’accès, tester avec un membre et confirmer la règle enregistrée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma distingue le chemin du dossier, le contrôle d’accès, le test avec un membre et la vérification de la règle enregistrée, sans masquer les instructions dans des cartes tronquées. <a class="workflow-map-full" href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Choisissez la bonne limite**

- **Lecture seule** est un mode de verrouillage de dossier. Les membres autorisés peuvent parcourir et prévisualiser l’arborescence, mais les téléchargements sont bloqués. Aucun mot de passe n’est demandé.
- **Mot de passe** verrouille complètement l’arborescence. Les membres ne peuvent pas parcourir son contenu, y ajouter des éléments ou utiliser les liens existants avant déverrouillage. Un déverrouillage réussi dure une heure pour cet utilisateur.
- Un **rôle d’espace de travail** accorde des droits comme importer, télécharger, déplacer, masquer ou verrouiller dans l’espace. Il ne déverrouille pas à lui seul un dossier protégé par mot de passe.
- Un **dossier racine attribué** limite le membre à une sous-arborescence. Il détermine la partie de l’espace accessible ; les verrous internes s’appliquent toujours.

Ces contrôles se combinent. Un contributeur peut être limité à Client A, ne pas avoir le droit de télécharger selon son rôle et rencontrer encore un mot de passe sur Client A/Legal.

## Étapes

1. Identifiez les personnes concernées et la plus petite sous-arborescence de dossiers nécessaire. Ne testez pas avec un propriétaire : ses droits élevés peuvent masquer l’expérience du membre.
2. Pour autoriser l’aperçu à tous ceux qui atteignent le dossier sans téléchargement, ouvrez son menu, choisissez l’action de verrouillage, puis **Lecture seule** et appliquez.
3. Pour fermer l’arborescence jusqu’à saisie d’un secret, choisissez **Mot de passe**, saisissez au moins huit caractères hors espaces de début et de fin, puis enregistrez. Les espaces internes comptent.
4. Si la règle porte sur les droits ou une limite permanente d’un membre, changez plutôt son rôle ou sa racine attribuée dans les paramètres de l’espace. Seuls les administrateurs autorisés à gérer les membres et les rôles doivent le faire.
5. Connectez-vous comme membre représentatif. Testez l’affichage du dossier, l’aperçu d’un fichier, son téléchargement, l’importation dans le dossier et l’ouverture des liens de partage existants utiles.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Exemple de verrou de fichier dosya pour Launch review.pdf : choix Déverrouillé, Lecture seule et Mot de passe." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Cet exemple de fichier montre les trois modes aussi proposés aux dossiers ; les descriptions pour les dossiers indiquent que le mode choisi s’applique à toute la sous-arborescence du dossier. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Interactions importantes**

Un enfant **Déverrouillé** ne supplante pas un parent verrouillé. Chaque ancêtre protégé applicable continue de contrôler l’action ; déverrouiller ou retirer un verrou plus proche ne contourne pas une restriction parente restante. Retirer un verrou ne retire ni le masquage, ni les droits de rôle, ni la racine attribuée. Le partage ne réutilise pas le jeton personnel d’une heure ; les arborescences en verrouillage complet ou lecture seule sont exclues de la synchronisation.

Changer l’accès peut exposer ou bloquer immédiatement toute une arborescence. Notez le paramètre d’origine et testez sur des fichiers non sensibles avant l’application à un dossier de production.

## Résultat attendu

Le contrôle choisi correspond au périmètre voulu : un verrou protège une arborescence, un rôle définit les actions de l’espace, une racine attribuée limite l’arborescence accessible au membre. Le membre test retrouve la même limite après actualisation et nouvelle connexion.

## Guides associés

- [Verrouiller un dossier](/files/lock-folder)
- [Comprendre les restrictions héritées des dossiers](/files/folder-restriction-inheritance)
