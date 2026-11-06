---
{
  "articleId": "hc-import-onedrive",
  "locale": "fr",
  "revision": 1,
  "title": "Importez des fichiers et dossiers depuis OneDrive",
  "summary": "Connectez un compte Microsoft, choisissez des fichiers ou dossiers OneDrive et vérifiez les copies dans l’espace de travail dosya sélectionné.",
  "category": "integrations",
  "articleSlug": "onedrive",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérifié en production le 11/10/2026 avec un compte Microsoft personnel déjà connecté : navigation à la racine, Réessayer réussi après une erreur passagère de chargement de la liste, gestion de Personal Vault incompatible, envoi d’un fichier, transfert d’un PPTX de 29 Ko à la racine de l’espace de travail choisi et ligne Fichiers terminée avec origine Import. Sources revues pour consentement, annulation et déconnexion. L’écran d’autorisation OAuth et un compte professionnel ou scolaire n’ont pas été retestés. Les captures de production remplacent identifiants de compte et noms sources pour la confidentialité. Visuels et textes répétés revus selon les instructions existantes du guide et le sujet des captures. Migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement du produit ni aucune ressource image n’ont été modifiés.",
  "related": [
    "hc-upload-files",
    "hc-api-key"
  ],
  "keywords": [
    "fichiers OneDrive",
    "compte Microsoft",
    "importation",
    "migration de fichiers",
    "fichiers Office",
    "carnets OneNote",
    "compte personnel",
    "compte professionnel",
    "compte scolaire",
    "espace de travail"
  ],
  "sourceRevision": 2,
  "sourceHash": "98385ace667d61eed11c7c0d3d64683ab22fe2d4fb61a4b82c8b6c603a353593"
}
---
Ouvrez **Intégrations → OneDrive** dans l’application web, sélectionnez **Connecter OneDrive**, puis **Importer depuis OneDrive** pour choisir des fichiers ou dossiers. Cette page importe au premier niveau de l’espace de travail choisi. Vérifiez les copies dans **Fichiers** avant de considérer la migration comme terminée.

## Avant de commencer

