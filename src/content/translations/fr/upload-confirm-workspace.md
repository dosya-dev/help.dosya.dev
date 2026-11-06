---
{
  "articleId": "hc-upload-confirm-workspace",
  "locale": "fr",
  "revision": 1,
  "title": "Choisissez le bon espace de travail et le bon dossier avant d’importer",
  "summary": "Passez à l’espace de travail dosya voulu, choisissez un dossier cloud accessible en écriture et vérifiez une importation de test terminée avant de transférer les fichiers importants.",
  "category": "uploading",
  "articleSlug": "upload-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 : apps/web/src/components/layout/dashboard-sidebar.tsx, apps/web/src/router.tsx, apps/web/src/pages/uploads.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/hooks/use-permissions.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/pages/api/upload/init.ts et apps/api/src/lib/access/scope.ts. Vérifications : transition de deux secondes, routage de l’espace actif, libellés Importations et Importer des fichiers, destination Dossier racine, recherche et création de dossiers, contrôles access_upload et upload_files, restriction aux dossiers, refus exacts, actions de fin et placement depuis un groupe. La capture de destination existante a été examinée et reste exacte.",
  "related": [
    "hc-upload-files",
    "hc-switch-workspaces",
    "hc-upload-destination-locked",
    "hc-upload-test-one-file"
  ],
  "keywords": [
    "choisir l’espace de travail d’importation cloud",
    "choisir le dossier de destination d’importation",
    "importer dans le bon espace de travail",
    "importer au niveau racine",
    "importer un dossier dans le stockage cloud",
    "destination des importations dosya"
  ],
  "sourceRevision": 3,
  "sourceHash": "3cd00f7e6eb42df2f1b0a4018ca99b88cd72c64d5d7a74ea7393129dd8670a12"
}
---
Chaque importation est liée à l’espace de travail actif lors de la création de sa ligne dans la file. Choisissez l’espace avant les fichiers, puis réglez **Dossier** sous **Options d’importation**. Un dossier du même nom dans un autre espace de travail est une autre destination.

## Avant de commencer

- Connectez-vous avec le compte membre de l’espace de travail destinataire.
- Si quelqu’un vous a indiqué la destination, demandez au propriétaire le nom exact de l’espace de travail et le chemin du dossier.
- Préparez un petit fichier non confidentiel au nom distinctif, comme `destination-check-2026-10-14.txt`.
- Vérifiez que votre rôle permet d’ouvrir **Importations** et d’ajouter des octets. Ces droits sont distincts : `access_upload` donne accès à la page, `upload_files` autorise le transfert.

## Étapes

### Passez à l’espace de travail voulu

1. Lisez le nom de l’espace de travail en haut de la barre latérale gauche.
2. Ouvrez le sélecteur d’espace de travail et choisissez l’espace voulu.
3. dosya affiche **Changement d’espace de travail…** pendant au moins deux secondes, puis ouvre le tableau de bord de cet espace.
4. Relisez le nom dans la barre latérale. Les données de **Fichiers**, **Importations**, **Partagé**, **Équipe** et des paramètres de l’espace de travail appartiennent maintenant à cet espace actif.
5. Si l’espace manque, vérifiez l’adresse e-mail du compte connecté et l’acceptation de son invitation. Demandez au propriétaire de confirmer votre adhésion au lieu d’importer dans un espace au nom similaire.

Le changement d’espace de travail vous fait volontairement quitter la page de l’espace précédent. Rouvrez **Importations** après la transition, sans vous fier à une ancienne commande de destination restée dans un autre onglet.

### Sélectionnez le dossier de destination

1. Choisissez **Importations** dans la barre latérale. Le titre de la page est **Importer des fichiers**.
2. Dans **Options d’importation**, repérez **Dossier** avant d’ajouter des fichiers.
3. **Dossier racine** désigne le premier niveau accessible à ce membre dans l’espace actif. Un membre limité à un dossier est dirigé vers son ancrage attribué et ne peut pas écrire à la racine sans restriction de l’espace de travail.
4. Ouvrez la commande du dossier. Le titre du dialogue et l’action de confirmation sont **Sélectionner un dossier**.
5. Parcourez l’arborescence ou utilisez **Rechercher des dossiers…**. Le chemin des résultats aide à distinguer les noms identiques.
6. Sélectionnez le dossier voulu et choisissez **Sélectionner un dossier**. dosya indique **Importation ici** et précise que les nouveaux fichiers iront dans le dossier dont le nom est sélectionné.
7. Si vous pouvez créer des dossiers, utilisez **Nouveau dossier à la racine** ou **Nouveau dossier dans « _nom_ »**, saisissez le nom et choisissez **Créer**. La réussite affiche **Dossier créé**.

