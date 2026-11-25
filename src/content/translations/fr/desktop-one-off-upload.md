---
{
  "articleId": "hc-desktop-one-off-upload",
  "locale": "fr",
  "revision": 2,
  "title": "Importer depuis un ordinateur sans créer de paire de synchronisation",
  "summary": "Choisissez un dossier de l’espace de travail sur la page d’importation de l’application de bureau, déposez ou sélectionnez des fichiers ou des dossiers, puis vérifiez le résultat. Aucune liaison durable avec un dossier local n’est créée.",
  "category": "desktop",
  "articleSlug": "upload-without-sync",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Page d’importation native macOS vérifiée le 12/10/2026 avec un environnement local API/D1/R2 isolé. Un fichier texte de 31 octets a été importé à la racine de l’espace de travail choisi et a atteint l’état Terminé. Sélection de la destination, relance, pause, annulation, seuil multipart et annulation au changement d’espace de travail vérifiés dans le code source ; importation de dossiers vérifiée dans le code source le 10/11/2026 avec apps/desktop/src/renderer/pages/UploadPage.tsx et apps/desktop/src/renderer/lib/dropped-entries.ts. Windows/Linux et la production non testés. Les captures datent du 12/10/2026, avant le libellé actuel de la zone de dépôt et ses boutons Sélectionner des fichiers et Sélectionner un dossier.",
  "related": [
    "hc-upload-files",
    "hc-desktop-sync-folder",
    "hc-desktop-sync-control",
    "hc-failed-upload"
  ],
  "keywords": [
    "importation depuis un ordinateur",
    "importation ponctuelle",
    "glisser-déposer",
    "importer sans synchronisation",
    "application de bureau",
    "choisir un dossier"
  ],
  "sourceRevision": 4,
  "sourceHash": "ed7ab8e793010cff1e7c818e5c2875608d2d087276686cf6e5e9543cda42115e"
}
---
Ouvrez **Importer** dans la barre latérale de l’application de bureau pour envoyer des fichiers ou des dossiers une seule fois, sans associer de dossier local. Choisissez la destination avant de les ajouter, attendez l’état **Terminé** pour chaque ligne et vérifiez la copie cloud dans Fichiers.

## Importation ponctuelle ou synchronisation

Une importation ponctuelle envoie les fichiers ou dossiers sélectionnés dans le dossier choisi de l’espace de travail. Les modifications ultérieures des originaux locaux ne sont ni suivies ni importées automatiquement.

Une paire de synchronisation lie durablement un dossier local et un dossier cloud. Selon son mode, elle répercute les modifications ultérieures et parfois les suppressions. Utilisez l’importation ponctuelle pour un envoi occasionnel, ou **Sync** si vous souhaitez un suivi continu.

## Avant de commencer

- Sélectionnez le bon espace de travail dans la barre latérale.
- Choisissez le dossier cloud de destination. Par défaut : **Dossier racine**.
- Gardez l’application ouverte et empêchez la mise en veille de l’ordinateur pendant le transfert.
- Vérifiez le stockage de l’espace de travail et votre droit d’importation.
- Si la destination ou le compte est nouveau, testez d’abord avec un petit fichier sans risque.

## Étapes : choisir la destination

1. Sélectionnez **Importer** dans la barre latérale ou **Importer** depuis le tableau de bord.
2. Dans **Options d’importation**, sélectionnez **Dossier**.
3. Choisissez **Dossier racine** ou un dossier de la liste, puis **Sélectionner un dossier**. Vous pouvez aussi créer un dossier depuis la page **Importer**.
4. Vérifiez le nom du dossier de destination près du titre **Importer** avant d’ajouter des fichiers.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp">
    <img src="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp" alt="Page Upload de l’application de bureau : zone de dépôt et Root (top level) sélectionné dans Upload options." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Choisissez d’abord la destination dans <strong>Options d’importation</strong>. Cet exemple utilise <strong>Dossier racine</strong>. Vous pouvez glisser-déposer ou utiliser les sélecteurs de fichiers et de dossiers. Les versions actuelles de l’application affichent dans la zone de dépôt un bouton <strong>Sélectionner des fichiers</strong> et un bouton <strong>Sélectionner un dossier</strong>. <a href="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Importer les fichiers

1. Glissez des fichiers ou des dossiers depuis votre gestionnaire de fichiers sur **Déposez des fichiers ou des dossiers ici pour les importer**, ou utilisez **Sélectionner des fichiers** ou **Sélectionner un dossier** pour parcourir votre ordinateur.
2. Suivez chaque élément de la file d’importation. Jusqu’à trois transferts peuvent avoir lieu en parallèle.
3. Utilisez la commande de pause pour suspendre le démarrage des tâches en attente. L’annulation remet les éléments actifs en attente et met la file en pause.
4. En cas d’erreur, corrigez la cause, puis utilisez **Réessayer** pour l’élément ou **Tout réessayer**.
5. Attendez que l’en-tête indique **Terminé** et que chaque ligne concernée porte une coche.
6. Ouvrez **Fichiers**, accédez à la destination choisie, puis ouvrez ou téléchargez votre fichier test pour le vérifier.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp">
    <img src="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp" alt="File d’attente Upload de l’application de bureau : état Complete, avec one-off-project-note.txt à 100 %." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>L’état <strong>Terminé</strong>, la coche et les 100 % indiquent que le transfert de cet élément est terminé. Vérifiez la destination sélectionnée dans **Fichiers** avant d’effacer la ligne. <a href="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Pendant le transfert

