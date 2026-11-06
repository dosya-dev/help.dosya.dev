---
{
  "articleId": "hc-import-google-drive",
  "locale": "fr",
  "revision": 1,
  "title": "Importez des fichiers et dossiers depuis Google Drive",
  "summary": "Importez les copies Google Drive dans l’espace de travail choisi, comprenez les conversions et les limites exactes de transfert, puis récupérez les tâches incomplètes sans renvoyer les fichiers déjà importés.",
  "category": "integrations",
  "articleSlug": "google-drive",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérifié en production le 11/10/2026 avec un compte Google déjà connecté : choix du compte, navigation à la racine, libellés des éléments incompatibles, envoi d’un fichier, transfert d’un ODT de 1,3 Mo à la racine de l’espace de travail choisi et ligne Fichiers terminée avec origine Import. Sources revues pour consentement, formats d’export Google natifs, annulation, déconnexion, raccourcis et limites. L’écran d’autorisation OAuth et l’export de documents Google natifs n’ont pas été retestés. Les captures de production remplacent identifiants de compte et noms sources pour la confidentialité. Visuels et textes répétés revus selon les instructions existantes du guide et le sujet des captures. Migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement du produit ni aucune ressource image n’ont été modifiés. Revue complémentaire des sources le 14/10/2026 : src/pages/integration/google-drive.astro ; apps/web/src/pages/integrations/google.tsx ; apps/web/src/components/cloud-import/provider-picker-dialog.tsx ; apps/web/src/components/cloud-import/use-cloud-browser.ts ; apps/web/src/components/cloud-import/import-progress-card.tsx ; apps/api/src/lib/cloud-import/adapters/google.ts ; apps/api/src/lib/cloud-import/adapters/google.unit.test.ts ; apps/api/src/lib/cloud-import/constants.ts ; apps/api/src/lib/cloud-import/transfer.ts ; apps/api/src/lib/cloud-import/durable-object.ts ; apps/api/src/lib/cloud-import/tick.ts ; apps/api/src/lib/cloud-import/discover-d1.ts ; apps/api/src/pages/api/cloud/imports/index.ts ; apps/api/src/pages/api/cloud/connect/[provider].ts ; apps/api/src/pages/api/cloud/callback/[provider].ts ; apps/api/src/pages/api/cloud/accounts/[id].ts ; apps/api/src/lib/upload/extension-policy.ts ; apps/api/src/lib/quota.ts ; apps/api/src/lib/oauth-state.ts. Les quatre captures de production et la portée initiale limitée sont conservées. Nouveaux détails revus sur source, aucune nouvelle modification en production. Références officielles : https://developers.google.com/workspace/drive/api/reference/rest/v3/files/export ; https://support.google.com/drive/answer/9700156?hl=en ; https://developers.google.com/identity/protocols/oauth2/scopes#drive. Vérification ciblée le 23/10/2026 : apps/api/src/lib/cloud-import/transfer.ts contrôle le nom final pour les règles d’extension, les tailles déclarées ou du fournisseur pour les limites par fichier, les octets réellement transmis pour le contrôle de taille du flux, et les octets mesurés pour le quota de stockage. Seule cette distinction a été corrigée. Aucune requête en production.",
  "related": [
    "hc-upload-files",
    "hc-api-key"
  ],
  "keywords": [
    "fichiers Google Drive",
    "importation",
    "migration de fichiers",
    "documents Google Docs",
    "classeurs Google Sheets",
    "fichiers PDF",
    "fichiers XLSX",
    "lecteur partagé",
    "raccourci",
    "espace de travail"
  ],
  "sourceRevision": 4,
  "sourceHash": "281f492df1fe9834bf138027ca8f40382bffaf6dabd64176a3f41c7368392f8b"
}
---
Ouvrez **Intégrations → Google Drive** dans l’application web, sélectionnez **Connecter Google Drive**, puis **Importer depuis Google Drive** pour choisir des fichiers ou dossiers. Cette page importe au premier niveau de l’espace de travail choisi. Vérifiez les copies dans **Fichiers** avant de considérer la migration comme terminée.

## Avant de commencer

