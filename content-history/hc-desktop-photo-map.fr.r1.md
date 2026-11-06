---
{
  "articleId": "hc-desktop-photo-map",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir la carte photo dans l’application de bureau",
  "summary": "Ouvrez la carte de l’espace de travail actif, distinguez les positions GPS et approximatives, gérez les erreurs d’analyse ou du fond cartographique et ouvrez les éléments repérés.",
  "category": "desktop",
  "articleSlug": "desktop-photo-map",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Source locale vérifiée le 2026-10-14 avec apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-pins.ts, apps/desktop/src/renderer/lib/map/map-cluster.ts, apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts et apps/desktop/tests/e2e/map.spec.ts. Sources EXIF/IP, condition d’activation de l’enregistrement de l’origine de l’importation, libellés de décompte, états vide et de fond cartographique, cadrage initial, destinations au clic et comportement en lecture seule vérifiés. Le comportement en production n’a pas été retesté.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "carte photo de bureau",
    "Carte de bureau, doublons et médias",
    "Aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "715f051dfa1b54aa714d79e834913c8885a67ebe5c5f3aaff3dd7ac4c0f43fa9"
}
---
La **Carte** photo de bureau montre les positions de l’espace de travail actif. Les métadonnées GPS des photos créent des repères exacts. Si l’enregistrement de l’origine de l’importation est activé pour l’espace de travail, les données IP peuvent créer des positions approximatives de fichiers ou dossiers, affichées par défaut.

<figure class="help-screenshot"><a href="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp" alt="Carte de l’espace de travail : repères GPS exacts, importations localisées approximativement, décomptes et états vides." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La puce d’état distingue les positions GPS, les positions approximatives et celles encore en cours d’analyse dans l’espace de travail actif. <a href="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Connectez-vous, sélectionnez l’espace de travail, choisissez **Carte** dans la navigation. La carte affiche les positions accessibles. Son ouverture n’ajoute pas de métadonnées GPS, ne déplace pas les fichiers et ne modifie pas l’historique d’importation.

## Étapes

1. Lisez la puce d’état : elle indique par exemple **2 located**, **3 approximate** et **1 scanning…**.
2. Laissez **Afficher les positions approximatives** activé pour inclure les positions d’importation enregistrées par IP, ou désactivez-le pour ne garder que les éléments GPS. Le bouton ne restaure pas les données approximatives qui n’ont pas été enregistrées parce que ce paramètre était désactivé dans l’espace de travail.
3. Laissez le cadrage s’ajuster automatiquement au premier ensemble de résultats. Le cadrage initial est limité au zoom 12 pour conserver le contexte des repères proches.
4. Sélectionnez le repère d’un fichier pour ouvrir sa visionneuse. Un repère de dossier ouvre ce dossier dans **Fichiers**.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Navigation de l’application de bureau dosya dans l’espace de travail, avec Map et la destination Files." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Un repère de fichier sélectionné ouvre la visionneuse, tandis qu’un repère de dossier vous ramène à son emplacement dans Files. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Les coordonnées exactes proviennent des données EXIF, tandis que les coordonnées approximatives peuvent correspondre au réseau utilisé pour l’importation plutôt qu’au lieu où le contenu a été créé. Tenez compte de cette distinction avant de considérer un repère comme preuve de la position d’une personne.

## Résultat attendu

Les éléments accessibles et localisés s’affichent dans l’espace de travail sélectionné. Le choix d’un repère ouvre le fichier ou le dossier associé sans le modifier.

## Dépannage

**« Map background unavailable right now. Your pins still work. »** signifie que le fond cartographique n’est pas disponible, mais que les repères restent utilisables.

**« No geotagged photos yet »** s’affiche lorsqu’aucun élément n’est localisé. Si l’analyse continue, la page affiche à la place **« No files or folders with a location yet »** et **« Scanning your files for location… »**. Lorsque les positions approximatives sont masquées, **« No pins to show »** peut être suivi de **« All located items are approximate - enable the toggle above to see them. »**.

Si aucun repère ou dossier approximatif n’apparaît, vérifiez l’activation de l’enregistrement de l’origine de l’importation pour l’espace actif. Le désactiver exclut de la carte les enregistrements dérivés de l’IP. Le bouton des positions approximatives ne filtre que les enregistrements renvoyés par l’API.

## Guides associés

- [Explorer la carte](/files/file-map)
- [Examiner les doublons](/files/review-duplicates)
