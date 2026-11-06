---
{
  "articleId": "hc-desktop-audio-queue",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser la file d’attente audio dans l’application de bureau",
  "summary": "Lisez les pistes d’un même dossier dans l’ordre existant, choisissez une autre piste et découvrez la navigation et le passage automatique aux pistes suivantes, y compris en début et fin de file.",
  "category": "desktop",
  "articleSlug": "desktop-audio-queue",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 : apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/QueuePanel.tsx, apps/desktop/src/renderer/components/files/audio/useAudioKeys.ts, apps/desktop/src/renderer/lib/file-type.ts et apps/desktop/tests/e2e/audio-viewer.spec.ts. Vérifications effectuées : filtrage des fichiers du même dossier, ordre fixe de la file, limites de navigation, règle de redémarrage après trois secondes et passage automatique à la piste suivante. Le comportement en production n’a pas été testé à nouveau.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "file d’attente audio sur ordinateur",
    "lecture multimédia sur ordinateur",
    "aide dosya",
    "stockage cloud sur ordinateur"
  ],
  "sourceRevision": 5,
  "sourceHash": "6088a10e7fe95e4be7e1c44f024c70784c059b6b51718eca43a4daec4031fc15"
}
---
La file se crée automatiquement à partir des fichiers audio du même dossier déjà chargés dans la visionneuse. Elle conserve leur ordre. Le panneau ne propose aucune commande pour réorganiser la file ou y ajouter des fichiers.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp" alt="Panneau Up next du lecteur audio : pistes du même dossier dans l’ordre fixe de la visionneuse, ligne active en surbrillance." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Up next regroupe les fichiers audio du même dossier déjà présents dans la visionneuse. Son ordre ne peut pas être modifié manuellement. <a href="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Ouvrez un fichier audio dans un dossier contenant au moins un autre fichier audio reconnu. L’onglet **Up next** n’apparaît que si la file contient plusieurs pistes. L’accès dépend des droits d’accès aux fichiers. Aucun forfait ni réglage de rôle distinct ne s’applique à la file.

## Étapes

1. Ouvrez la première piste, puis sélectionnez **Up next**. Son badge indique le nombre de fichiers audio du même dossier dans la liste de la visionneuse.
2. Repérez la ligne en surbrillance. Chaque ligne affiche un numéro d’ordre, le nom de la piste et la taille du fichier. La ligne active porte un indicateur de lecture.
3. Sélectionnez une autre ligne pour ouvrir ce fichier stocké dans le cloud dans la visionneuse, sans le copier ni le déplacer.
4. Utilisez **Suivant** pour avancer, sauf si la piste est la dernière. Sélectionnez **Précédent** dans les trois premières secondes pour ouvrir la piste précédente. Après trois secondes, ce bouton relance la piste actuelle à 00:00.
5. Laissez une piste se terminer pour tester le passage automatique. À la fin de la lecture, la piste suivante s’ouvre si elle existe. La lecture s’arrête à la dernière piste.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Bibliothèque de l’application de bureau dosya : les pistes du dossier déjà chargées fixent l’ordre dans Up next." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La file reprend l’ordre des fichiers affichés dans cette visionneuse. Vérifiez donc le dossier ouvert et les fichiers visibles avant de tester l’ordre de lecture. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Les raccourcis diffèrent légèrement : **Shift+Right Arrow** ouvre la piste suivante, tandis que **Shift+Left Arrow** ouvre toujours la précédente, quelle que soit la durée de lecture écoulée. Le lecteur ignore ces touches lors de la saisie dans un champ, une liste de sélection ou un contrôle modifiable.

## Résultat attendu

Sélectionner une ligne ouvre le fichier audio correspondant. En fin de lecture, les pistes s’enchaînent une seule fois dans l’ordre existant. La file ne renomme, ne réordonne ni ne modifie aucun élément stocké.

## Dépannage

Si **Up next** est absent, revenez au dossier et ouvrez une piste parmi plusieurs fichiers audio pris en charge. Une liste de fichiers filtrée ou incomplète peut créer une file d’une seule piste.

Si avancer ou reculer ne fait rien, vérifiez si vous êtes déjà au début ou à la fin de la file. Si la lecture est impossible, le lecteur affiche « **This app can't decode this audio format. Download the file to play it in another app.** »

## Guides associés

- [Utiliser les aperçus multimédias](/files/media-preview-controls)
- [Gérer la file d’attente audio](/files/audio-queue)
