---
{
  "articleId": "hc-download-files",
  "locale": "fr",
  "revision": 1,
  "title": "Téléchargez un ou plusieurs fichiers",
  "summary": "Téléchargez directement un fichier cloud, ou sélectionnez fichiers et dossiers pour recevoir des ZIP en flux avec des limites claires de taille et d’entrées.",
  "category": "uploading",
  "articleSlug": "download-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 : apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/web/src/pages/files.download.test.tsx, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-stream.ts et apps/api/src/lib/download-guard.ts. Vérifications : libellés Télécharger et Télécharger en ZIP, visibilité selon download_files, fichier direct ou archive en flux, parties de 300 identifiants, plafond client de 20 téléchargements et limites serveur de 10 000 entrées et 5 Gio. Captures existantes examinées selon les commandes actuelles, aucun visuel modifié.",
  "related": [
    "hc-navigate-web-app",
    "hc-slow-transfer",
    "hc-storage-usage",
    "hc-large-upload"
  ],
  "keywords": [
    "télécharger un fichier",
    "télécharger plusieurs fichiers",
    "télécharger en ZIP",
    "télécharger un dossier",
    "téléchargement dans le navigateur",
    "téléchargement groupé",
    "droit de téléchargement"
  ],
  "sourceRevision": 3,
  "sourceHash": "6cd3ea0d3affb5f1c89ffdc4c9cbb26941357bc6a0eded31c0829c73627046cc"
}
---
Ouvrez **Fichiers** dans l’espace de travail voulu. Un fichier unique se télécharge directement avec son nom actuel. Un dossier ou une sélection produit des archives ZIP en flux. Une très grande sélection peut être divisée entre plusieurs ZIP.

## Avant de commencer

- Sélectionnez l’espace de travail des fichiers. Recherche, dossiers et sélection concernent l’espace actif.
- Confirmez le droit `download_files` de votre rôle. Sans lui, dosya masque les commandes de téléchargement.
- Vérifiez l’espace disque local. La capacité de stockage dosya régit les importations ; le navigateur et l’appareil déterminent où enregistrer un téléchargement.
- Vérifiez les fichiers et versions à garder. Le téléchargement d’une ancienne version depuis l’historique est distinct de celui du fichier actuel dans Fichiers.
- Testez les demandes du navigateur avec des échantillons sans données sensibles, surtout sur un appareil partagé.

## Étapes : téléchargez un fichier

1. Ouvrez **Fichiers** et parcourez ou recherchez le fichier.
2. Vérifiez l’espace actif et le dossier dans la barre latérale et le fil d’Ariane.
3. Ouvrez le menu à trois points ou contextuel de la ligne pour trouver **Télécharger**.
4. Choisissez **Télécharger**. Le navigateur ouvre la réponse directe de dosya dans un nouvel onglet et prend le relais en recevant la pièce jointe.
5. Suivez sa demande de téléchargement. Selon ses paramètres, il demande une destination ou enregistre dans son dossier de téléchargements configuré.
6. Ouvrez le résultat local et comparez son nom et sa taille à ceux de l’élément cloud. Pour un **téléchargement** important, utilisez une somme de contrôle publiée ou votre propre vérification d’intégrité.

<figure class="help-screenshot">
  <a href="/screenshots/download-single-action-2026-10-12.webp"><img src="/screenshots/download-single-action-2026-10-12.webp" alt="Page Fichiers de dosya : menu contextuel du PDF annual-report ouvert, action Télécharger sous Afficher." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Faites un clic droit sur le fichier ou ouvrez son menu à trois points, puis choisissez <strong>Télécharger</strong>. Espace de travail, noms et contenus sont des données locales jetables. <a href="/screenshots/download-single-action-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : téléchargez plusieurs fichiers ou dossiers

1. Dans Fichiers, cochez chaque fichier ou dossier requis. La barre indique le nombre d’éléments.
2. Examinez les noms avant de continuer. Le serveur développe les dossiers sélectionnés en descendants téléchargeables pendant la préparation.
3. Choisissez **Télécharger en ZIP**.
4. Lisez la confirmation. Une archive affiche **Votre navigateur prépare le fichier ZIP.** Une sélection divisée annonce **Trop d’éléments pour un seul fichier. Archives ZIP à recevoir : _N_.**
5. Autorisez plusieurs téléchargements si le navigateur le demande et si vous vouliez cette grande sélection. Ne désactivez pas ses protections pour une page inconnue.
6. Attendez toutes les archives annoncées, ouvrez chaque résultat de **Télécharger en ZIP** et comparez son contenu aux éléments choisis.

