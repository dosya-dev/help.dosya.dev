---
{
  "articleId": "hc-zapier-connect",
  "locale": "fr",
  "revision": 1,
  "title": "Connecter Zapier et créer votre première automatisation de fichiers",
  "summary": "Créez une clé API compatible, ajoutez dosya à Zapier et créez une automatisation New File qui génère un lien de partage pour le fichier témoin importé.",
  "category": "integrations",
  "articleSlug": "zapier",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Page de configuration Zapier dosya, exigences d’authentification, déclencheur New File et source Create Share Link examinés le 10/10/2026. Les captures réelles de configuration locale et de clé API utilisent un compte jetable. Connexion SDK réelle, recherche d’échantillon New File et Create Share Link vérifiés sur l’API locale isolée, hors événements de nouvelles versions. Instructions de l’éditeur vérifiées dans l’aide officielle actuelle. Éditeur Zapier en ligne, rappels du fournisseur et exécution publiée non vérifiés : ce parcours comprend des contrôles explicites à réaliser. Visuels et textes répétés revus selon les instructions existantes du guide et le sujet des captures. Migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement produit ni image modifiés.",
  "related": [
    "hc-api-key",
    "hc-upload-files",
    "hc-create-link",
    "hc-revoke-link"
  ],
  "keywords": [
    "intégration Zapier",
    "automatisation Zap",
    "automatisation",
    "clé API",
    "Accès total",
    "déclencheur New File",
    "action Create Share Link",
    "déclencheur",
    "espace de travail",
    "invitation"
  ],
  "sourceRevision": 2,
  "sourceHash": "a44222f24ceb4310283d9d58bf7fe4cb13f377aa0f7c5b1950a92d80369803df"
}
---
Créez une clé API **Accès total** autorisant **API REST**, ajoutez dosya via l’invitation sur **Intégrations → Zapier**, puis connectez la clé dans Zapier. Pour débuter, choisissez **New File** comme déclencheur et **Create Share Link** comme action. Testez avec un fichier jetable avant de publier le Zap.

## Avant de commencer

- Disposez de comptes dosya et Zapier et d’un espace de travail ordinaire que vous pouvez automatiser.
- Choisissez un fichier témoin jetable avec un nom nouveau. L’exemple crée un lien de partage public : utilisez un contenu destiné au partage et vérifiez l’expiration.
- Vérifiez le forfait Zapier et les règles du compte pour ce processus. Étapes supplémentaires, autres applications et contrôles d’organisation peuvent avoir leurs exigences.
- Préparez un stockage privé d’identifiants pour la clé API Zapier dédiée. Ne placez jamais sa valeur complète dans des captures ou messages à l’assistance.

## Étapes : créez une clé API compatible

1. **Ouvrez Profil → Clés API.** Sélectionnez **Créer une clé API** et nommez son usage, par exemple automatisation de fichiers Zapier.
2. **Choisissez Accès total.** Ce droit est requis pour créer l’abonnement aux événements du déclencheur. Une clé en lecture seule ou d’importation seule est refusée pour cette connexion.
3. **Examinez Restrictions et expiration.** Sous Protocoles, autorisez **API REST**. Pour une clé dédiée, vous pouvez choisir **Uniquement les protocoles choisis** et sélectionner API REST.
4. **Limitez l’espace de travail si nécessaire.** Sélectionnez celui de l’automatisation. Laissez la restriction de dossier vide : les clés restreintes à un dossier fonctionnent via WebDAV ou S3, pas l’API REST utilisée ici.
5. **Définissez expiration et conditions d’accès avec soin.** Une clé expirée, restreinte aux mauvaises adresses ou aux mauvais horaires interrompt l’automatisation. Prévoyez de remplacer une clé avant son expiration.
6. **Générez et conservez la clé.** Vérifiez le résumé, choisissez **Générer la clé**, copiez la clé complète affichée une seule fois et stockez-la en privé avant de fermer. L’identifiant partiel de la liste n’authentifie pas Zapier.

