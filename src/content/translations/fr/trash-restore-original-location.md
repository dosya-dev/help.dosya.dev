---
{
  "articleId": "hc-trash-restore-original-location",
  "locale": "fr",
  "revision": 1,
  "title": "Restaurer un élément à son emplacement d’origine",
  "summary": "Restaurez fichiers et dossiers sous leur parent enregistré, comprenez le repli à la racine de l’espace et résolvez le cas précis du fichier dont le dossier reste supprimé.",
  "category": "files",
  "articleSlug": "trash-restore-original-location",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification avec apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts et apps/api/src/lib/files/purge.ts le 2026-10-14. Le comportement en production n’a pas été interrogé ; cette révision attend sa publication.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "restaurer depuis la corbeille à l’emplacement d’origine",
    "conservation et nettoyage des éléments supprimés",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "27b3742cf1c36e9064f781c08d81febe734fe2491e450e7d53f36b9285d58f59"
}
---
La restauration réactive normalement l’élément sous son parent enregistré. Un dossier peut revenir à la racine de l’espace si son ancien parent n’est plus actif ; un fichier individuel n’utilise pas ce repli.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" alt="Schéma adapté au thème en quatre étapes : sélectionner un élément supprimé, restaurer, lire le message de repli à la racine et vérifier sa destination active." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le processus de restauration montre les règles de destination différentes pour les fichiers et dossiers. <a class="workflow-map-full" href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Supprimé** et identifiez la bonne racine de corbeille. Un enfant inclus dans un dossier supprimé se restaure par ce parent, pas comme racine distincte.
2. Choisissez **Restaurer** sur une ligne, ou sélectionnez plusieurs racines et utilisez **Restaurer** dans la barre groupée.
3. Pour un fichier, attendez **Restauration terminée — « [name] » a été restauré.** Si son dossier parent reste supprimé, restaurez d’abord ce dossier : l’API du fichier renvoie 409 plutôt que de créer une ligne active invisible.
4. Pour un dossier, lisez attentivement le résultat. Si son parent d’origine n’est plus actif, dosya le restaure dans **Dossier racine** et indique explicitement que le dossier d’origine est aussi dans la corbeille.
5. Accédez à la destination indiquée. Un conflit de nom de dossier peut produire un nom numéroté disponible : utilisez celui de la notification.
6. Actualisez une fois si la liste en cache n’a pas changé, puis vérifiez que l’élément s’ouvre et ne figure plus comme entrée racine de Supprimé.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vue Supprimé listant fichiers et dossiers récupérables sous l’avertissement de stockage conservé." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La restauration part de la ligne Supprimé, mais le résultat peut nommer la racine de l’espace ou un dossier renommé pour éviter un conflit. <a href="/screenshots/deleted-items-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Stockage et délai.** Restaurer n’ajoute pas d’octets comptabilisés : la suppression réversible ne les avait pas libérés. L’interface désactive la restauration d’une ligne pendant sa requête pour éviter des tentatives simultanées faussant les comptes.

## Résultat attendu

L’élément redevient actif sous son parent enregistré si possible. Un dossier dont le parent est indisponible apparaît à la racine de l’espace avec un message explicite ; un fichier attend la restauration de son parent supprimé.

## Guides associés

- [Examiner les entrées récupérables de Supprimé](/files/review-deleted-items)
- [Utiliser le processus de restauration habituel](/files/restore-deleted)
