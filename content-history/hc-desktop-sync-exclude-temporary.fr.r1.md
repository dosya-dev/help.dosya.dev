---
{
  "articleId": "hc-desktop-sync-exclude-temporary",
  "locale": "fr",
  "revision": 1,
  "title": "Exclure les fichiers temporaires de la synchronisation sur ordinateur",
  "summary": "Excluez caches, fichiers de compilation, journaux et chemins temporaires à la création d’une paire de synchronisation, avec les exclusions imposées et les contraintes de recréation.",
  "category": "desktop",
  "articleSlug": "desktop-sync-exclude-temporary",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale effectuée à l’aide de apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/ignore-rules.ts, apps/desktop/src/main/sync/ignore-rules.test.ts, apps/desktop/src/main/sync/ipc-handlers.ts et apps/desktop/src/main/sync/index.ts. Aucune configuration de paire en production n’a été modifiée.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "synchronisation sur ordinateur exclure fichiers temporaires",
    "planification de la synchronisation sur ordinateur",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "93595c164dadf0641f9e93d7e7ee119f528ebf07b60ffeab22924c66f346393d"
}
---
L’application de bureau ne permet de définir les exclusions qu’à la création d’une paire de synchronisation. Aucun éditeur n’est disponible pour les paires existantes : pour changer leurs motifs, retirez la paire, puis recréez-la.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" alt="Quatre panneaux : ouverture d’Advanced, examen des exclusions fournies, ajout d’un motif ciblé pris en charge, puis retrait et recréation d’une paire existante." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Définissez précisément les règles d’exclusion des fichiers temporaires avant de démarrer la synchronisation. Modifier une paire existante supprime sa configuration enregistrée et l’état de son index. <a class="workflow-map-full" href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de commencer**

- Identifiez précisément le cache, le fichier de compilation, le journal ou l’élément temporaire à exclure. Vérifiez qu’il ne contient aucune donnée source à conserver dans le cloud.
- Retirer une paire existante supprime son index local de synchronisation et son état de conflit, mais ne supprime ni le dossier local ni les fichiers cloud.

## Étapes

1. Choisissez **Sync > Add sync folder**, les dossiers cloud et local, puis le mode de synchronisation. Passez à **Avancé**.
2. Examinez **Fichiers et dossiers exclus** avant tout ajout. Les valeurs par défaut couvrent déjà `node_modules`, `.git`, `.env`, `*.log`, `*.part` et des chemins système ancrés.
3. Saisissez le motif pris en charge le plus ciblé, puis choisissez **Ajouter**. Utilisez un nom exact, un suffixe tel que `*.log`, un préfixe finissant par `*` ou un chemin absolu ancré tel que `/bin`. Ne supposez pas que tous les motifs génériques fonctionnent.
4. Retirez les exclusions par défaut des éléments à synchroniser, ou choisissez **Rétablir les valeurs par défaut** pour rétablir la liste fournie. `/proc`, `/sys`, `/dev` et `/run` restent exclus quels que soient les choix visibles.
5. Choisissez **Commencer la synchronisation**. Les fichiers internes `.dosya-sync-`, les fichiers de verrouillage Office/LibreOffice, les sauvegardes d’éditeur finissant par `~` et les métadonnées AppleDouble restent des exclusions techniques non modifiables dans la liste.
6. Pour une paire existante, choisissez **Retirer** dans son menu, puis recréez-la avec la liste corrigée dans Avancé. Le retrait supprime aussitôt sa configuration et l’état de son index. Prévoyez une nouvelle analyse après recréation.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Page du mode de synchronisation sur ordinateur, avant le choix dans Advanced des éléments temporaires à exclure de la nouvelle paire." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Choisissez d’abord le comportement des transferts, puis terminez la création de la paire avec sa liste exacte d’exclusions. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La nouvelle paire enregistre les motifs d’exclusion choisis et ignore les éléments correspondants lors de l’analyse et de la surveillance. L’interface affiche **Dossier de synchronisation ajouté** une fois la paire créée.

Aucune action Save ni aucun éditeur de motifs n’est disponible pour une paire existante. Son retrait laisse les fichiers locaux et cloud intacts, mais son ancien index local, son état de file d’attente et ses conflits ne peuvent pas être récupérés depuis l’enregistrement de la paire.

## Guides associés

- [Modes de synchronisation](/desktop/sync-modes)
- [Configurer un dossier de synchronisation](/desktop/sync-folder)
