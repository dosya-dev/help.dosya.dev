---
{
  "articleId": "hc-map-open-photos",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir des photos sur la carte dosya",
  "summary": "Ouvrez Carte sur le web, sur ordinateur ou sur mobile, distinguez les positions EXIF exactes des origines approximatives d’importation, et résolvez l’absence de positions.",
  "category": "files",
  "articleSlug": "map-open-photos",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx et apps/mobile/app/map.tsx le 2026-10-14 ; aucun espace de travail de production n’a été ouvert pendant cette vérification.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "ouvrir des photos sur la carte",
    "processus de carte photo",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "6f705b8019f0dabe10c2e13865853e12be61302ddbcee0feb9a0018680012a2b"
}
---
Carte peut placer une photo aux coordonnées GPS de ses métadonnées EXIF. Si l’espace de travail enregistre l’origine des importations, Carte peut aussi afficher une position approximative pour un fichier importé sans GPS EXIF.

<figure class="help-screenshot"><a href="/screenshots/map-open-photos-help-workflow-2026-10-14.webp"><img src="/screenshots/map-open-photos-help-workflow-2026-10-14.webp" alt="Processus d’ouverture de Carte : repères EXIF des photos, origines approximatives d’importation, état de l’analyse et solutions aux problèmes." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ouvrez Carte, distinguez la position EXIF de celle du réseau d’importation et attendez la fin des analyses en cours avant de diagnostiquer une photo absente. <a href="/screenshots/map-open-photos-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Choisissez le bon espace de travail, puis ouvrez **Carte**. Le compte doit être membre de l’espace et son rôle doit donner accès à la page des fichiers.
2. Sur le web ou sur ordinateur, attendez la stabilisation des compteurs à côté de la carte. `Par GPS` désigne les coordonnées GPS EXIF, `Positions approximatives` les coordonnées d’origine d’importation et `En attente d’analyse` les fichiers encore en attente d’extraction de position.
3. Gardez **Afficher les positions approximatives** activé pour inclure ces origines, ou désactivez-le pour ne voir que les positions EXIF.
4. Repérez la vignette de la photo. Si plusieurs éléments sont proches, choisissez le groupe numéroté ou zoomez jusqu’à obtenir un repère individuel.
5. Sélectionnez le repère de la photo. Le web et l’application de bureau ouvrent la visionneuse ; le mobile ouvre la route de ce fichier.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Référence mobile dosya : ouvrir Carte et sélectionner un repère de fichier simple sur iPhone ou Android." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Sur mobile, Carte utilise des repères simples et ouvre le fichier choisi dans sa propre route, sans vignette photo sur la carte. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le fichier choisi s’ouvre depuis ses coordonnées stockées. Une vignette identifie les images matricielles compatibles sur le web et sur ordinateur ; le mobile envoie seulement l’identifiant, les coordonnées et le type de repère à sa carte. Le mobile considère la requête de repères comme récente pendant cinq minutes : une position récemment analysée peut nécessiter une actualisation après ce délai.

La position sert à naviguer, pas à prouver où un événement a eu lieu. Les coordonnées EXIF peuvent être modifiées avant importation et un repère approximatif peut refléter un proxy ou une passerelle réseau.

## Dépannage

- **Une nouvelle photo manque.** Si `En attente d’analyse` n’est pas nul, attendez la fin de l’analyse et rechargez Carte. L’extraction suit l’importation, pas le clic sur la carte.
- **Seuls des repères approximatifs existent.** Sur le web ou sur ordinateur, vérifiez que **Afficher les positions approximatives** est activé. Les paramètres de l’espace peuvent désactiver la création et l’affichage des origines d’importation.
- **La carte est vide sur mobile.** Le message exact est `Pas encore de photos géolocalisées`. Vérifiez que l’espace actif contient un fichier lisible et géolocalisé ; les fichiers masqués, supprimés ou verrouillés n’ont pas de repère.
- **Les repères ne se chargent pas sur mobile.** Si `Impossible de charger la carte.` apparaît, rétablissez la connexion et choisissez **Réessayer**.

## Guides associés

- [Explorer les fichiers sur la carte](/files/file-map)
- [Prévisualiser les fichiers](/files/preview-files)
