---
{
  "articleId": "hc-music-player",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser le lecteur Musique et l’écran Lecture en cours",
  "summary": "Pilotez la lecture depuis la barre du lecteur Musique, ouvrez Lecture en cours pour la file d’attente et les paroles, utilisez les raccourcis clavier et voyez les différences entre bureau et téléphone.",
  "category": "files",
  "articleSlug": "music-player",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts et apps/api/src/pages/api/upload/[sessionId]/complete.ts. Les commandes de l’écran verrouillé et les commandes multimédias du système ont été vérifiées dans le code uniquement ; l’affichage des paroles dans le lecteur du téléphone n’a pas été vérifié.",
  "related": [
    "hc-music-get-started",
    "hc-music-playlists",
    "hc-audio-lyrics",
    "hc-audio-keyboard-controls"
  ],
  "keywords": [
    "Lecture en cours",
    "lecteur de musique",
    "À suivre",
    "file d’attente musique",
    "paroles",
    "répéter un morceau",
    "lecture aléatoire",
    "raccourcis clavier musique",
    "mini-lecteur"
  ],
  "sourceRevision": 1,
  "sourceHash": "1d445b4fe74e384c06acf7838b94915ba6a3a0c0023d77545be7ecb859337dce"
}
---
Quand un morceau est lu dans Musique, une barre de lecteur s’affiche en bas de chaque page de Musique. Le son continue pendant que vous allez dans d’autres parties de dosya, et la ligne Musique de la barre latérale affiche un égaliseur pour vous aider à y revenir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-player-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-player-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-player-help-workflow-2026-12-18.webp" alt="Quatre volets : la barre du lecteur, l’ouverture de Lecture en cours, le passage aux onglets À suivre et Paroles, et la répétition." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La barre du lecteur reste en bas de chaque page de Musique. Lecture en cours y ajoute la file d’attente et les paroles. <a class="workflow-map-full" href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-player-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## La barre du lecteur

La barre propose **Aléatoire**, **Piste précédente**, **Lire** ou **Pause**, **Piste suivante** et **Répéter**, une barre de progression, un cœur pour les Favoris, **Paroles**, **File** et le volume. Répéter passe successivement de tout répéter à répéter ce morceau, puis à désactivé. Piste précédente relance le morceau depuis le début si plus de trois secondes ont été lues.

Sélectionnez la pochette pour ouvrir **Lecture en cours**.

## Étapes

1. Lancez un morceau, un album ou une playlist dans Musique.
2. Sélectionnez la pochette dans la barre du lecteur pour ouvrir **Lecture en cours**.
3. Ouvrez l’onglet **À suivre** pour voir la file d’attente.
4. Ouvrez l’onglet **Paroles** pour suivre le texte.
5. Utilisez les boutons de retour et d’avance de 15 secondes ou la forme d’onde pour vous déplacer.
6. Sélectionnez **Retour** et vérifiez que le morceau continue dans la barre du lecteur.

## Paroles

Les paroles viennent des tags du fichier audio lui-même. Les paroles synchronisées défilent avec le morceau, les paroles simples s’affichent sous forme de texte. Un fichier .lrc séparé placé à côté du morceau n’est pas utilisé. Si vous voyez **Aucune parole dans ce fichier**, le fichier n’en contient pas. Consultez [Afficher les paroles synchronisées ou intégrées](/files/audio-lyrics).

## Raccourcis clavier

Ils fonctionnent sur les pages de Musique quand aucune boîte de dialogue n’est ouverte.

| Touche | Action |
|---|---|
| Espace ou K | Lire ou mettre en pause |
| Flèche gauche ou droite | Reculer ou avancer de 5 secondes |
| J ou L | Reculer ou avancer de 15 secondes |
| Maj + flèche gauche ou droite | Morceau précédent ou suivant |
| M | Couper le son |

## Dans les applications

- **Application de bureau :** la barre du lecteur figure sur toutes les pages, pas seulement dans Musique, et **Ouvrir le mini-lecteur** ouvre une petite fenêtre séparée. Il n’y a ni page Lecture en cours ni affichage des paroles. La lecture aléatoire se trouve sur les pages de listes.
- **Application mobile :** un lecteur plein écran propose la lecture aléatoire et la répétition. Musique se lit aussi en voiture avec CarPlay.

Un morceau que le navigateur ne peut pas lire est ignoré. Changer d’espace de travail arrête la lecture et vide la file d’attente, car Musique est propre à un espace de travail.

## Résultat attendu

La lecture continue pendant que vous naviguez, la file d’attente de **À suivre** correspond à ce que vous avez lancé, et les raccourcis répondent sur les pages de Musique.

## Guides associés

- [Écouter votre musique dans dosya](/files/music-listen)
- [Commander la lecture audio au clavier](/files/audio-keyboard-controls)
