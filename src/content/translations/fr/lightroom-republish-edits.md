---
{
  "articleId": "hc-lightroom-republish-edits",
  "locale": "fr",
  "revision": 1,
  "title": "Republier les retouches Lightroom sans doublons dans la galerie",
  "summary": "Republiez une photo Lightroom retouchée comme nouvelle version de son fichier dosya, conservez sa place dans la galerie et vérifiez l’absence de doublon.",
  "category": "integrations",
  "articleSlug": "lightroom-republish-edits",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Sources vérifiées localement le 14/10/2026 dans apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua et apps/lightroom/tests/publish_test.lua. La republication a été vérifiée par les tests du dépôt ; aucune publication en production exécutée.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "republier les retouches Lightroom",
    "publication de galeries Lightroom",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "373b43e4e0cc2d760d49df796b2cc519d01d5b182dddb97628fdd6dcd5cc62ae"
}
---
Republier dans Lightroom envoie le rendu retouché au `file_id` dosya existant. dosya enregistre une nouvelle version du fichier, garde son nom côté serveur et conserve l’élément de galerie à sa place sans ajouter de doublon.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : ouvrir la collection, publier la photo retouchée, vérifier qu’un seul élément figure dans la galerie et lire le bilan de publication." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : ouvrir la collection, publier la photo retouchée, vérifier qu’un seul élément figure dans la galerie et lire le bilan de publication. <a class="workflow-map-full" href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Dans Lightroom Classic, ouvrez la collection publiée et vérifiez que la photo retouchée figure dans **Modified Photos to Re-Publish**.
2. Vérifiez que la collection possède toujours son identifiant de galerie distante et que la photo vise son fichier distant publié. Un fichier absent ou déplacé entraîne une nouvelle importation pour rétablir la publication.
3. Sélectionnez la photo retouchée et choisissez **Publish**. Gardez Lightroom ouvert pendant que **Publishing … photos to dosya** indique les rendus réalisés et le travail en cours.
4. Attendez que la photo quitte **Modified Photos to Re-Publish**. Si trois photos consécutives épuisent leurs tentatives réseau, les suivantes sont arrêtées et signalées comme non tentées.
5. Ouvrez la galerie et vérifiez que la photo apparaît une seule fois, à sa place précédente. Dans dosya, inspectez **Versions** pour le même identifiant de fichier et vérifiez que les derniers octets contiennent la retouche.
6. Lisez tout bilan **dosya**. Les photos en échec ou sans tentative restent dans **Modified Photos to Re-Publish** ou **New Photos to Publish** et leur publication peut être retentée avec Publish.

Republier n’écrase pas sans historique. Le fichier existant reçoit une nouvelle version et garde son nom enregistré, même si le modèle de nommage d’exportation propose désormais un autre nom. Si le fichier dosya original a été supprimé ou déplacé hors du dossier de galerie, le module importe un nouveau fichier dans la galerie et remplace la référence obsolète.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Référence « Republier les retouches Lightroom sans doublons dans la galerie » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence « Republier les retouches Lightroom sans doublons dans la galerie » : carte de titre de l’intégration Lightroom Classic illustrée d’un diaphragme photo. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

Un seul élément de galerie représente la photo Lightroom. Son fichier dosya garde le même identifiant s’il existe encore, et sa version actuelle contient le nouveau rendu. Les anciennes versions conservées restent soumises aux règles d’historique de l’espace de travail et consomment toujours du stockage.

Face à **A file with this name already exists in this folder**, vérifiez si un autre fichier visible ou masqué possède ce nom. Le module évite de faire d’une nouvelle photo une version d’un fichier sans rapport ; il peut ajouter un suffixe au nom seulement pour une importation réellement nouvelle.

## Guides associés

- [Connecter un catalogue Lightroom](/integrations/lightroom-connect-catalog)
- [Créer un lien de partage](/sharing/create-link)