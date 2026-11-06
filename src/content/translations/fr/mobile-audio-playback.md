---
{
  "articleId": "hc-mobile-audio-playback",
  "locale": "fr",
  "revision": 1,
  "title": "Lire de l’audio dans la visionneuse mobile",
  "summary": "Écoutez l’audio déverrouillé dans dosya mobile : file de 500 pistes, précédent/suivant, commandes en arrière-plan, nouvelle tentative avec le lien signé et pistes ignorées.",
  "category": "files",
  "articleSlug": "mobile-audio-playback",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/app/player.tsx, apps/mobile/src/player/controller.ts, apps/mobile/src/player/queue.ts et apps/mobile/src/player/service.ts. Comportement en production non testé ; révision en attente de publication. Vérification ciblée des libellés le 2026-10-23 : apps/mobile/app/player.tsx:144,156 utilise audio.action.previousNextTrack et audio.action.nextTrack (Piste précédente / Piste suivante). Aucune affirmation de comportement modifiée.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "lecture audio mobile",
    "consultation de médias sur mobile",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "b7539377f9a89f9d45f16e7a7481d8844fcae79a53907081e668925748fb6216"
}
---
dosya mobile crée une file d’attente audio selon le dossier, le filtre et le tri actuels. La piste en cours est diffusée via une URL résolue. La suivante est préparée juste à temps.

<figure class="help-screenshot"><a href="/screenshots/mobile-audio-playback-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-audio-playback-help-workflow-2026-10-14.webp" alt="Processus sombre en quatre étapes : fichier audio mobile, commandes de lecture, vérification de la progression et actualisation." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le processus montre l’ouverture d’un fichier multimédia dans la visionneuse mobile, le lancement de la lecture, le test de position et de pause, la vérification de la progression et la réouverture de la vue. <a href="/screenshots/mobile-audio-playback-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Règles de la file d’attente**

Le membre doit avoir accès aux fichiers. Seules les lignes audio dont le mode de verrouillage est **none** entrent dans la file. Lecture seule et verrouillage par mot de passe sont exclus. dosya charge les pages suivantes jusqu’à 500 pistes lisibles au plus. S’il y en a davantage, **La file d’attente est limitée à 500 pistes.** s’affiche. Une source vide affiche **Aucun fichier audio ici.**

## Étapes

1. Dans **Fichiers** sur mobile, ouvrez le dossier voulu, appliquez un filtre ou un tri, puis ouvrez un fichier audio déverrouillé.
2. Utilisez **Lire**, **Pause**, **Piste précédente**, **Piste suivante**, **Aléatoire** et **Répéter**. La position se met à jour tant que l’écran du lecteur reste chargé.
3. Touchez **Piste précédente** après plus de trois secondes pour relancer la piste actuelle. À trois secondes ou avant, cela ouvre la piste précédente. Sur la première piste, cela revient au début.
4. Un appui volontaire sur **Piste suivante** passe de la dernière piste à la première. Sans répétition, la lecture automatique s’arrête à la fin. La répétition alterne entre désactivée, file et piste.
5. Verrouillez le téléphone ou passez l’application en arrière-plan et testez les commandes système de lecture, pause, précédent, suivant et position. Android retire la notification de lecture si l’application est arrêtée.


**Reprise de la lecture**

En cas d’erreur de lecture, dosya résout à nouveau une seule fois l’URL signée de cette piste, la recharge, restaure la position enregistrée et reprend. Si la tentative échoue, la notification affiche **Impossible de lire « _title_ », passage à la piste suivante.** Ce parcours d’erreur avance sans boucler en fin de file, pour éviter de rejouer sans fin une dernière piste illisible.

Demander de lire un seul fichier, verrouillé ou non audio, affiche **Impossible de lire ce fichier.** La lecture et le cache local de métadonnées ne créent ni copie cloud ni nouvelle version du fichier.

## Résultat attendu

La piste déverrouillée se lit dans la file issue de son dossier. Les commandes respectent les limites décrites. Une unique nouvelle résolution de l’URL après un échec rétablit la position ou passe à la suite sans risque.

## Guides associés

- [Utiliser les aperçus multimédias](/files/media-preview-controls)
- [Télécharger sur mobile](/files/mobile-download-file)