Au-delà de 50 Mio (50 × 1024 × 1024 octets), l’application de bureau utilise un transfert multipartie avec reprise. Les fichiers plus petits utilisent une seule requête. Le service applique les limites actuelles d’importation et de l’espace de travail.

Lorsque vous ajoutez un dossier, l’application le recrée d’abord avec ses sous-dossiers dans la destination choisie, en réutilisant tout dossier portant déjà le même nom, puis place chaque fichier dans la file à destination du dossier correspondant. Vous pouvez ajouter jusqu’à 2 000 fichiers à la fois ; l’application indique combien elle en a laissé de côté.

La destination est enregistrée à l’ajout du fichier à la file. Changer ensuite le dossier ne modifie pas la destination des éléments déjà en attente. Choisissez la nouvelle destination avant d’ajouter les fichiers suivants.

Changer d’espace de travail alors que la file contient des éléments annule la file, au lieu de les envoyer à l’ancien espace sans vous prévenir. Sélectionnez le nouvel espace, vérifiez sa destination, puis ajoutez à nouveau les fichiers.

## Résultat attendu

Chaque ligne concernée atteint l’état **Terminé** et les fichiers apparaissent dans le dossier choisi de l’espace de travail, à l’intérieur des dossiers que vous avez ajoutés, le cas échéant. Aucune paire de synchronisation n’est créée. Les modifications des originaux locaux ne mettent pas automatiquement à jour les copies cloud importées.

## Limites et précautions

- La page copie une seule fois les fichiers et leur structure de dossiers. Elle ne crée pas de liaison durable et ne reproduit pas les modifications ultérieures d’une arborescence de dossiers.
- Quitter la page interrompt les requêtes actives. Attendez la fin des transferts avant de partir.
- La pause concerne cette file d’importation, indépendamment des commandes de pause de **Sync**.
- Retirer une ligne en attente ou en erreur la supprime de la file actuelle, sans supprimer un fichier cloud déjà importé.
- **Effacer les éléments terminés** efface uniquement les lignes terminées de l’écran.
- Les importations utilisent l’emplacement de stockage configuré pour l’espace de travail. La page **Importer** permet de choisir un dossier, pas une région.

## Dépannage

**Le fichier est arrivé dans le mauvais dossier.** Vérifiez la destination sélectionnée lors de son ajout à la file. Déplacez le fichier cloud importé dans **Fichiers**, puis choisissez la bonne destination avant d’ajouter un autre fichier.

**La file est en pause.** Sélectionnez Resume. Si l’application ou l’ordinateur était hors ligne, rétablissez d’abord la connexion.

**Un élément est en erreur.** Lisez l’erreur, vérifiez la connexion, le stockage et les droits, puis utilisez Réessayer. Si le problème persiste, testez un petit fichier sans risque à la racine de l’espace de travail.

**Certains dossiers n’ont pas pu être créés.** Les fichiers restés sans dossier de destination sont ignorés, et l’application indique leur nombre. Vérifiez vos droits et les noms des dossiers, puis ajoutez à nouveau le dossier.

**La file s’est vidée au changement d’espace de travail.** C’est volontaire : les fichiers en attente ne doivent pas être importés dans un espace qui n’est plus actif. Ajoutez-les à nouveau dans le nouvel espace de travail.

**L’état Complete s’affiche, mais le fichier est introuvable.** Revérifiez l’espace et le dossier choisis à l’ajout à la file. Actualisez **Fichiers** et recherchez le nom exact du fichier. Ne créez pas de paire de synchronisation pour résoudre ce problème de destination.

## Questions fréquentes

### Une importation ponctuelle synchronise-t-elle les changements ultérieurs ?

Non. Réimportez le fichier modifié pour créer une version cloud, ou utilisez une paire de synchronisation configurée à cet effet.

### Puis-je importer sans ouvrir la page Sync ?

Oui. Utilisez **Importer** dans la barre latérale ou **Importer** via le tableau de bord.

### Puis-je changer la destination après l’ajout des fichiers à la file ?

Le nouveau choix s’applique aux fichiers ajoutés ensuite. Chaque élément en attente garde l’espace de travail et le dossier enregistrés lors de son ajout.

## Guides associés

- [Importer des fichiers et des dossiers](/uploading/files-and-folders)
- [Configurer la synchronisation sur ordinateur](/desktop/sync-folder)
- [Suspendre, reprendre ou arrêter la synchronisation sur ordinateur](/desktop/pause-resume-sync)
- [Résoudre un problème d’importation](/troubleshooting/failed-upload)