- Connectez-vous à [l’application dosya](https://app.dosya.dev) et choisissez l’espace de travail destinataire.
- Utilisez le compte Google contenant les éléments à copier. Connecter Drive est distinct de la connexion à dosya avec Google.
- Votre rôle doit autoriser l’importation. Le stockage disponible et les règles de type et de taille de fichiers de l’espace de travail s’appliquent aussi.
- Commencez avec un petit dossier ou quelques fichiers temporaires aux noms absents de la destination.
- Ce processus ajoute des fichiers ordinaires à l’espace de travail. Il ne les place pas dans Vault et n’exige pas de créer une clé API dosya.

## Étapes : connectez Google Drive

1. **Ouvrez la page de configuration.** Choisissez **Intégrations** dans la barre latérale, puis **Google Drive**, ou ouvrez la [configuration Google Drive](https://app.dosya.dev/integrations/google).
2. **Vérifiez l’espace de travail.** Confirmez celui choisi avant d’importer. La page ne propose pas de choix de dossier de destination.
3. **Sélectionnez Connecter Google Drive.** Le droit Drive demandé est en lecture seule, avec l’identité e-mail/profil et un accès hors ligne pour renouveler le jeton des importations en arrière-plan. Suivez les écrans Google avec le compte voulu. Vérifiez la demande et acceptez-la si elle correspond à votre intention.
4. **Vérifiez Comptes connectés après la connexion.** L’adresse e-mail et l’ancienneté de connexion doivent apparaître. La réussite ramène ici, sans lancer d’importation.
5. **Connectez un autre compte au besoin.** Répétez **Connecter Google Drive**. Chaque compte apparaît séparément. Les connexions appartiennent à l’utilisateur dosya : changer d’espace de travail ne crée pas une autre connexion Google. Choisissez séparément la destination de chaque importation.

<figure class="help-screenshot">
  <a href="/screenshots/import-google-setup-2026-10-11.webp">
    <img src="/screenshots/import-google-setup-2026-10-11.webp" alt="Page Google Drive de l’application web dosya : Connecter Google Drive, Comptes connectés et Importer depuis Google Drive." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Utilisez <strong>Connecter Google Drive</strong> pour lier un compte, puis <strong>Importer depuis Google Drive</strong> pour choisir les copies. Cette capture montre la configuration dosya. <a href="/screenshots/import-google-setup-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


## Étapes : sélectionnez et importez

1. **Ouvrez le sélecteur.** Choisissez **Importer depuis Google Drive**, ou **Importer** près d’un compte pour le présélectionner.
2. **Choisissez le compte source si proposé.** Avec plusieurs comptes Google, le sélecteur affiche leurs adresses e-mail. Changer de compte efface la sélection.
3. **Parcourez depuis Dossier racine.** Ouvrez un dossier par son nom. Revenez au parent par le fil d’Ariane et utilisez **En charger plus** si une autre page existe. La liste demande jusqu’à 100 entrées par page. Une page vide ou courte n’est pas le dossier complet si une suite est proposée.
4. **Cochez les éléments.** Un dossier coché inclut toute son arborescence, dossier inclus. Les sélections sont conservées lorsque vous parcourez d’autres dossiers. Les cases des éléments **Importation impossible** sont désactivées.
5. **Vérifiez les conversions Google.** Les documents compatibles indiquent une extension après **sera importé au format**. Consultez le tableau avant de les choisir.
6. **Vérifiez le pied de fenêtre.** Il indique le nombre choisi et **Importation dans racine de l’espace** : le premier niveau de l’espace de travail sélectionné, pas le dernier dossier dosya consulté.
7. **Sélectionnez Importer.** La fenêtre se ferme après lancement et **Importation lancée** identifie le compte source. Avant cette étape, **Annuler** abandonne la sélection sans lancer de tâche.

<figure class="help-screenshot">
  <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">
    <img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="Sélecteur d’importation Google Drive : un élément coché, destination à la racine de l’espace de travail en bas." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Cochez les fichiers ou dossiers, puis vérifiez la destination en bas avant de sélectionner <strong>Importer</strong>. Cette capture de production remplace l’identifiant du compte et les noms sources pour préserver la confidentialité. <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


## Étapes : confirmez le résultat

1. **Suivez la progression.** La page affiche les importations actives du fournisseur. **Fichiers** affiche celles de tous les fournisseurs. Les nombres peuvent croître pendant la préparation de l’arborescence de dossiers. Le transfert peut afficher le nombre de fichiers, les octets et, après assez de mesures, la vitesse et le temps restant estimé.
2. **Revenez au besoin.** L’importation lancée tourne en arrière-plan et peut continuer après fermeture de l’onglet. Rouvrez la page du fournisseur ou Fichiers pour connaître son état.
3. **Lisez le message final.** **Importation terminée** peut inclure des échecs ou éléments ignorés. En leur présence, il ne prouve pas que tous les éléments ont réussi.
4. **Ouvrez Fichiers dans l’espace de travail de destination.** Vérifiez le premier niveau, la structure, les noms et les formats convertis. Ouvrez quelques copies pour les comparer au résultat attendu.

<figure class="help-screenshot">
  <a href="/screenshots/import-google-import-result-2026-10-11.webp">
    <img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="Page Fichiers dosya : importation test Google Drive terminée, avec taille et origine Import." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>La copie test terminée apparaît dans <strong>Fichiers</strong> à la racine de l’espace de travail. Son nom source a été remplacé dans cette capture de production. La taille et l’origine <strong>Import</strong> restent inchangées. <a href="/screenshots/import-google-import-result-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


## Résultat attendu

Les fichiers choisis apparaissent au premier niveau de l’espace de travail. Les dossiers y apparaissent avec leur structure imbriquée. Les originaux restent dans Google Drive. Les copies importées ne suivent pas automatiquement les changements ultérieurs de Google Drive.

L’importation crée des fichiers, sans recréer les paramètres de partage Google, l’historique des révisions ni le processus de collaboration Google. Gardez les originaux jusqu’à vérification du résultat.

## Documents Google, raccourcis et limites

L’importateur choisit automatiquement ces formats d’export :

<div class="help-table" role="region" aria-label="Google document import formats; scroll horizontally on narrow screens" tabindex="0">
<table>
<thead><tr><th scope="col">Élément Google</th><th scope="col">Format importé</th></tr></thead>
<tbody>
<tr><th scope="row">Google Docs</th><td>PDF (.pdf)</td></tr>
<tr><th scope="row">Google Sheets</th><td>Classeur Excel (.xlsx)</td></tr>
<tr><th scope="row">Google Slides</th><td>PDF (.pdf)</td></tr>
<tr><th scope="row">Google Drawings</th><td>PDF (.pdf)</td></tr>
</tbody>
</table>
</div>


La fenêtre d’importation ne propose pas de choix de format d’export. Les autres types Google natifs, dont Google Forms, sont incompatibles. Les fichiers ordinaires importés dans Drive gardent leur format.

La connexion Drive demande un accès en lecture seule : l’importation ne peut ni supprimer ni modifier les originaux Google. Google limite à **10 Mo** le résultat de son point d’accès d’export de documents. Cette limite concerne cet export, pas les fichiers Drive ordinaires. Si un export échoue, téléchargez un format adapté depuis Google, puis [importez-le dans dosya](/uploading/files-and-folders). Consultez la [documentation Google sur l’export](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/export).

Le sélecteur part de la racine Drive, sans choix distinct **Partagés avec moi** ou **Shared drives**. L’importateur accepte la cible d’un raccourci accessible, même un dossier, si la cible originale reste disponible pour le compte Google connecté. Un raccourci dans My Drive peut rendre un élément partagé accessible, sans changer ses droits Google. Suivez les [conseils Google sur les raccourcis](https://support.google.com/drive/answer/9700156?hl=en) et vérifiez sa présence dans le sélecteur. Un raccourci cassé peut être inaccessible ou échouer à l’importation.

Les dossiers réutilisent un dossier actif de même nom à destination. Deux dossiers sources de même nom au même emplacement peuvent donc fusionner. Un fichier dont le nom existe déjà à destination peut échouer : l’importateur ne propose ni écrasement ni renommage automatique. Choisissez une destination claire et vérifiez le résultat avant de renvoyer la sélection.

Vous pouvez choisir jusqu’à **500 fichiers ou dossiers** par envoi. Un dossier peut en contenir davantage : la limite compte les points de départ, pas tous les fichiers imbriqués. Le stockage, les règles de fichiers, les restrictions Google et les limitations temporaires du service peuvent bloquer des transferts. L’importateur contrôle le nom exporté final selon les règles d’extension de l’espace de travail. Il vérifie la taille par fichier avec les tailles déclarées ou fournies par le fournisseur, puis les octets réels des contenus transmis en flux. Les octets transférés sont comparés au stockage disponible. Les fichiers ordinaires de taille connue utilisent des plages dès 10 Mio. Les exports en flux ou contenus de taille inconnue ont une borne de sécurité de 32 Mio dans l’importateur, en plus de la limite Google. Ces limites de mode de transfert ne plafonnent pas tous les fichiers Drive à 32 Mio.

## Annulez, réessayez ou déconnectez

Utilisez **Annuler** sur la carte d’une importation active pour l’arrêter. Les fichiers terminés et les dossiers créés restent dans dosya : l’annulation ne retire pas les copies. Vérifiez Fichiers avant une nouvelle tâche.

Les limitations temporaires entraînent attente et reprise automatiques. Un 429 Google utilise Retry-After, sinon 30 secondes. Les 403 reconnus comme liés aux quotas Google imposent aussi une attente de 30 secondes. Ces délais ne consomment pas les trois essais par élément en cas d’erreur ordinaire. Le sélecteur indique la reprise pour une liste limitée et **Réessayer** pour une erreur ordinaire. Les transferts sont aussi retentés en cas d’erreurs temporaires ordinaires, jusqu’à trois essais. Les refus de type ou taille et les erreurs de verrou de sauvegarde font échouer aussitôt l’élément. Ne plus être membre de l’espace de travail arrête la tâche. Aucun délai fixe de progression ou de fin : la découverte des dossiers, les attentes du fournisseur, les octets des fichiers et les contrôles de destination déterminent la durée. Une tâche en échec ou annulée n’a pas de bouton manuel **Reprendre** ou **Réessayer**. Corrigez la cause, vérifiez les fichiers terminés et sélectionnez à nouveau les manquants.

Pour retirer la connexion, utilisez **Déconnecter** près du compte sur cette page ou dans **Profil → Intégrations**. Annulez d’abord toute importation active. Déconnecter retire la connexion et son historique, mais garde les fichiers terminés. La suppression ultérieure des copies passe par les commandes ordinaires de fichiers/corbeille dosya, sans retirer les originaux de Drive. La purge d’une copie dosya est irréversible. Les autorisations de l’application chez Google se gèrent séparément : ce bouton ne confirme pas leur révocation.

## Dépannage

**Le sélecteur affiche Aucun compte connecté pour le moment.** Choisissez **Connecter un compte**, terminez la connexion Google et vérifiez Comptes connectés avant de réessayer. Se connecter à dosya avec Google seul ne réalise pas cette connexion.

<figure class="help-screenshot">
  <a href="/screenshots/import-google-connect-2026-10-11.webp">
    <img src="/screenshots/import-google-connect-2026-10-11.webp" alt="Fenêtre Importer depuis Google Drive : « Aucun compte connecté pour le moment. » et bouton Connecter un compte." width="384" height="258" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Aucun compte connecté pour le moment.</strong> signifie qu’une connexion Drive est nécessaire avant toute sélection. Utilisez <strong>Connecter un compte</strong>. Cette capture ne montre ni l’écran de connexion Google ni un transfert terminé. <a href="/screenshots/import-google-connect-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>


**La connexion renvoie une erreur.** Une tentative expirée exige de relancer **Connecter Google Drive**. Si vous avez refusé, ne réessayez que pour terminer volontairement la connexion. Si l’erreur fournisseur ou d’enregistrement se répète, notez le message affiché et l’heure pour [l’assistance privée](https://app.dosya.dev/support).

**Le compte doit être reconnecté.** Un message tel que **Google Drive access was revoked or is insufficient for download. Please reconnect.** signale un problème d’authentification fournisseur. Utilisez **Reconnecter** si proposé. Une importation déjà en échec pour connexion expirée ne reprend pas automatiquement après reconnexion. Vérifiez ses fichiers terminés avant une nouvelle sélection.

**Importer est indisponible ou ne démarre pas.** **Select at least one file or folder**, **Select at most 500 items at once**, **No upload permission** et **Not a member of this workspace** indiquent des refus de sélection ou d’accès. Choisissez au moins un élément compatible et un espace de travail. Vérifiez le droit d’importer, la connexion du compte et tout message d’erreur. Un échec de lancement garde le sélecteur ouvert pour corriger le problème sans perdre la sélection.

**Un élément manque ou est ignoré.** Vérifiez le compte source, le dossier et la cible du raccourci Google. Consultez le tableau des types acceptés et les restrictions de téléchargement/export Google. Des éléments dans un dossier choisi peuvent être ignorés même si le parent était sélectionnable.

**Le résultat est incomplet.** Vérifiez les échecs, les éléments ignorés, le stockage et les règles de l’espace de travail. Les noms de fichiers existants et les exports Google en échec sont des causes possibles. Ne renvoyez pas un gros dossier entier sans vérifier les copies présentes.

## Questions fréquentes

### Puis-je importer dans un dossier dosya choisi ?

La page Google actuelle importe à la racine de l’espace de travail choisi, sans choix de dossier de destination. Organisez ensuite les copies terminées dans Fichiers selon les droits de votre rôle.

### Puis-je fermer l’onglet pendant une importation ?

Oui, après **Importation lancée**. La tâche en arrière-plan continue indépendamment de l’onglet. Revenez à la page de configuration ou à Fichiers pour vérifier la fin et les éventuels échecs.

### Google Docs reste-t-il modifiable dans son format natif ?

L’importateur crée des PDF pour Docs, Slides et Drawings et des classeurs XLSX pour Sheets. Il ne crée pas de session d’édition Google native dans dosya et ne propose pas d’autres formats dans ce sélecteur.

### Annuler ou déconnecter retire-t-il les copies terminées ?

Non. Les fichiers terminés restent. Annuler arrête une tâche active. Déconnecter retire la connexion du compte et l’historique d’importation. Vérifiez séparément la destination pour organiser ou supprimer ses copies.

## Guides associés

- [Importez des fichiers et dossiers](/uploading/files-and-folders) pour les fichiers téléchargés ou exportés séparément.
- [Gérez les clés API](/developers/api-key) pour les intégrations de protocoles ou outils distincts. L’importateur Drive intégré n’en exige pas.