- Connectez-vous à [l’application dosya](https://app.dosya.dev) et choisissez l’espace de travail destinataire.
- Utilisez le compte Microsoft contenant les éléments OneDrive. La connexion est conçue pour les comptes personnels, professionnels et scolaires. Les règles de connexion ou d’applications d’une organisation peuvent toutefois l’empêcher.
- Votre rôle doit autoriser l’importation. Le stockage disponible et les règles de type et de taille de fichiers de l’espace de travail s’appliquent aussi.
- Commencez avec un petit dossier ou quelques fichiers temporaires aux noms absents de la destination.
- Ce processus ajoute des fichiers ordinaires à l’espace de travail. Il ne les place pas dans Vault et n’exige pas de clé API dosya.

## Étapes : connectez OneDrive

1. **Ouvrez la page de configuration.** Sélectionnez **Intégrations** dans la barre latérale, puis **OneDrive**, ou ouvrez la [configuration OneDrive](https://app.dosya.dev/integrations/onedrive).
2. **Vérifiez l’espace de travail.** Confirmez celui choisi avant d’importer. La page ne propose pas de choix de dossier de destination.
3. **Sélectionnez Connecter OneDrive.** Suivez les écrans de connexion Microsoft avec le compte personnel, professionnel ou scolaire voulu. Vérifiez la demande du fournisseur et acceptez-la si elle correspond à votre intention.
4. **Vérifiez Comptes connectés après la connexion.** L’adresse e-mail et l’ancienneté de connexion doivent apparaître. La connexion réussie ramène ici, sans lancer d’importation.
5. **Connectez un autre compte au besoin.** Répétez **Connecter OneDrive**. Chaque compte Microsoft apparaît séparément.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-setup-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-setup-2026-10-11.webp" alt="Page OneDrive de l’application web dosya : Connecter OneDrive, Comptes connectés et Importer depuis OneDrive." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Utilisez <strong>Connecter OneDrive</strong> pour lier un compte Microsoft, puis <strong>Importer depuis OneDrive</strong> pour choisir les copies. Cette capture montre la configuration dosya. <a href="/screenshots/import-onedrive-setup-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


## Étapes : sélectionnez et importez

1. **Ouvrez le sélecteur.** Choisissez **Importer depuis OneDrive**, ou **Importer** près d’un compte pour le présélectionner.
2. **Choisissez le compte source si proposé.** Avec plusieurs comptes Microsoft connectés, le sélecteur affiche leurs adresses e-mail. Changer de compte efface la sélection.
3. **Parcourez depuis Dossier racine.** Ouvrez un dossier par son nom. Revenez au parent par le fil d’Ariane et utilisez **En charger plus** si une autre page est disponible.
4. **Cochez les fichiers ou dossiers.** Cocher un dossier sélectionne toute son arborescence, dossier inclus. La sélection est conservée lorsque vous parcourez d’autres dossiers. Les cases des éléments **Importation impossible** sont désactivées.
5. **Vérifiez le pied de destination.** Il indique le nombre choisi et **Importation dans racine de l’espace** : le premier niveau de l’espace de travail sélectionné, pas le dernier dossier dosya consulté.
6. **Sélectionnez Importer.** La fenêtre se ferme après lancement et **Importation lancée** identifie le compte source. Avant cette étape, **Annuler** abandonne la sélection sans créer de tâche.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-picker-selected-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-picker-selected-2026-10-11.webp" alt="Sélecteur d’importation OneDrive : un fichier PowerPoint coché, destination à la racine de l’espace de travail." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Choisissez les éléments à copier, vérifiez la destination racine de l’espace de travail, puis sélectionnez <strong>Importer</strong>. La ligne désactivée montre un élément OneDrive incompatible. Les noms sources ont été remplacés dans cette capture de production. <a href="/screenshots/import-onedrive-picker-selected-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


## Étapes : confirmez le résultat

1. **Suivez la progression.** La page affiche les importations OneDrive actives. **Fichiers** affiche celles de tous les fournisseurs. Les nombres peuvent croître pendant la préparation de l’arborescence. Le transfert peut afficher le nombre de fichiers, les octets et, après assez de mesures, la vitesse et le temps restant estimé.
2. **Revenez au besoin.** Une importation lancée tourne en arrière-plan et peut continuer après fermeture de l’onglet. Rouvrez la page OneDrive ou Fichiers pour connaître son état.
3. **Lisez le message final.** **Importation terminée** peut inclure des échecs ou éléments ignorés. Vérifiez ces nombres avant de présumer que tout a réussi.
4. **Ouvrez Fichiers dans l’espace de travail de destination.** Vérifiez le premier niveau, les dossiers choisis et la structure imbriquée. Ouvrez quelques copies, dont un fichier Office si vous en avez choisi un.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-import-result-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-import-result-2026-10-11.webp" alt="Page Fichiers dosya : importation test PowerPoint OneDrive terminée, avec taille et origine Import." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>La copie test PowerPoint terminée apparaît dans <strong>Fichiers</strong> avec sa taille et l’origine <strong>Import</strong>. Le nom source a été remplacé dans cette capture de production. <a href="/screenshots/import-onedrive-import-result-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


## Résultat attendu

Les fichiers choisis apparaissent au premier niveau de l’espace de travail. Les dossiers y apparaissent avec leur structure imbriquée. Les originaux restent dans OneDrive. Les copies importées ne suivent pas automatiquement les changements ultérieurs d’OneDrive.

Les fichiers Word, Excel et PowerPoint ordinaires gardent leur format. L’importation ne recrée ni paramètres de partage Microsoft, ni historique des versions, ni processus de collaboration Microsoft. Gardez les originaux jusqu’à vérification du résultat.

## Limites

Le sélecteur parcourt le OneDrive propre au compte connecté. Il ne propose pas de choix de site SharePoint, de bibliothèque Teams ou de lecteur partagé. Ne présumez pas que tous les éléments visibles ailleurs dans Microsoft 365 apparaîtront ici.

Les blocs-notes OneNote et autres éléments de type paquet sont incompatibles. Un élément sans type reconnu de fichier téléchargeable ou de dossier est aussi marqué **Importation impossible**. Dans un dossier choisi, un élément incompatible peut être ignoré même si son parent était sélectionnable. Si Microsoft le permet, exportez ou téléchargez un fichier adapté pour le contenu non importable, puis [importez ce fichier dans dosya](/uploading/files-and-folders).

Les dossiers réutilisent un dossier actif de même nom à destination. Deux dossiers sources de même nom au même emplacement peuvent donc fusionner. Un fichier dont le nom existe déjà à destination peut échouer : l’importateur ne propose ni écrasement ni renommage automatique. Vérifiez les copies existantes avant de renvoyer la même sélection.

Vous pouvez choisir jusqu’à **500 fichiers ou dossiers** par envoi. Un dossier choisi peut contenir davantage d’éléments : la limite compte les points de départ, pas tous les fichiers imbriqués. Le stockage, les règles de fichiers de l’espace de travail, les restrictions Microsoft et les limitations temporaires peuvent encore bloquer des transferts.

## Annulez, réessayez ou déconnectez

Utilisez **Annuler** sur la carte d’une importation active pour l’arrêter. Les fichiers terminés et dossiers créés restent dans dosya. L’annulation ne retire pas ces copies.

Une limitation temporaire entraîne une attente puis une reprise automatique. Pour une liste limitée, le sélecteur indique la reprise ; pour une erreur ordinaire, **Réessayer**. Les transferts sont automatiquement retentés en cas d’erreurs temporaires ordinaires, jusqu’à trois essais. Une tâche en échec ou annulée n’a pas de bouton manuel **Reprendre** ou **Réessayer**. Corrigez la cause, vérifiez les fichiers terminés, puis sélectionnez à nouveau les manquants.

Utilisez **Déconnecter** près du compte sur cette page ou dans **Profil → Intégrations** pour retirer la connexion enregistrée. Annulez d’abord toute importation active. Déconnecter retire la connexion et son historique d’importation, mais garde les fichiers terminés. Les autorisations de l’application chez Microsoft se gèrent séparément : ce bouton ne confirme pas leur révocation.

## Dépannage

**Le sélecteur affiche Aucun compte connecté pour le moment.** Choisissez **Connecter un compte**, terminez la connexion Microsoft et vérifiez Comptes connectés avant de réessayer.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-connect-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-connect-2026-10-11.webp" alt="Fenêtre Importer depuis OneDrive : « Aucun compte connecté pour le moment. » et bouton Connecter un compte." width="384" height="258" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Aucun compte connecté pour le moment.</strong> signifie qu’une connexion OneDrive est nécessaire avant toute sélection. Utilisez <strong>Connecter un compte</strong>. Cette capture ne montre ni l’écran de connexion Microsoft ni un transfert terminé. <a href="/screenshots/import-onedrive-connect-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


**Microsoft refuse la connexion.** Vérifiez le compte choisi. Une organisation professionnelle ou scolaire peut appliquer ses propres règles d’applications : demandez à son administrateur d’examiner l’erreur Microsoft affichée. Une tentative expirée exige de relancer **Connecter OneDrive**. Envoyez les erreurs de configuration persistantes à [l’assistance privée](https://app.dosya.dev/support), avec l’heure et le message affiché.

**Le compte doit être reconnecté.** Utilisez **Reconnecter** si proposé. Une tâche déjà en échec pour connexion expirée ne reprend pas automatiquement après reconnexion. Vérifiez ses fichiers terminés avant une nouvelle sélection.

**Importer est indisponible ou ne démarre pas.** Choisissez au moins un élément compatible et un espace de travail. Vérifiez le droit d’importer et la connexion du compte. Si le lancement échoue, le sélecteur reste ouvert avec une erreur et garde la sélection.

**Un bloc-notes OneNote ou une bibliothèque partagée manque.** Consultez les limites ci-dessus. Resélectionner le parent ne rend pas importable un élément incompatible. Pour un fichier ordinaire absent, vérifiez le compte, le dossier source et les restrictions Microsoft de téléchargement.

**Le résultat est incomplet.** Vérifiez les échecs, les éléments ignorés, le stockage et les règles de l’espace de travail. Des noms de fichiers existants ou des sources indisponibles peuvent bloquer un transfert. Vérifiez les fichiers présents avant une nouvelle tâche.

## Questions fréquentes

### Puis-je utiliser un compte Microsoft personnel ?

La connexion est conçue pour les comptes personnels, professionnels et scolaires. Connectez le compte contenant les fichiers OneDrive et vérifiez son adresse e-mail dans Comptes connectés.

### Faut-il convertir les fichiers Office ?

Les fichiers Word, Excel et PowerPoint ordinaires sont importés dans leur format existant. Les blocs-notes OneNote constituent un type de paquet distinct, incompatible.

### Puis-je fermer l’onglet ou reprendre une tâche annulée ?

Une importation lancée peut continuer après fermeture de l’onglet. L’annulation arrête la tâche, sans commande Reprendre. Vérifiez les copies terminées et lancez au besoin une nouvelle sélection des manquants.

### Puis-je choisir un dossier de destination ou garder le partage Microsoft ?

Cette page importe à la racine de l’espace de travail choisi, sans choix de dossier de destination. Elle crée des copies de fichiers sans recréer les paramètres de partage Microsoft. Organisez ou partagez les copies terminées séparément dans dosya.

## Guides associés

- [Importez des fichiers et dossiers](/uploading/files-and-folders) pour les fichiers téléchargés ou exportés séparément.
- [Gérez les clés API](/developers/api-key) pour les intégrations de protocoles ou outils distincts. L’importateur OneDrive intégré n’en exige pas.