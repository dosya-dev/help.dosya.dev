---
{
  "articleId": "hc-import-dropbox",
  "locale": "fr",
  "revision": 1,
  "title": "Importez des fichiers et dossiers depuis Dropbox",
  "summary": "Connectez un compte Dropbox, choisissez des fichiers ou dossiers et vérifiez les copies dans l’espace de travail dosya sélectionné.",
  "category": "integrations",
  "articleSlug": "dropbox",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérifié en production le 11/10/2026 avec un compte Dropbox déjà connecté : navigation à la racine, envoi d’un fichier, transfert d’un SVG de 9 Ko à la racine de l’espace de travail choisi et ligne Fichiers terminée avec origine Import. Sources revues pour consentement, types incompatibles, dates sources, annulation et déconnexion. L’écran d’autorisation OAuth et les espaces d’équipe n’ont pas été retestés. Les captures de production remplacent identifiants de compte et noms sources pour préserver la confidentialité. Visuels et textes répétés revus selon les instructions existantes du guide et le sujet des captures. Migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement du produit ni aucune ressource image n’ont été modifiés.",
  "related": [
    "hc-upload-files",
    "hc-api-key"
  ],
  "keywords": [
    "fichiers Dropbox",
    "importation",
    "migration de fichiers",
    "documents Paper",
    "structure des dossiers",
    "compte connecté",
    "espace de travail",
    "déconnexion"
  ],
  "sourceRevision": 2,
  "sourceHash": "5e902fe581aa1bdd3b4bfa48beb55a6da9fdea288ba551d917aa1aed8fdb5d76"
}
---
Ouvrez **Intégrations → Dropbox** dans l’application web, sélectionnez **Connecter Dropbox**, puis **Importer depuis Dropbox** pour choisir des fichiers ou dossiers. Cette page importe au premier niveau de l’espace de travail choisi. Vérifiez les copies dans **Fichiers** avant de considérer la migration comme terminée.

## Avant de commencer

