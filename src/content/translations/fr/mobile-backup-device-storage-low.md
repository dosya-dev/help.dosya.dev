---
{
  "articleId": "hc-mobile-backup-device-storage-low",
  "locale": "fr",
  "revision": 1,
  "title": "Libérer du stockage sur l’appareil pour reprendre la sauvegarde mobile",
  "summary": "Débloquez une sauvegarde mobile dosya suspendue faute de place sur le téléphone. Supprimez du téléphone les originaux confirmés dans le stockage cloud, puis relancez la file d’importation.",
  "category": "files",
  "articleSlug": "mobile-backup-device-storage-low",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié dans le code source local actuel le 2026-10-14 : préparation, pause, libération d’espace et relance de la sauvegarde mobile. Le guide distingue stockage de l’appareil et quota cloud de l’espace de travail. Visuel et texte répété revus selon les instructions existantes et le sujet de la capture. Migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement produit ni fichier image modifié.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "sauvegarde mobile stockage appareil faible",
    "libérer stockage téléphone sauvegarde",
    "sauvegarde stockage cloud",
    "sauvegarde photos en pause",
    "sauvegarde mobile dosya"
  ],
  "sourceRevision": 4,
  "sourceHash": "5a93d994ec81c5ebf6b06ea061e738e5ec7e3e71a0c0e38f1697626cd36b9626"
}
---
dosya peut suspendre la sauvegarde mobile avec **L’espace libre sur cet appareil est insuffisant pour préparer les prochaines photos.** Ce message concerne le stockage du téléphone, pas la capacité cloud de votre espace de travail dosya. Sur iPhone, les importations écran verrouillé passent par une zone temporaire avant la remise des fichiers au système. dosya supprime chaque copie préparée après confirmation de l’importation, mais le lot suivant a encore besoin de place locale pour démarrer.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp"><img src="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp" alt="Processus pour libérer du stockage sur l’appareil quand la sauvegarde se suspend : attendre la vérification de l’espace de travail actif. L’application revérifie chaque original auprès du serveur, sans se fier uniquement à l’historique local. Toucher Remove originals, puis approuver la confirmation du système." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Schéma de l’interface : repérez la pause liée au stockage de l’appareil, ouvrez Libérer de l’espace, examinez les originaux confirmés et relancez la sauvegarde. <a href="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

1. Ouvrez dosya et l’onglet **Sauvegarde**.
2. Lisez l’élément sous **Éléments à traiter**. Un problème de stockage local indique un manque d’espace **sur cet appareil**. Un problème de quota cloud mentionne la limite de stockage de l’espace de travail.
3. Vérifiez la barre de stockage sur la page Sauvegarde. S’il reste de la place dans le cloud, libérez-en sur le téléphone avant de changer le forfait de l’espace de travail.
4. Laissez les éléments en attente en place. dosya les garde admissibles pour une exécution ultérieure. Vous n’avez pas à sélectionner les photos à nouveau.

## Étapes : libérez du stockage sans perdre les originaux

1. Dans l’application mobile, ouvrez **Paramètres**, puis **Paramètres de sauvegarde**.
2. Sous **Stockage sur cet appareil**, touchez **Libérer de l’espace**.
3. Attendez la vérification de l’espace de travail actif. dosya revérifie chaque original candidat auprès du serveur sans se fier uniquement à son historique local de sauvegarde.
4. Examinez **Prêts à supprimer**, le nombre estimé de photos et vidéos et l’espace récupérable.
5. Vérifiez **Conservés sur cet appareil**. Ces éléments n’ont pas pu être confirmés dans l’espace de travail et ne seront pas supprimés.
6. Touchez **Supprimer les originaux**, puis approuvez la confirmation du système.

Les originaux supprimés restent dans le stockage cloud dosya. L’application mobile actuelle ne permet pas de les rétablir d’un geste dans la photothèque du téléphone. Téléchargez donc tout élément nécessaire en local avant de le supprimer.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Page mobile dosya sur la disponibilité et la sauvegarde automatique des photos en pleine résolution." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La sauvegarde mobile copie les originaux en pleine résolution dans votre espace de travail. Libérer de l’espace ne propose que les originaux actuellement confirmés par cet espace. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Vous pouvez aussi libérer de l’espace dans les paramètres de stockage du téléphone. Évitez d’effacer les données de dosya ou de le désinstaller pendant des importations en attente : cela peut effacer l’état local des transferts.

## Relancez la sauvegarde

Revenez à **Sauvegarde** et touchez le bouton de sauvegarde. Une relance manuelle efface la pause automatique enregistrée et analyse à nouveau la file. Gardez dosya ouvert jusqu’à voir l’analyse ou l’importation progresser. Sur iPhone, laissez dosya dans le sélecteur d’applications si **Importer lorsque l’écran est verrouillé** est activé.

La reprise est effective si l’alerte de stockage faible disparaît, le nombre d’éléments en attente baisse et l’activité récente affiche des importations. Si l’alerte revient aussitôt, libérez davantage d’espace sur l’appareil et réessayez avec le téléphone branché.

## Dépannage

**Le message concerne le stockage de l’espace de travail.**

Nettoyer l’appareil ne libère pas un espace de travail plein. Ouvrez l’espace voulu et vérifiez sa barre de stockage. Dans la corbeille, examinez les éléments et supprimez définitivement seulement ceux devenus inutiles : cette suppression est irréversible. Vous pouvez aussi augmenter sa capacité de stockage. Revenez ensuite à Sauvegarde et touchez le bouton pour réessayer.

## Résultat attendu

L’alerte de stockage local disparaît, le nombre d’éléments en attente baisse et l’activité récente de Sauvegarde enregistre les importations dans l’espace de travail voulu.

## Limites et précisions

Libérer de l’espace ne propose que les médias actuellement confirmés par l’espace de travail choisi. Cette action ne restaure pas les originaux sur le téléphone et ne libère pas un espace dosya plein.

## Guides associés

- [Relancer les éléments en échec](/files/mobile-backup-retry-failed)
- [Choisir les paramètres de sauvegarde mobile](/files/mobile-backup-settings)