<figure class="help-screenshot">
  <a href="/screenshots/zapier-key-permission-2026-10-10.webp">
    <img src="/screenshots/zapier-key-permission-2026-10-10.webp" alt="Formulaire de clé API pour une automatisation Zapier témoin, avec Accès total sous Que peut-elle faire ?" width="512" height="626" loading="lazy" decoding="async" />
  </a>
  <figcaption>Choisissez <strong>Accès total</strong> pour l’abonnement aux événements Zapier. Cette capture montre le formulaire avant génération et ne contient aucun secret API. <a href="/screenshots/zapier-key-permission-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/zapier-key-restrictions-2026-10-10.webp">
    <img src="/screenshots/zapier-key-restrictions-2026-10-10.webp" alt="Restrictions de clé API Zapier : API REST sélectionnée et espace de travail Help guide samples comme portée de la clé." width="512" height="678" loading="lazy" decoding="async" />
  </a>
  <figcaption>Autorisez <strong>API REST</strong> et choisissez l’<strong>espace de travail</strong> prévu. Laissez la restriction de dossier vide pour cette intégration. <a href="/screenshots/zapier-key-restrictions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : ajoutez dosya et connectez Zapier

1. **Ouvrez la page de configuration dosya.** Dans l’application web, choisissez **Intégrations → Zapier**, ou ouvrez [la configuration Zapier](https://app.dosya.dev/integrations/zapier) après connexion.
2. **Utilisez Ouvrir l’invitation Zapier.** Suivez l’invitation pour ajouter l’intégration à votre compte Zapier. Utilisez le lien de cette page, pas une ancienne copie. La configuration actuelle passe par une invitation. Votre organisation Zapier peut exiger qu’un admin autorise les applications privées.
3. **Créez un Zap.** Dans Zapier, utilisez l’action de création de processus et choisissez dosya comme application de déclenchement. Si dosya manque, confirmez que vous avez accepté l’invitation avec le même compte Zapier.
4. **Choisissez New File.** Ce déclencheur surveille les nouveaux fichiers d’un espace de travail.
5. **Connectez le compte dosya.** Lorsque Zapier demande **dosya API key**, collez la clé complète en privé. Confirmez la réussite de la connexion avant de configurer le déclencheur.

<figure class="help-screenshot">
  <a href="/screenshots/zapier-setup-2026-10-10.webp">
    <img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Page Intégrations Zapier de dosya avec encadré de clé API et bouton Ouvrir l’invitation Zapier." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>L’<strong>encadré de clé API</strong> mène au Profil. Utilisez le bouton orange <strong>Ouvrir l’invitation Zapier</strong> pour ajouter l’intégration, puis connectez la clé dans Zapier. <a href="/screenshots/zapier-setup-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : testez New File et créez un lien de partage

1. **Sélectionnez Workspace dans le déclencheur.** Choisissez l’espace de travail où arrivera le fichier. Une clé restreinte à un espace de travail doit utiliser celui-ci.
2. **Importez un échantillon.** Dans dosya, importez le fichier jetable dans cet espace de travail. Utilisez un nom nouveau, tel que zapier-first-test.txt, sans remplacer un fichier existant.
3. **Testez le déclencheur.** Dans l’onglet **Test** de Zapier, choisissez **Test trigger**, examinez une fiche renvoyée et continuez avec elle. Vérifiez nom, File ID et dossier. Pour les contrôles actuels, consultez [la configuration du déclencheur](https://help.zapier.com/hc/en-us/articles/8496288188429-Set-up-your-Zap-trigger).
4. **Ajoutez l’action.** Choisissez dosya et **Create Share Link**. Connectez le même compte/la même clé prévus et choisissez le même espace de travail.
5. **Associez le fichier importé.** Réglez **Share a** sur **File**. Dans **File**, utilisez **File ID** du déclencheur, pas un nom de fichier ni un échantillon fixe. La correspondance dynamique fait agir les exécutions suivantes sur chaque nouveau fichier.
6. **Réglez les contrôles du lien.** Définissez **Expires in days**, par exemple 7 pour ce test. Avec **Access code**, vous pouvez protéger l’accès par un code : ce n’est pas votre mot de passe dosya. Vérifiez les conséquences du partage avant le test.
7. **Testez l’action.** Ce test crée un vrai lien de partage. Examinez **Share URL**, ouvrez le lien comme destinataire et vérifiez qu’il cible le bon échantillon. Retirez tout lien de test indésirable dans la zone Partagé de dosya.
8. **Publiez quand les tests correspondent à votre intention.** Vérifiez d’abord espace de travail, File ID associé et expiration. Après publication, importez un second fichier au nom nouveau et examinez son exécution dans l’historique Zapier, sortie de l’action comprise.

Tester un déclencheur fournit des données témoins. Tester une action peut produire le résultat réel. Zapier explique cette distinction dans [Tester les étapes d’un Zap](https://help.zapier.com/hc/en-us/articles/18811411817741-Test-Zap-steps). Un test réussi dans l’éditeur ne vérifie pas une exécution après publication.

## Résultat attendu

Le test de connexion accepte la clé dédiée. Le test du déclencheur renvoie les métadonnées du fichier prévu. Le test de l’action crée son lien, et une importation après publication produit une exécution réussie avec le bon fichier associé et l’URL dans Share URL.

Si vous ajoutez une application, associez ses champs à la bonne étape précédente. Une étape nécessitant une URL de partage doit utiliser la sortie Create Share Link, pas un nom de fichier. Testez toute destination externe avec vos propres données et destinataires témoins.

## Limites

New File exclut les importations qui remplacent un fichier par une nouvelle version. Publier le Zap ne transforme pas les anciens fichiers en nouveaux événements. Importez un fichier jetable nouveau pour vérifier une exécution réelle.

Le déclencheur cible un espace de travail, sans champ de dossier. Pour un seul dossier, ajoutez une condition avec **Folder ID** si votre processus Zapier le permet. Vérifiez les exigences du forfait pour les étapes supplémentaires.

L’accès total est requis pour les abonnements aux événements. Si possible, limitez la portée avec un espace de travail dédié et une clé autorisant uniquement REST. Vault suit un processus distinct : cet exemple utilise les fichiers ordinaires et le partage. Les captures montrent les contrôles de configuration dosya, pas un éditeur Zapier réel. Aucune exécution publiée chez le fournisseur n’a été testée pour ce guide.

## Dépannage

**Je ne trouve pas dosya dans Zapier.** Rouvrez l’invitation actuelle depuis Intégrations → Zapier, acceptez-la avec le compte prévu et vérifiez les règles d’approbation des applications.

**La clé est refusée.** Vérifiez sa copie complète, l’accès total, le protocole API REST, l’expiration et les espaces de travail accessibles. N’utilisez ni clé restreinte à un dossier ni identifiant partiel de la liste.

**Test trigger ne donne pas d’échantillon utile.** Importez un fichier nouveau dans l’espace de travail choisi, attendez la fin, puis retestez. Vérifiez les droits et sélectionnez la fiche correspondant à votre échantillon.

**Réimporter n’a pas déclenché le Zap.** New File exclut les nouvelles versions d’un fichier existant. Utilisez un autre nom pour créer un fichier nouveau pour le test.

**Chaque exécution partage le même fichier témoin.** Dans File, remplacez la valeur fixe par File ID du déclencheur. Vérifiez l’entrée de l’action dans l’historique, puis testez un autre fichier nouveau.

**Le test d’action fonctionne, mais pas la publication.** Vérifiez que le Zap est actif, que la clé fonctionne et qu’un fichier réellement nouveau a été importé après publication. L’historique distingue un déclencheur absent d’une action en échec. Transmettez l’erreur pertinente à l’[assistance](https://dosya.dev/contact/), sans clé ni lien de partage privé.

## Questions fréquentes

### Puis-je utiliser une clé en lecture seule pour New File ?

Non. La connexion exige l’accès total pour créer son abonnement aux événements.

### La publication traite-t-elle tout le contenu déjà dans l’espace de travail ?

Non. Les tests peuvent renvoyer des fichiers existants, mais le processus New File réel commence avec les nouveaux fichiers ajoutés.

### Comment arrêter l’automatisation ?

Désactivez le Zap. Révoquez sa clé API dédiée pour retirer l’identifiant de cette intégration, ainsi que les liens de partage qui ne doivent plus fonctionner.

## Guides associés

- [Gérer les clés API](/developers/api-key)
- [Importer des fichiers et des dossiers](/uploading/files-and-folders)
- [Créer un lien de partage](/sharing/create-link)
- [Révoquer un lien de partage](/sharing/revoke-link)