- Connectez-vous à [l’application dosya](https://app.dosya.dev) et choisissez l’espace de travail destinataire.
- Utilisez le compte Dropbox contenant les fichiers à copier.
- Votre rôle doit autoriser l’importation. Le stockage disponible et les règles de type et de taille de fichiers de l’espace de travail s’appliquent aussi.
- Commencez avec un petit dossier ou quelques fichiers temporaires aux noms absents de la destination.
- Ce processus ajoute des fichiers ordinaires à l’espace de travail. Il ne les place pas dans Vault et n’exige pas de clé API dosya.

## Étapes : connectez Dropbox

1. **Ouvrez la page de configuration.** Sélectionnez **Intégrations** dans la barre latérale, puis **Dropbox**, ou ouvrez la [configuration Dropbox](https://app.dosya.dev/integrations/dropbox).
2. **Vérifiez l’espace de travail.** Confirmez celui choisi avant d’importer. La page ne propose pas de choix de dossier de destination.
3. **Sélectionnez Connecter Dropbox.** Suivez les écrans de connexion Dropbox avec le compte voulu. Vérifiez la demande du fournisseur et acceptez-la si elle correspond à votre intention.
4. **Vérifiez Comptes connectés après la connexion.** L’adresse e-mail et l’ancienneté de connexion doivent apparaître. La connexion réussie ramène ici, sans lancer d’importation.
5. **Connectez un autre compte au besoin.** Répétez **Connecter Dropbox**. Chaque compte apparaît séparément.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-setup-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-setup-2026-10-11.webp" alt="Page Dropbox de l’application web dosya : Connecter Dropbox, Comptes connectés et Importer depuis Dropbox." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Utilisez <strong>Connecter Dropbox</strong> pour lier un compte, puis <strong>Importer depuis Dropbox</strong> pour choisir les copies. Cette capture montre la configuration dosya. <a href="/screenshots/import-dropbox-setup-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


## Étapes : sélectionnez et importez

1. **Ouvrez le sélecteur.** Choisissez **Importer depuis Dropbox**, ou **Importer** près d’un compte pour le présélectionner.
2. **Choisissez le compte source si proposé.** Avec plusieurs comptes Dropbox connectés, le sélecteur affiche leurs adresses e-mail. Changer de compte efface la sélection.
3. **Parcourez depuis Dossier racine.** Ouvrez un dossier par son nom. Revenez au parent par le fil d’Ariane et utilisez **En charger plus** si une autre page est disponible.
4. **Cochez les fichiers ou dossiers.** Cocher un dossier sélectionne toute son arborescence, dossier inclus. La sélection est conservée lorsque vous parcourez d’autres dossiers. Les cases des éléments **Importation impossible** sont désactivées.
5. **Vérifiez le pied de destination.** Il indique le nombre choisi et **Importation dans racine de l’espace** : le premier niveau de l’espace de travail sélectionné, pas le dernier dossier dosya consulté.
6. **Sélectionnez Importer.** La fenêtre se ferme après lancement et **Importation lancée** identifie le compte source. Avant cette étape, **Annuler** abandonne la sélection sans créer de tâche.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-picker-selected-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-picker-selected-2026-10-11.webp" alt="Sélecteur d’importation Dropbox : un fichier SVG coché, destination à la racine de l’espace de travail." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Choisissez les fichiers ou dossiers, confirmez la destination racine de l’espace de travail, puis sélectionnez <strong>Importer</strong>. Les noms sources ont été remplacés dans cette capture de production. <a href="/screenshots/import-dropbox-picker-selected-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


## Étapes : confirmez le résultat

1. **Suivez la progression.** La page affiche les importations Dropbox actives. **Fichiers** affiche celles de tous les fournisseurs. Les nombres peuvent croître pendant la préparation de l’arborescence. Le transfert peut afficher le nombre de fichiers, les octets et, après assez de mesures, la vitesse et le temps restant estimé.
2. **Revenez au besoin.** Une importation lancée tourne en arrière-plan et peut continuer après fermeture de l’onglet. Rouvrez la page Dropbox ou Fichiers pour connaître son état.
3. **Lisez le message final.** **Importation terminée** peut inclure des échecs ou éléments ignorés. Vérifiez ces nombres avant de présumer que tout a réussi.
4. **Ouvrez Fichiers dans l’espace de travail de destination.** Vérifiez le premier niveau, les dossiers choisis, la structure imbriquée et les noms. Ouvrez quelques copies pour contrôler le résultat avant une migration plus large.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-import-result-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-import-result-2026-10-11.webp" alt="Page Fichiers dosya : importation test d’un SVG Dropbox terminée, avec taille et origine Import." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>La copie test SVG terminée apparaît dans <strong>Fichiers</strong> avec sa taille et l’origine <strong>Import</strong>. Le nom source a été remplacé dans cette capture de production. <a href="/screenshots/import-dropbox-import-result-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


## Résultat attendu

Les fichiers choisis apparaissent au premier niveau de l’espace de travail. Les dossiers y apparaissent avec leur structure imbriquée. Les originaux restent dans Dropbox. Les copies importées ne suivent pas automatiquement les changements ultérieurs de Dropbox.

L’importation crée des fichiers. Elle ne recrée ni paramètres de partage Dropbox, ni historique des versions, ni processus de collaboration Dropbox. Gardez les originaux jusqu’à vérification du résultat.

## Limites

Seuls les fichiers et dossiers Dropbox téléchargeables sont acceptés. Paper et les autres éléments cloud natifs déclarés non téléchargeables sont marqués **Importation impossible**. Dans un dossier choisi, ils peuvent être ignorés même si le parent était sélectionnable. Si Dropbox le permet, exportez ou téléchargez un fichier adapté, puis [importez-le dans dosya](/uploading/files-and-folders).

Le sélecteur parcourt la racine et les dossiers du compte connecté, sans choix distinct d’espace d’équipe ou d’espace de noms. Vérifiez que chaque dossier d’équipe nécessaire apparaît et peut être sélectionné. Une connexion à un compte d’équipe ne garantit pas l’accès à toutes les zones visibles dans Dropbox.

Les dossiers réutilisent un dossier actif de même nom à destination. Deux dossiers sources de même nom au même emplacement peuvent donc fusionner. Un fichier dont le nom existe déjà à destination peut échouer : l’importateur ne propose ni écrasement ni renommage automatique. Vérifiez les copies existantes avant de renvoyer la même sélection.

Les fichiers découverts dans les dossiers choisis reprennent la date de modification originale fournie par Dropbox, sinon celle du serveur. Les fichiers choisis directement ne transmettent pas ces dates sources via le sélecteur. Dropbox ne fournit ni date de création originale pour ce processus ni dates de dossiers : elles peuvent être celles de l’importation. Des dates identiques ne suffisent pas à prouver la réussite.

Vous pouvez choisir jusqu’à **500 fichiers ou dossiers** par envoi. Un dossier choisi peut contenir davantage d’éléments : la limite compte les points de départ, pas tous les fichiers imbriqués. Le stockage, les règles de fichiers de l’espace de travail, les restrictions Dropbox et les limitations temporaires peuvent encore bloquer des transferts.

## Annulez, réessayez ou déconnectez

Utilisez **Annuler** sur la carte d’une importation active pour l’arrêter. Les fichiers terminés et dossiers créés restent dans dosya. L’annulation ne retire pas ces copies.

Une limitation temporaire entraîne une attente puis une reprise automatique. Pour une liste limitée, le sélecteur indique la reprise ; pour une erreur ordinaire, **Réessayer**. Les transferts sont automatiquement retentés en cas d’erreurs temporaires ordinaires, jusqu’à trois essais. Une tâche en échec ou annulée n’a pas de bouton manuel **Reprendre** ou **Réessayer**. Corrigez la cause, vérifiez les fichiers terminés, puis sélectionnez à nouveau les manquants.

Utilisez **Déconnecter** près du compte sur cette page ou dans **Profil → Intégrations** pour retirer la connexion enregistrée. Annulez d’abord toute importation active. Déconnecter retire la connexion et son historique d’importation, mais garde les fichiers terminés. Les autorisations de l’application chez Dropbox se gèrent séparément : ce bouton ne confirme pas leur révocation.

## Dépannage

**Le sélecteur affiche Aucun compte connecté pour le moment.** Choisissez **Connecter un compte**, terminez la connexion Dropbox et vérifiez Comptes connectés avant de réessayer.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-connect-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-connect-2026-10-11.webp" alt="Fenêtre Importer depuis Dropbox : « Aucun compte connecté pour le moment. » et bouton Connecter un compte." width="384" height="258" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Aucun compte connecté pour le moment.</strong> signifie qu’une connexion Dropbox est nécessaire avant toute sélection. Utilisez <strong>Connecter un compte</strong>. Cette capture ne montre ni l’écran de connexion Dropbox ni un transfert terminé. <a href="/screenshots/import-dropbox-connect-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


**La connexion renvoie une erreur.** Vérifiez le compte Dropbox choisi. Une tentative expirée exige de relancer **Connecter Dropbox**. Si vous avez refusé la connexion, ne réessayez que pour la terminer volontairement. Si l’erreur fournisseur ou d’enregistrement se répète, envoyez le message affiché et l’heure à [l’assistance privée](https://app.dosya.dev/support).

**Le compte doit être reconnecté.** Utilisez **Reconnecter** si proposé. Une tâche déjà en échec pour connexion expirée ne reprend pas automatiquement après reconnexion. Vérifiez ses fichiers terminés avant une nouvelle sélection.

**Importer est indisponible ou ne démarre pas.** Choisissez au moins un élément compatible et un espace de travail. Vérifiez le droit d’importer et la connexion du compte. Si le lancement échoue, le sélecteur reste ouvert avec une erreur et garde la sélection.

**Paper ou un dossier d’équipe manque.** Consultez les limites ci-dessus. Resélectionner le parent ne rend pas importable un élément non téléchargeable. Vérifiez le compte Dropbox source et les dossiers réellement affichés.

**Le résultat est incomplet.** Vérifiez les échecs, les éléments ignorés, le stockage et les règles de l’espace de travail. Le transfert d’un élément source déplacé ou retiré pendant la tâche peut échouer, comme celui d’un fichier dont le nom est déjà présent à destination. Vérifiez les fichiers importés avant une nouvelle tâche.

## Questions fréquentes

### Est-ce une synchronisation Dropbox continue ?

Non. Elle copie les éléments choisis. Les changements ultérieurs dans Dropbox ne mettent pas automatiquement ces copies à jour.

### Puis-je importer Dropbox Paper ?

Paper et les autres éléments déclarés non téléchargeables par Dropbox sont incompatibles. Si Dropbox propose un export, exportez un fichier adapté et importez-le séparément.

### Puis-je choisir un dossier de destination ou fermer l’onglet ?

Cette page importe à la racine de l’espace de travail choisi, sans choix de dossier de destination. Après **Importation lancée**, la tâche peut continuer après fermeture de l’onglet. Revenez à la page de configuration ou à Fichiers pour vérifier le résultat.

### Déconnecter supprime-t-il mes copies ?

Non. Les copies terminées restent dans dosya. Annulez d’abord l’importation active, puis utilisez Déconnecter pour retirer la connexion enregistrée et son historique.

## Guides associés

- [Importez des fichiers et dossiers](/uploading/files-and-folders) pour les fichiers téléchargés ou exportés séparément.
- [Gérez les clés API](/developers/api-key) pour les intégrations de protocoles ou outils distincts. L’importateur Dropbox intégré n’en exige pas.