<figure class="help-screenshot">
  <a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Page Fichiers de dosya : deux fichiers sélectionnés et action Télécharger en ZIP dans la barre d’actions groupées." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>La barre indique <strong>2 sélectionnés</strong>. Choisissez <strong>Télécharger en ZIP</strong> pour recevoir les fichiers sélectionnés dans une archive envoyée en flux. <a href="/screenshots/download-multi-select-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

Un fichier arrive avec son nom actuel, ou les fichiers et dossiers choisis arrivent en ZIP. Les fichiers locaux s’ouvrent et correspondent aux noms et tailles attendus.

La destination du navigateur n’est pas un dossier dosya. Déplacer ou supprimer la copie locale ne change pas le fichier cloud. Télécharger ne retire pas l’original de dosya.

Sur un appareil partagé, suivez la [liste de nettoyage des copies locales](/uploading/download-clean-up-local-copy) après vérification du téléchargement.

## Limites et droits

- Chaque archive préparée par le serveur est limitée à 10 000 entrées et 5 Gio de données source. Un dossier peut dépasser ces limites tout en n’occupant qu’une ligne.
- L’application web envoie au plus 300 identifiants sélectionnés par requête et lance au plus 20 téléchargements par clic. Un dossier peut se développer après la requête : chaque partie doit encore respecter les limites serveur.
- dosya envoie les octets d’archive en flux au navigateur, sans garder le ZIP fini en mémoire dans la page. Le navigateur choisit le nom et la destination locaux.
- Le navigateur peut demander d’autoriser plusieurs téléchargements. Refuser peut laisser seulement une partie des ZIP sur l’appareil.
- Sans droit de téléchargement, le rôle n’a pas l’action Télécharger. Un fichier **Lecture seule** peut être visible en aperçu mais refusé au téléchargement.
- Éléments masqués, inaccessibles ou verrouillés suivent leurs propres règles. Vérifiez le ZIP sans supposer que tout élément visible pour un autre utilisateur est inclus.
- Les fichiers de **Supprimé** passent par les commandes de restauration ou de suppression définitive, pas par le menu ordinaire de téléchargement.

## Dépannage

**Télécharger manque.** Vérifiez la vue Fichiers actuelle et le droit du rôle. Demandez à un propriétaire ou admin d’examiner le rôle et toute restriction de dossier. La lecture seule retire volontairement le téléchargement en gardant l’aperçu si pris en charge.

**Rien n’apparaît après Télécharger.** Vérifiez l’indicateur, les autorisations de fenêtres surgissantes ou de téléchargements automatiques, la destination configurée et l’espace libre de l’appareil. Cherchez le nom exact dans le dossier de téléchargements avant une autre copie.

**Moins de ZIP sont arrivés qu’annoncé.** Une partie ultérieure peut dépasser une limite ou ne pas démarrer. Si dosya détecte l’échec, il indique combien de parties ont démarré. Sélectionnez moins d’éléments et relancez seulement le groupe manquant.

**L’archive est trop grosse ou contient trop d’entrées.** Gardez chaque archive sous 5 Gio et 10 000 entrées. Ouvrez un gros dossier et téléchargez des sous-dossiers ou sélections de fichiers plus petits.

**Le fichier local ne s’ouvre pas.** Comparez sa taille à celle indiquée dans dosya et retéléchargez-le une fois avec une connexion stable. Gardez les deux copies jusqu’à déterminer s’il s’agit d’un téléchargement incomplet ou du format source.

**Le navigateur enregistre sans demander.** Modifiez son réglage d’emplacement de téléchargement pour activer la demande. dosya envoie le fichier ; le navigateur décide comment effectuer l’enregistrement local.

## Questions fréquentes

### Puis-je télécharger plusieurs fichiers ensemble ?

Oui. Cochez-les et choisissez **Télécharger en ZIP**. Une très grande sélection peut produire plusieurs ZIP ou demander de choisir moins d’éléments.

### Puis-je télécharger un dossier entier ?

Oui. Ouvrez son menu et choisissez Télécharger, ou incluez-le dans une sélection multiple. Le résultat est un ZIP du contenu téléchargeable du dossier.

### Pourquoi le navigateur n’enregistre-t-il pas le téléchargement ?

Vérifiez l’indicateur de téléchargement, les autorisations de fenêtres surgissantes et de téléchargements multiples, la destination et le stockage local libre. Sans action Télécharger, vérifiez les règles d’accès dosya. Un clic sans fichier enregistré nécessite généralement un contrôle du navigateur.

## Guides associés

- [Navigation dans l’application web](/account/navigate-web-app)
- [Corrigez une importation ou un téléchargement lent](/troubleshooting/slow-transfer)
- [Comprenez le stockage et les refus de quota](/uploading/storage-usage)
- [Importez de gros fichiers avec le stockage disponible](/uploading/large-files)
