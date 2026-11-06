---
{
  "articleId": "hc-audio-waveform-seek",
  "locale": "fr",
  "revision": 1,
  "title": "Se déplacer dans l’audio avec la forme d’onde",
  "summary": "Naviguez dans la forme d’onde du navigateur : clic, glissement, touches par pas de cinq secondes et temps au survol. Comprenez le repli au-delà de 80 Mio.",
  "category": "files",
  "articleSlug": "audio-waveform-seek",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans apps/web/src/components/audio/waveform.tsx, apps/web/src/components/audio/use-peaks.ts, apps/web/src/components/audio/audio-player.tsx et packages/audio-player/src/peaks/extract.ts. L’interaction avec la forme d’onde en production n’a pas été retestée.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "navigation audio dans la forme d’onde",
    "Lecture audio avancée",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "27f0079a8e0f2b1e664f6a33411d1d30e1be6276ffa01b4465c71eb8f84e0d6d"
}
---
La forme d’onde web associe la position horizontale à la durée de la piste. L’analyse produit 900 valeurs de crête, rééchantillonnées selon le nombre de barres adapté à la largeur du canevas. Les boutons de commentaires horodatés occupent une ligne séparée au-dessus.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" alt="Processus : lire le temps au survol de la forme d’onde, cliquer ou glisser, tester les flèches par pas de cinq secondes et vérifier le temps à la nouvelle position de la tête de lecture." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus : lisez le temps au survol de la forme d’onde, cliquez ou glissez, testez les flèches par pas de cinq secondes et vérifiez le temps à la nouvelle position de la tête de lecture. <a class="workflow-map-full" href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

### Avant de commencer

- Attendez que le navigateur connaisse la durée du média.
- L’analyse de la forme d’onde récupère le fichier brut entier seulement si sa taille stockée ne dépasse pas 80 Mio.
- Baissez le volume avant de passer à un passage inconnu.

## Étapes

1. Ouvrez un fichier audio pris en charge et repérez la forme d’onde sous l’identité affichée par le lecteur.
2. Déplacez le pointeur dessus. Le temps flottant indique la position correspondant au point horizontal survolé.
3. Cliquez une fois à un endroit choisi et comparez la nouvelle position de la tête de lecture au temps écoulé `mm:ss`.
4. Maintenez l’appui et glissez sur la forme d’onde pour vous déplacer en continu, puis relâchez au moment voulu.
5. Donnez le focus à la forme d’onde et utilisez Flèche gauche ou Flèche droite par pas de 5 secondes. La position reste entre zéro et la durée de la piste.
6. Si un bouton de commentaire horodaté apparaît au-dessus, sélectionnez-le pour atteindre sa milliseconde enregistrée et ouvrir le commentaire.


### Rendu et solution de repli

L’extraction des crêtes décode à 8 kHz et réduit le résultat à 900 valeurs. Au rendu, le canevas prend le maximum de chaque groupe rééchantillonné pour adapter le nombre de barres à la zone visible. Les données valides sont mises en cache par identifiant de fichier et version. La forme d’onde se déploie en 620 ms, ou apparaît aussitôt si les animations sont réduites.

Au-delà de 80 Mio ou si la récupération ou le décodage échoue, dosya affiche le curseur **Position** ordinaire. Il permet de se déplacer dès que la durée est connue. L’audio n’attend pas une tâche serveur de forme d’onde : l’analyse se fait entièrement dans le navigateur.

Déplacer la tête de lecture, sélectionner un commentaire et mettre les crêtes en cache ne crée pas de version et ne modifie pas les octets. Une version importée ensuite a sa propre clé de cache.

## Résultat attendu

La tête de lecture et le temps écoulé passent à la position choisie par clic, glissement, touche ou commentaire. Si les crêtes sont indisponibles, le curseur de repli permet la navigation prise en charge.

## Guides associés

- [Afficher l’aperçu des médias](/files/media-preview-controls)
- [Résoudre une navigation audio indisponible](/files/audio-troubleshoot-seek-unavailable)
