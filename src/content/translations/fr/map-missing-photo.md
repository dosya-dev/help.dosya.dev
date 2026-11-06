---
{
  "articleId": "hc-map-missing-photo",
  "locale": "fr",
  "revision": 1,
  "title": "Retrouver une photo absente de la carte",
  "summary": "Diagnostiquez une photo absente de Carte : analyse, GPS, origine approximative d’importation, filtres, verrous, masquage, suppression et actualisation.",
  "category": "files",
  "articleSlug": "map-missing-photo",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Code vérifié localement le 2026-10-14 dans apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx et apps/mobile/app/map.tsx. Le comportement en production n’a pas été testé ; cette révision attend sa publication.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "photo absente de la carte",
    "processus de carte photo",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b33bff0043e58d52091aba6ae4224ccf8103761074db095aeffb4479b839709"
}
---
Une photo apparaît sur Carte si dosya dispose d’une position utilisable et si la personne qui consulte a accès à son repère. Vérifiez dans l’ordre les métadonnées, le traitement, la visibilité puis les filtres.

<figure class="help-screenshot"><a href="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp"><img src="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes, thème sombre : Carte, détails de la photo, confirmation des métadonnées et actualisation pour retrouver une photo absente." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Les cartes visibles vous guident de Carte aux détails de l’élément, à la confirmation des métadonnées de position, puis à la réouverture après traitement. <a href="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Origine d’un repère**

dosya peut utiliser les coordonnées GPS EXIF de l’image ou l’origine approximative enregistrée à l’importation. Cette dernière peut désigner une passerelle réseau ou un VPN, plutôt que le lieu de prise de vue. Si son enregistrement était désactivé et que le fichier n’a pas de coordonnées GPS EXIF, dosya n’a aucune position pour créer un repère.

## Étapes

1. Retrouvez la photo exacte dans **Fichiers** et vérifiez qu’elle n’est pas dans la corbeille. Notez le nom, le dossier, l’heure d’importation, le verrou et la possibilité d’ouverture par le membre actuel.
2. Ouvrez **Carte** dans le navigateur. Si l’en-tête affiche **En attente d’analyse**, attendez la fin de l’analyse des positions et actualisez. Une image récemment traitée peut manquer de la réponse déjà affichée.
3. Effacez les filtres de dossier, **De** et **À**. Vérifiez ensuite **Afficher les positions approximatives** séparément : **Effacer** ne change pas ce réglage.
4. Si la photo vient d’un appareil photo, examinez les coordonnées GPS de l’original. Une copie redimensionnée, exportée ou nettoyée pour la confidentialité peut avoir perdu ses coordonnées EXIF même si l’original les garde.
5. Vérifiez l’accès avec le compte du membre concerné. Les repères de fichiers supprimés, masqués ou verrouillés sont exclus, et la limite de racine attribuée peut exclure un dossier avant les filtres de carte.


**Comprenez l’état vide**

**Pas encore de photos géolocalisées** signifie qu’il ne reste ni repère visible ni analyse en attente. **Aucun fichier ni dossier associé à un lieu pour l’instant** avec **Analyse de vos fichiers pour les géolocaliser…** indique un traitement en attente. **Aucune épingle à afficher** avec le message des positions approximatives signifie que le réglage masque tous les résultats actuels.

La carte mobile ne propose pas le panneau de dossiers et dates du navigateur et peut réutiliser une réponse jusqu’à cinq minutes. Rouvrez-la après l’analyse serveur ou vérifiez d’abord dans le navigateur. Afficher une position ne réécrit pas la photo ; masquer les repères approximatifs ne change que la vue actuelle.

## Résultat attendu

Après traitement, la photo apparaît si elle possède des coordonnées GPS EXIF ou une origine d’importation autorisée, passe les filtres actifs et reste visible et déverrouillée pour le membre.

## Guides associés

- [Explorer les fichiers sur la carte](/files/file-map)
- [Prévisualiser les fichiers](/files/preview-files)
