---
{
  "articleId": "hc-copy-file",
  "locale": "fr",
  "revision": 1,
  "title": "Copier un fichier dans un autre dossier",
  "summary": "Copiez un fichier dosya dans un autre dossier, prévoyez le stockage nécessaire à toute la copie et résolvez les erreurs de nom, de droits, de verrou, de quota ou de Live Photo.",
  "category": "files",
  "articleSlug": "copy-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale de apps/web/src/pages/files.tsx, apps/mobile/app/pick-destination.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/files/[id]/copy.ts et de ses tests de conflits, de quotas, de destination et de métadonnées. Le fonctionnement en production n’a pas été testé lors de cette mise à jour de la documentation.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "copier un fichier",
    "détails et copie de fichier",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "4572b08a139be1e58006cfb0d21c60a44ae55868f4b24647ac6afc4510af8e13"
}
---
Copier crée un nouvel identifiant de fichier et un second objet stocké dans le même espace de travail. La source reste inchangée ; le stockage utilisé augmente de sa taille entière en octets.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/copy-file-workflow-map-2026-10-14.webp" alt="Processus de copie dosya : fichier source, choix de destination, réservation de stockage et deux lignes de fichiers indépendantes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Une copie réussie réserve l’équivalent du stockage d’un fichier supplémentaire avant d’ajouter la ligne de destination indépendante. <a class="workflow-map-full" href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Copier exige `upload_files`, l’adhésion à l’espace de travail source et l’accès à la source comme à la destination dans les limites de tout confinement à un dossier.
- Un fichier ayant son propre verrou ne peut être copié. Le verrouillage complet d’un ancêtre peut bloquer la source. Copier depuis une sauvegarde WordPress verrouillée est permis, mais pas vers une sauvegarde protégée.
- Vérifiez le quota et la taille maximale de fichier propre à l’identifiant utilisé. La copie est traitée comme la création d’un fichier et peut être refusée avant tout transfert d’octets.
- Choisissez une destination sans fichier portant le nom prévu pour la copie. dosya n’écrase jamais un fichier existant.

## Étapes

1. Suivez les étapes de votre plateforme :
   - Sur mobile, ouvrez les actions du fichier, choisissez **Créer une copie**, parcourez **Copier vers…** et touchez **Copier ici**.
   - Sur ordinateur, choisissez **Copier vers…**, sélectionnez un dossier dans **Copier « filename »**, puis cliquez sur **Copier ici**.
   - Sur le web, **Copier** ajoute immédiatement une copie au dossier ouvert. Pour la placer ailleurs, copiez puis utilisez **Déplacer vers…** sur la nouvelle ligne.
2. Pour une autre destination, vérifiez que le dossier choisi est actif et appartient au même espace de travail.
3. Lancez la copie une seule fois et attendez **Copié**, **Copie effectuée** ou **Une copie a été ajoutée à ce dossier.**
4. Ouvrez la destination et comparez le nom, la taille et le contenu à ceux de la source.
5. Vérifiez que la source existe encore. Les deux fichiers peuvent désormais être renommés, déplacés, partagés, versionnés ou supprimés indépendamment.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Aperçu de fichier dosya pour comparer la source à la nouvelle copie à destination." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Comparez le contenu et la taille en octets, puis distinguez source et copie grâce à leurs identifiants et emplacements séparés. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Une autre ligne et un autre objet fichier existent à destination. Une copie dans un autre dossier garde le nom source. Sur place, sans nom explicite, elle devient **Copy of filename**. Le hachage du contenu et les horodatages sources sont conservés, mais ni les partages ni les changements ultérieurs ne lient les deux fichiers.

## Dépannage

- **« You don’t have permission to copy files. »** Le rôle n’a pas `upload_files`.
- **« A file with this name already exists in the target folder. »** Renommez ou déplacez le fichier existant, ou choisissez une autre destination. Répéter une copie sur place peut entrer en conflit avec le fichier **Copy of …** existant.
- **« Target folder not found. »** Actualisez le sélecteur. Le dossier peut être dans la corbeille, masqué, périmé ou hors de cet espace de travail.
- **Refus de stockage ou de taille maximale.** Libérez du stockage, relevez le plafond de l’espace de travail si autorisé, ou utilisez un identifiant dont la limite par fichier accepte la taille source.
- **Un avertissement Live Photo indique que seule la photo a été copiée.** Le web et l’ordinateur lancent une seconde requête pour la vidéo associée. L’image est déjà copiée si cette requête échoue. Supprimez la copie incomplète ou copiez la vidéo séparément avant de réessayer.
- **« Source file not found in storage. »** Les métadonnées existent, mais l’objet stocké n’a pas pu être lu. Réessayer ne répare pas les octets sources manquants. Restaurez une version saine ou contactez l’assistance.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Organiser les fichiers](/files/organize-files)
