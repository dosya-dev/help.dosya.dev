---
{
  "articleId": "hc-lightroom-archive-originals",
  "locale": "fr",
  "revision": 1,
  "title": "Archiver les originaux Lightroom dans dosya",
  "summary": "Archivez les originaux Lightroom octet pour octet et leurs fichiers XMP associés dans des dossiers dosya en miroir, avec vérification des doublons et reprise des gros fichiers.",
  "category": "integrations",
  "articleSlug": "lightroom-archive-originals",
  "status": "published",
  "lastReviewed": "2026-10-30",
  "verification": "Sources vérifiées le 14/10/2026 ; aucun original de production importé. Fonctions vérifiées dans apps/lightroom/README.md ; apps/lightroom/dosya.lrdevplugin/Info.lua ; apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua ; apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua ; apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua ; apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua ; apps/lightroom/tests/archive_test.lua ; apps/lightroom/tests/upload_test.lua et apps/lightroom/tests/final_fix_test.lua. Les illustrations expliquent le parcours vérifié sans montrer de fichiers clients.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "archiver les originaux Lightroom",
    "exportation et archivage Lightroom",
    "archive de fichiers originaux",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "409022d93aafc411fea773447bd02830fb570048c899663cc819fc1095c4e10a"
}
---
Le service d’exportation **dosya Archive (originals)** lit chaque fichier source directement sur disque et stocke les mêmes octets dans dosya. Le rendu Lightroom, les retouches du catalogue, les modèles de noms, la netteté, les filigranes et les paramètres d’exportation des métadonnées ne réécrivent pas cette copie.

<figure class="help-screenshot"><a href="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp"><img src="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp" alt="Archivage des fichiers originaux : paramètres Export de Lightroom, dossiers dosya en miroir, contrôles de doublons et totaux finaux." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Choisissez le service des originaux, vérifiez la destination et les règles d’exclusion des fichiers déjà présents, puis contrôlez chaque source sélectionnée à l’aide des totaux finaux. <a href="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp">Agrandir la capture</a>.</figcaption></figure>

## Avant de commencer

- Lightroom Classic 10 ou ultérieur est requis. Le module est gratuit et utilise le stockage du forfait dosya connecté.
- Connectez-vous dans **File → Plug-in Manager → dosya.dev**. L’autorisation exige un membre sans restriction de dossier avec `upload_files`, `create_folders` et `create_share_links` ; Lightroom reçoit une clé à accès complet limitée à cet espace de travail.
- Gardez une sauvegarde indépendante jusqu’à l’inspection des fichiers archivés. Ce processus d’importation ne déplace ni ne supprime les originaux locaux, mais ne constitue pas un test de restauration.

Des tests Lua automatisés et de bout en bout sur l’API réelle vérifient le moteur d’archivage ; le projet précise que le module n’a pas encore été testé dans Lightroom. Commencez par une petite sélection sans importance et inspectez les octets stockés.

## Étapes

1. Sélectionnez les photos à archiver et ouvrez **Export** dans Lightroom.
2. Dans **Export To**, choisissez **dosya Archive (originals)**. Ce service accepte le format original et les vidéos ; les sections de rendu et de transformation des fichiers sont masquées.
3. Dans **dosya archive**, définissez **Folder in dosya**. Une saisie vide utilise `Lightroom Originals`.
4. Gardez **Include XMP sidecar files** activé si les retouches du catalogue sont écrites dans les fichiers XMP associés. Copié octet pour octet, l’original ne contient pas les retouches présentes uniquement dans le catalogue.
5. Gardez **Skip files already in dosya (same name and size)** activé pour les exports répétés. Les originaux sont ignorés si le nom et la taille en octets correspondent ; les fichiers XMP associés le sont seulement si la taille et l’empreinte SHA-256 du contenu correspondent.
6. Lancez **Export** et gardez Lightroom ouvert. La destination reproduit la source sous la racine choisie, à partir du dossier de premier niveau du catalogue ; par exemple, `Lightroom Originals/Photos/2026/Wedding`.
7. Lisez la boîte finale **dosya archive** : `Archived X files, skipped Y already in dosya, failed Z.` Elle indique séparément les copies virtuelles ignorées, les photos dont l’archivage n’a pas été tenté, les erreurs regroupées et **Your local files were not changed.**
8. Ouvrez la destination dans dosya et comparez les noms et les tailles en octets à ceux des originaux locaux. Une copie virtuelle est ignorée car elle partage le fichier source de son original maître.

Le plafond normal en un appel est de 50 Mio. Au-delà de 1 Mio, la requête lit le disque en continu par blocs de 1 Mio ; à 1 Mio ou moins, son corps est mis en mémoire. Si le serveur refuse un corps transmis en continu avec HTTP `411`, Lightroom passe la session aux envois en un appel mis en mémoire jusqu’à 8 Mio et utilise le multipart avec reprise au-delà. Les fichiers multipart dépassant le plafond actif gardent leur session jusqu’à 23 heures d’inactivité ; une reprise demande les parties reçues, n’envoie que les manquantes et vérifie le total final d’octets.

<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Présentation de l’intégration Lightroom distinguant le service d’archivage des originaux de la publication de galeries." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Utilisez l’exporteur d’originaux dédié pour archiver les octets ; le service de publication `dosya.dev` produit des copies de galerie avec des paramètres de sortie distincts. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

Chaque fichier source archivé avec succès apparaît sous le chemin dosya en miroir avec son nom original et sa taille exacte en octets. Les fichiers XMP associés facultatifs sont placés à côté ; les exports répétés ignorent les doublons confirmés et Lightroom laisse les fichiers locaux en place.

## Reprendre après une interruption ou une erreur

- **Connect your dosya account in File > Plug-in Manager.** Reconnectez-vous, choisissez le même espace de travail et relancez l’exportation.
- **Could not read the local file (_name_). Check that it exists and that its drive is connected.** Remontez le disque source ou rétablissez l’accès au fichier ; le module n’envoie pas de remplacement vide ou partiel.
- Un espace de travail plein arrête le lot. Libérez de la place ou augmentez le stockage alloué, puis réexportez la sélection ; les fichiers terminés peuvent être ignorés selon leur nom et leur taille.
- Après cinq tentatives de reprise par importation confrontée à une erreur réseau, trois photos consécutives touchées déclenchent le message **dosya could not be reached for 3 photos in a row, so the rest were not attempted. Check your connection, then export again.** L’exportation suivante peut reprendre une session admissible de gros fichier.
- Une collision avec un homonyme masqué affiche `_name_ was not archived: a file with this name that your account cannot see already exists in _folder_. Original filenames are kept, so no renamed copy was made.` Demandez à un administrateur de l’espace de travail de résoudre ce cas ; l’archivage n’invente pas de suffixe.
- Fermer Lightroom arrête les importations en cours. Rouvrez le catalogue et relancez **Export** ; les originaux locaux restent inchangés, les doublons terminés peuvent être ignorés et les parties multipart manquantes peuvent être reprises.

## Guides associés

- [Configurer la publication Lightroom](/integrations/lightroom-configure-publish-service)
- [Reprendre une importation interrompue](/uploading/progress-and-states)