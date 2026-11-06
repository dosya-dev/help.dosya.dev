---
{
  "articleId": "hc-mobile-file-open-in-app",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir un fichier dosya dans une autre application mobile",
  "summary": "Transmettez un fichier dosya téléchargeable à une autre application mobile via Partager via…, en tenant compte du cache local, du verrouillage, du réseau et de la compatibilité.",
  "category": "files",
  "articleSlug": "mobile-file-open-in-app",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Sources vérifiées localement le 2026-10-14 : apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/download.ts, apps/mobile/src/files/byteStore.ts, apps/mobile/src/files/lock.ts, apps/mobile/src/viewer/ViewerMoreSheet.tsx. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "ouvrir un fichier mobile dans une application",
    "gestion détaillée des fichiers mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "f62bbb16aba40b9f4599ecb710b218e346463746370bacda22806e8d3933eb75"
}
---
dosya utilise la feuille de partage du système pour ouvrir un fichier cloud dans une autre application. Dans la visionneuse, choisissez **Plus** → **Partager via…**. Il n’y a pas de bouton **Open in** distinct.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" alt="Processus d’ouverture dans une autre application : fichier dans la visionneuse, Plus et Partager via…, téléchargement dans le cache dosya, choix système, vérification dans l’application choisie." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus d’ouverture externe : vérifiez le fichier, choisissez **Plus** puis **Partager via…**, attendez la copie locale, sélectionnez une application compatible dans le sélecteur système et vérifiez la transmission. <a class="workflow-map-full" href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le contenu du fichier est d’abord téléchargé dans le cache de dosya. Si une copie sans restriction de la version actuelle s’y trouve déjà, dosya la réutilise sans la télécharger à nouveau.

## Étapes

1. Ouvrez le fichier et vérifiez son nom, son type, sa taille, son aperçu et l’espace de travail concerné.
2. Si le fichier est entièrement verrouillé, saisissez son mot de passe avant de transmettre son contenu.
3. Touchez **Plus**, puis **Partager via…**. Cette action est absente si le téléchargement est interdit.
4. Gardez dosya disponible pendant la récupération. Un fichier volumineux peut prendre du temps avant même l’apparition du sélecteur système.
5. Dans la feuille de partage iOS ou Android, choisissez une application de confiance compatible avec ce type de fichier.
6. Vérifiez le nom et le contenu dans l’application destinataire avant de modifier, envoyer ou supprimer une copie source.

### Règles d’accès

Un fichier `view_only` peut être prévisualisé dans dosya, mais **Partager via…** est indisponible, car cette commande créerait une copie téléchargeable. Un fichier `full_lock` masque les actions nécessitant son contenu tant qu’aucun jeton de déverrouillage valide n’existe. Si le serveur refuse le téléchargement ou si la connexion réseau se coupe, dosya affiche l’erreur renvoyée ou **Impossible de partager ce fichier.**

L’application destinataire reçoit une copie locale, sans accès permanent à l’espace de travail dosya. Ses modifications ne changent le fichier cloud que si elle exporte ou importe ensuite une version de remplacement.

### Cache et confidentialité

Les fichiers sans restriction peuvent rester dans le cache de taille limitée de dosya pour réutilisation. Le contenu en lecture seule ou verrouillé utilise un stockage temporaire nettoyé entre les sessions. Videz le cache reconstituable via **Paramètres** → **Stockage** sans supprimer le fichier cloud.

Le sélecteur système décide des destinations proposées. Si une application manque, vérifiez son installation et sa compatibilité avec l’extension ou le type MIME du fichier. dosya ne peut pas imposer une destination incompatible.

## Résultat attendu

L’application compatible choisie reçoit le bon fichier complet via le partage système. L’original reste dans dosya, la copie transmise est indépendante et les fichiers soumis à restriction ne proposent pas **Partager via…**.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Télécharger un fichier sur mobile](/files/mobile-download-file)
