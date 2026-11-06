---
{
  "articleId": "hc-extension-save-screenshot",
  "locale": "fr",
  "revision": 1,
  "title": "Enregistrer une capture de la zone visible dans dosya",
  "summary": "Capturez la zone visible de l’onglet actif en PNG horodaté, suivez l’importation dans Recent saves et vérifiez le fichier terminé dans le cloud.",
  "category": "extension",
  "articleSlug": "extension-save-screenshot",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Vérifié dans apps/extension/src/lib/capture/capture.ts, capture/filename.ts, lib/background/handlers.ts, lib/queue/runner.ts et popup/components/RecentSaves.tsx : capture PNG de l’onglet visible, nom, limite de 50 Mio, file de deux importations et états de fin. Preuves du dépôt local uniquement ; aucune requête en production.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder",
    "hc-extension-save-confirmation-missing"
  ],
  "keywords": [
    "enregistrer capture navigateur",
    "capture zone visible page",
    "importer capture stockage cloud",
    "commande Save visible screenshot",
    "capture navigateur PNG"
  ],
  "sourceRevision": 6,
  "sourceHash": "e033607ece55aa4b0ccf0853473490eced89672cfe02840e89ef5139278379e1"
}
---
**Save visible screenshot** capture la zone affichée de l’onglet actif et l’importe en PNG. L’action démarre aussitôt ; l’extension ne propose ni recadrage ni aperçu. Préparez donc la page avant de choisir cette action.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" alt="Séquence de capture : préparer la zone visible du navigateur, suivre l’importation dans Recent saves et ouvrir le PNG terminé dans dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Préparez la zone visible, lancez <strong>Save visible screenshot</strong>, puis vérifiez la ligne en attente et le fichier ouvert dans dosya. <a class="workflow-map-full" href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Préparez la page

1. Ouvrez l’onglet du site ordinaire à capturer. Les pages internes, boutiques d’extensions et certains documents protégés peuvent refuser la capture.
2. Faites défiler jusqu’à la section voulue. Une page longue exige des captures distinctes pour les sections hors de la zone visible.
3. Fermez menus, invites de cookies, fenêtres de compte ou notifications à exclure. Le PNG inclut les informations privées visibles à cet instant.
4. Ouvrez **Save to dosya** et vérifiez l’espace de travail/dossier près de **Saving to**. Une destination nouvellement choisie s’applique à cette nouvelle capture.

## Capturez et importez la zone visible

1. Choisissez **Save visible screenshot**. Sur macOS, vous pouvez aussi utiliser **Command + Shift + S** ; ailleurs, **Ctrl + Shift + S**.
2. Si du texte est sélectionné, le raccourci l’enregistre en fichier texte. Annulez la sélection ou utilisez le bouton de capture pour obtenir une image.
3. Ouvrez **Recent saves**. Les octets capturés et l’entrée de la file sont stockés dans le navigateur avant le transfert cloud : fermer la fenêtre n’annule pas l’importation.
4. Attendez la coche verte. L’extension peut importer deux fichiers à la fois, vérifie chaque minute les tâches dues et espace automatiquement les nouvelles tentatives après erreur réseau temporaire de deux secondes à cinq minutes.
5. Choisissez la ligne terminée pour ouvrir le fichier dans dosya et examinez l’image avant de la partager.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Fenêtre Save to dosya avec le bouton sombre Save visible screenshot sous le chemin de destination choisi." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Choisissez le bouton sombre <strong>Save visible screenshot</strong> après avoir vérifié la destination juste au-dessus. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Agrandir la capture d’écran</a>.</figcaption></figure>

## Identifiez le fichier obtenu

Le nom associe le titre de page à la date et l’heure locales de capture, par exemple `Studio 2026-10-07 09.05.png`. Les caractères interdits par les systèmes de fichiers sont remplacés ; la base du titre est limitée à 200 caractères. Sans lettre ni chiffre utilisable, le titre devient `untitled`.

La ligne Recent saves terminée affiche le nom du fichier, la destination et une coche verte. Le lien du nom ouvre `app.dosya.dev` avec ce fichier sélectionné ; **Open dosya** au-dessus de la liste ouvre la vue générale des fichiers.

Chaque capture est limitée à 50 Mio (52 428 800 octets), mais l’interface indique 50 MB. L’espace de travail peut imposer une limite par fichier inférieure, une règle de type, une capacité de stockage ou un quota de membre. Le nom `.png` stocké doit y être autorisé.

## Résultat attendu

Recent saves contient un PNG horodaté avec le dossier choisi et une coche verte de fin. Ouvrir sa ligne montre la même zone de page que celle visible au début de la capture.

## Corrigez une capture en échec

**This page cannot be captured.** Passez à une page web ordinaire et relancez l’action. Le navigateur n’expose pas les onglets protégés aux extensions.

**Le contenu plus bas manque.** La commande enregistre une zone visible sans faire défiler le document. Accédez à la section manquante et créez un autre PNG.

**La ligne indique Waiting for network ou Upload interrupted.** Gardez le navigateur ouvert pour les relances automatiques, ou choisissez **Retry now** une fois le réseau rétabli. Après redémarrage, une importation interrompue rejoint la file sans créer volontairement une seconde capture.

**L’élément indique Rate limited.** Gardez la ligne existante. Elle utilise le délai de relance du serveur, ou 30 secondes si aucun délai n’est fourni.

**Recent saves indique Signed out.** Reconnectez l’extension, vérifiez son adresse e-mail et sa destination, puis choisissez **Retry now** sur la capture conservée.

**Le serveur refuse le fichier.** Lisez le message exact. Quota de stockage, droit d’importer dans l’espace de travail, disponibilité de la destination, règle `.png` et limites de taille sont des contrôles distincts ; corrigez la règle indiquée avant de réessayer.

**La capture contient des données privées.** Supprimez le fichier dans dosya et refaites la capture après avoir retiré les éléments sensibles. La capture ne peut pas masquer du contenu après la création du PNG.

## Guides associés

- [Enregistrer des images, du texte et des captures depuis le navigateur](/extension/save-from-browser)
- [Choisir la destination de l’extension](/extension/extension-save-folder)
- [Vérifier un enregistrement sans confirmation](/extension/extension-save-confirmation-missing)