<figure class="help-screenshot">
  <a href="/screenshots/upload-destination-2026-10-10.webp"><img src="/screenshots/upload-destination-2026-10-10.webp" alt="Page d’importation dosya : choix de fichiers ou dossiers et destination réglée sur la racine au premier niveau." width="1160" height="570" loading="lazy" decoding="async" /></a>
  <figcaption>Vérifiez la commande <strong>Dossier</strong> avant de sélectionner les fichiers source. <strong>Dossier racine</strong> appartient à l’espace nommé dans la barre latérale. <a href="/screenshots/upload-destination-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

### Vérifiez la destination avec un fichier

1. Avec l’espace de travail et le dossier visibles, choisissez **Choisir des fichiers** et ajoutez le fichier de test sans données sensibles.
2. Suivez sa ligne dans **File d’importation**. **Dans la file d’attente** ou un pourcentage ne prouve pas qu’une copie est stockée.
3. Attendez **Terminé**.
4. Choisissez **Voir le fichier** pour ouvrir le résultat ou **Aller à l’emplacement** pour ouvrir son dossier.
5. Comparez le nom exact et la taille du fichier, puis revenez à **Importations** et resélectionnez la même destination pour le transfert important.

Les fichiers choisis depuis un groupe arrivent quand même dans un vrai dossier. Si l’en-tête annonce un placement au premier niveau et un ajout au groupe, vérifiez à la fois l’emplacement cloud et l’appartenance au groupe.

## Droits et règles des dossiers

- Un rôle sans `access_upload` n’a ni route Importations ni entrée dans la barre latérale.
- Un rôle qui accède à la page sans `upload_files` voit **Votre rôle n’autorise pas l’importation de fichiers** et **Adressez-vous à un propriétaire ou à un administrateur de l’espace de travail pour ajouter des fichiers ici.**
- Le serveur peut renvoyer **You don't have access to the upload page** ou **You don't have upload permission in this workspace** si le rôle a changé après le chargement de l’interface.
- Un membre limité à un dossier reçoit **This folder is outside the folder you're confined to** si la requête indique une destination hors de la sous-arborescence attribuée.
- Un dossier masqué, supprimé ou étranger n’est pas une destination utilisable. Un verrou complet renvoie l’état verrouillé du dossier et interdit l’écriture en dessous.
- Les règles de stockage, taille des fichiers, extension, stockage par membre et importations simultanées de l’espace de travail restent actives après le choix de destination.

## Si vous avez choisi le mauvais emplacement

Ne lancez pas une autre copie avant de savoir si la première est terminée. Utilisez **Voir le fichier** ou **Aller à l’emplacement** sur sa ligne, ou cherchez dans **Fichiers** de l’espace de travail enregistré sur cette ligne. Déplacez l’élément terminé si votre rôle le permet. Sinon, demandez à un propriétaire ou à un admin de déplacer l’élément. Supprimer la première copie avant de vérifier la correction peut effacer le seul transfert réussi.

## Résultat attendu

La ligne de test atteint **Terminé** et le fichier apparaît une seule fois dans le dossier voulu de l’espace de travail voulu. Le transfert important démarre ensuite avec cette même destination confirmée. Chaque fichier terminé peut s’ouvrir depuis son emplacement enregistré.

## Dépannage

**Le mauvais espace de travail est actif après le changement.** Attendez la fin de **Changement d’espace de travail…**, puis lisez le nom dans la barre latérale. Fermez les onglets périmés si deux espaces risquent d’être confondus.

**La recherche de dossiers ne trouve aucune occurrence.** Vérifiez l’espace de travail actif et l’orthographe. Votre rôle peut être limité à une autre sous-arborescence, ou le dossier avoir été masqué, déplacé ou supprimé.

**La création de dossier échoue.** Votre rôle peut ne pas autoriser la création, le parent peut être verrouillé ou le nom déjà pris par un enfant existant. Choisissez une destination existante accessible en écriture ou demandez à un administrateur de la créer.

**Le fichier terminé n’est pas à l’endroit prévu.** Vérifiez **Dossier racine**, l’espace de travail de la ligne et **Aller à l’emplacement** avant de réimporter. La première copie peut être valide dans un autre dossier.

## Guides associés

- [Importez des fichiers et dossiers](/uploading/files-and-folders)
- [Changez d’espace de travail en sécurité](/account/switch-workspaces)
- [Débloquez une importation refusée par la destination](/uploading/upload-destination-locked)
- [Vérifiez une importation de test](/uploading/upload-test-one-file)
- [Choisissez téléchargement direct ou archive ZIP](/uploading/download-choose-method)
