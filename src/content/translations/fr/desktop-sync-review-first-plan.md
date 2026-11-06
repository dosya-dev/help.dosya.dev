---
{
  "articleId": "hc-desktop-sync-review-first-plan",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifiez le plan de première synchronisation sur ordinateur",
  "summary": "Vérifiez les dossiers, le mode, les conflits, les exclusions et l’estimation des gros dossiers avant de démarrer. dosya ne propose pas de simulation listant les opérations prévues.",
  "category": "desktop",
  "articleSlug": "desktop-sync-review-first-plan",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-15 : apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/folder-estimate.ts et apps/desktop/src/main/sync/planner.ts. L’assistant de la version en production n’a pas été réexécuté.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "ordinateur synchronisation vérification premier plan",
    "Planification de la synchronisation sur ordinateur",
    "Aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 6,
  "sourceHash": "f4162c94e71b965f3f206e55bfd12db0a064716ac47a38612e9c5f78f7a3670f"
}
---
dosya n’a pas d’écran de simulation listant chaque importation, téléchargement, conflit ou suppression prévus. Pour vérifier sans risque, utilisez l’assistant **Ajouter un dossier à synchroniser**, puis effectuez un premier transfert limité et contrôlé.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" alt="Première synchronisation en quatre étapes : confirmer les deux chemins de dossiers, reformuler les règles de suppression du mode, vérifier les exclusions, puis examiner les premières opérations dans Activité." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirmez les chemins, les règles de suppression et les exclusions avant de lancer les opérations avec **Commencer la synchronisation**, puis examinez les premières opérations dans **Activité**. <a class="workflow-map-full" href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Sauvegardez vos données locales et utilisez une destination cloud dont vous connaissez le contenu. Préparez un petit dossier test si la paire complète risque d’entraîner des transferts ou suppressions coûteux.

Le nombre estimé de fichiers et dossiers est indicatif, sans estimation en octets. dosya avertit dès 50 000 fichiers ou si l’analyse est tronquée, puis exige **Synchroniser quand même**. L’estimation s’arrête après 200 000 entrées ou cinq secondes, ignore les liens symboliques et ne compte pas les dossiers illisibles. Les nombres affichés peuvent donc être incomplets.

## Étapes

1. Dans **Ajouter un dossier à synchroniser**, vérifiez les chemins exacts de **Dossier dans le cloud** et **Dossier local**, et si le choix cloud est **Racine (tout l’espace de travail)**.
2. Choisissez un mode et reformulez sa règle de suppression avant de poursuivre : **Synchronisation complète**, **Importer vers le cloud**, **Protéger et importer**, **Télécharger depuis le cloud** ou **Enregistrer sur l’appareil**.
3. Avec **Synchronisation complète**, choisissez **Conserver les deux copies** pour des fichiers indépendants au même chemin, ou **Conserver la dernière modification** seulement si leurs horodatages sont fiables.
4. Vérifiez **Fichiers et dossiers exclus** et excluez par motifs les données générées, secrets, caches ou autres chemins à écarter.
5. Lisez l’estimation des fichiers et dossiers. Si le dossier est gros ou l’analyse tronquée, vérifiez l’arborescence locale avant d’activer **Synchroniser quand même**.
6. Sélectionnez **Commencer la synchronisation** pour le seul périmètre contrôlé, puis examinez les premières opérations réelles dans **Activité** et **Problèmes**.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Illustration du guide de première synchronisation : choix du mode dans dosya sur ordinateur, avec un dossier local et une destination dans l’espace de travail." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Illustration du guide « Vérifiez le plan de première synchronisation sur ordinateur » : choix du mode de synchronisation dans dosya sur ordinateur, avec un dossier local et une destination dans l’espace de travail. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le bouton crée la paire et lance aussitôt les opérations, sans liste intermédiaire à approuver. Seul un échantillon sans valeur permet donc d’observer de façon fiable le mode choisi avant de l’appliquer à des données importantes.

## Résultat attendu

L’échantillon initial respecte le mode choisi, la règle de suppression, la gestion des conflits et les exclusions. **Activité** rend compte des opérations après le démarrage. **Problèmes** signale celles qui nécessitent une intervention.

Si l’estimation paraît trop faible, vérifiez les dossiers inaccessibles et les liens symboliques au lieu de considérer cette estimation comme un inventaire. Annulez l’assistant et choisissez une racine plus restreinte avant tout transfert.

## Guides associés

- [Choisir un mode de synchronisation](/desktop/sync-modes)
- [Définir le dossier synchronisé](/desktop/sync-folder)
