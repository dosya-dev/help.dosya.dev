---
{
  "articleId": "hc-map-filter-files",
  "locale": "fr",
  "revision": 1,
  "title": "Filtrer les fichiers sur la carte",
  "summary": "Filtrez la carte web par dossier, par dates UTC (bornes incluses) ou par positions approximatives, sans changer les métadonnées des fichiers ni la liste principale de Fichiers.",
  "category": "files",
  "articleSlug": "map-filter-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code vérifié localement le 2026-10-14 dans apps/web/src/components/map-filter-panel.tsx, apps/web/src/pages/map.tsx, apps/api/src/pages/api/map/pins.ts et apps/api/src/lib/location/origin.ts. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "filtrer les fichiers sur la carte",
    "processus de carte photo",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "983869d7744a6da7e03d75bffc408b90b290186cbe95b6d35a8f77461bbffbc3"
}
---
La carte web peut limiter les repères par dossier et date, puis inclure ou masquer séparément les positions approximatives. Ces filtres ne changent que la réponse de la carte, pas les fichiers ni la page **Fichiers**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" alt="Schéma en quatre étapes, thème clair : Carte, filtre de date compatible, vérification des repères correspondants et actualisation." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma du processus montre comment ouvrir Carte, choisir un filtre de date compatible, vérifier les changements de repères et rouvrir la vue. <a class="workflow-map-full" href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Fonctionnement des filtres**

Il faut avoir accès à la page des fichiers, sinon l’API renvoie **You don't have access to the files page**. Un membre limité à un dossier attribué ne peut filtrer que dans sa sous-arborescence accessible. Choisir un dossier inclut ses descendants. **De** et **À** sont des bornes inclusives de journées UTC, dont les limites peuvent différer du minuit local.

## Étapes

1. Ouvrez **Carte** dans l’application web et notez les compteurs actuels : **Par GPS**, **Positions approximatives** et **En attente d’analyse** s’il est présent.
2. Choisissez **Tous les dossiers** pour ouvrir **Filtrer la carte par dossier**. Choisissez un dossier autorisé puis **Appliquer le dossier**. Le filtre inclut les dossiers descendants.
3. Renseignez **De** ou **À** si nécessaire. Utilisez les deux pour une période délimitée ; le serveur évalue les dates incluses en UTC.
4. Désactivez **Afficher les positions approximatives** pour ne voir que les coordonnées GPS intégrées. L’origine d’importation est approximative et peut identifier un VPN ou une passerelle plutôt que le lieu de prise de vue.
5. Attendez la réponse actualisée de la carte, sans mise en cache, puis vérifiez le nombre de repères pour le dossier et la période voulus.


**Effacez les filtres et diagnostiquez les problèmes**

**Effacer** réinitialise le dossier et les champs De et À. Il ne réinitialise pas **Afficher les positions approximatives** : vérifiez ce réglage séparément. Si toutes les positions sont approximatives et le réglage désactivé, la carte affiche **Aucune épingle à afficher** et **Les positions de tous les éléments sont approximatives. Activez l’option ci-dessus pour les afficher.**

Les repères de fichiers supprimés, masqués ou verrouillés sont omis. Ceux des dossiers ont leurs propres règles de visibilité et ne prouvent pas que tous les fichiers descendants sont lisibles. Une analyse en attente peut afficher temporairement **Aucun fichier ni dossier associé à un lieu pour l’instant** avec **Analyse de vos fichiers pour les géolocaliser…**. Les filtres sont réversibles ; ils ne changent ni coordonnées, ni dates de prise de vue, ni appartenance au dossier, ni octets stockés.

## Résultat attendu

La carte web ne montre que les repères de la sous-arborescence accessible et de la période UTC inclusive choisies, en incluant ou non les positions approximatives selon leur réglage séparé.

## Guides associés

- [Explorer les fichiers sur la carte](/files/file-map)
- [Prévisualiser les fichiers](/files/preview-files)
