---
{
  "articleId": "hc-zapier-troubleshoot",
  "locale": "fr",
  "revision": 1,
  "title": "Résoudre les problèmes d’une automatisation Zapier dosya",
  "summary": "Suivez un Zap en échec : invitation, connexion du compte, restrictions de clé, abonnement du déclencheur, données témoins, champs associés, importation et relance.",
  "category": "troubleshooting",
  "articleSlug": "zapier",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées le 14/10/2026 : apps/web/src/pages/integrations/zapier.tsx, apps/web/src/lib/integrations.ts, apps/zapier/src/authentication.js, apps/zapier/src/middleware.js, apps/zapier/src/lib/hooks.js, apps/zapier/src/lib/file-row.js, apps/zapier/src/triggers/new-file.js, apps/zapier/src/triggers/new-file-in-folder.js, apps/zapier/src/creates/upload-file.js, apps/zapier/src/creates/upload-file-from-url.js, apps/zapier/src/lib/files.js, apps/zapier/src/creates/create-share-link.js. Aucun Zap réel publié ni relancé. Vérification locale du dépôt uniquement. Aucune requête en production.",
  "related": [
    "hc-zapier-connect",
    "hc-api-key-scopes",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "échec de dosya dans Zapier",
    "erreur d’authentification Zapier",
    "New File ne se déclenche pas dans Zapier",
    "délai dépassé pour Upload File dans Zapier"
  ],
  "sourceRevision": 6,
  "sourceHash": "bff738a742f115f1ed783e85515130708fd3f4a02cd29d1143a1ba893d361dc6"
}
---
Ouvrez l’exécution en échec dans l’historique du Zap et repérez la première étape dosya sans la sortie attendue. Notez l’heure, le nom du compte connecté, les champs d’entrée, le statut et la réponse expurgée. Un déclencheur absent, une action en échec et une action terminée avec de mauvais champs associés exigent des corrections différentes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-light-href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/zapier-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-workflow-map-2026-10-14.webp" alt="Diagnostic Zapier : confirmer l’invitation privée et la connexion du compte, examiner la première tâche en échec, corriger la portée ou les données associées, puis tester un échantillon avant publication." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>L’historique du Zap permet de savoir si dosya n’a rien déclenché, a refusé l’authentification, reçu une mauvaise valeur ou terminé une opération avant qu’un dépassement de délai rende le résultat incertain. <a class="workflow-map-full" href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-light-href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/zapier-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

dosya est actuellement une application Zapier privée. Connectez-vous au compte propriétaire du Zap, ouvrez **Intégrations → Zapier** dans dosya, choisissez **Ouvrir l’invitation Zapier** et acceptez avec ce même compte. La recherche publique ne trouve pas cette intégration privée. Une organisation peut exiger l’approbation d’un admin.

Le compte connecté utilise une clé API `dos_…` complète de **Profil → Clés API**. Elle doit avoir **Accès total**, autoriser **API REST** et ne pas avoir d’ancrage de dossier. Vous pouvez la restreindre à un espace de travail. Zapier affiche l’adresse e-mail du propriétaire : comparez-la avant tout remplacement.

Suivez le message renvoyé :

- Un 401 demande à Zapier de renouveler l’authentification. Remplacez la clé expirée, révoquée ou incorrecte et retestez la connexion.
- **This key has « … » scope. dosya needs a key with full scope to subscribe to file events. Create a full-scope key and reconnect.** indique que les clés de lecture ou d’importation seule ne créent pas l’abonnement du déclencheur.
- **This dosya API key is anchored to a folder, which cannot be used over the REST API. Create a key with no folder anchor and full scope, then reconnect.** signale un ancrage de dossier de type WebDAV/S3 incompatible.
- Un autre 403 peut venir du protocole, de la restriction à un espace de travail, des horaires, des IP, de l’adhésion ou du rôle. Corrigez la restriction indiquée au lieu de reconnecter sans cesse.
- Un 429 devient une erreur de limitation de fréquence Zapier et utilise `Retry-After` ou 60 secondes. Attendez au lieu de relancer plusieurs exécutions.

Si le Zap doit rester disponible, créez une clé dédiée de remplacement avant de révoquer l’ancienne. Supprimer la connexion Zapier ou révoquer sa clé arrête les requêtes futures, sans supprimer les fichiers ou liens de partage déjà créés.

## Si New File ne se déclenche pas

Activer un Zap crée un point de terminaison webhook dosya pour ce Zap et cet événement. L’abonnement exige l’accès total et le droit **manage_settings** de l’espace de travail. Un plafond de points de terminaison ou un refus de rôle peut donc survenir à l’activation malgré un test de connexion réussi.

Confirmez **Workspace** du déclencheur. Pour **New File in Folder**, confirmez aussi **Folder**. Si ce champ est vide, le déclencheur surveille seulement la racine de l’espace de travail. Importez ensuite un fichier réellement nouveau au nom unique et attendez la fin de l’importation dosya.

`New File` et `New File in Folder` ignorent volontairement un écrasement ou une nouvelle version (`is_new_version: true`). Réimporter au même chemin ne teste pas valablement le déclencheur. Les échantillons peuvent inclure des fichiers récents préexistants. Publier ne rejoue pas ces anciens échantillons.

Si **Test trigger** ne fournit rien d’utile, ajoutez un fichier nouveau sans risque dans la portée choisie et redemandez des échantillons. Le parcours de l’espace de travail recueille au plus 25 fichiers récents à la racine et dans jusqu’à 12 dossiers. Un ancien élément peut donc manquer même si les futurs événements réels fonctionnent.

## Si une action cible le mauvais élément

Examinez **Data in** de l’étape en échec. Associez **File ID** (`file_id`/`id`) ou **Folder ID** de la sortie du déclencheur/de la recherche, pas le nom visible. Des dossiers différents peuvent contenir le même nom. Un Folder ID null indique la racine, un emplacement réel et non une donnée absente.

Pour **Create Share Link**, choisissez **Share a → File** ou **Folder** et associez l’ID correspondant. **Choose a file to share.** ou **Choose a folder to share.** indique un ID requis vide. Le test crée un vrai lien de partage public. Vérifiez sa cible et son expiration dans dosya, puis révoquez tout lien de test indésirable. Avec **Access code**, vous pouvez protéger l’accès par un code. Ce n’est pas le mot de passe du compte dosya.

## Si Upload File échoue ou dépasse le délai

**File** doit être un objet fichier Zapier ou une URL directement téléchargeable. Une page d’aperçu/connexion peut renvoyer HTTP 200 et être importée comme HTML : vérifiez les octets enregistrés. Renseignez explicitement **File name**. À défaut, le nom actuel est `upload`.

**Upload File** accepte au plus 52 428 800 octets (50 Mio), avec le délai d’action Zapier de 30 secondes. Suivez le résultat exact :

| Échec | Correction |
| --- | --- |
| **Could not fetch the file: the source at … answered with status …** | Actualisez ou autorisez la référence en amont. Les identifiants dosya ne sont pas envoyés à cet hôte tiers. |
| **This file is larger than 50 MB…** | Utilisez **Upload File From URL** avec une source HTTPS publique. dosya effectue cette importation de façon asynchrone. |
| **The app did not respond in-time. It may or may not have completed successfully.** | Vérifiez le dossier cible et l’historique du Zap avant de relancer. La première importation peut déjà avoir été validée. |
| Fichier enregistré comme page web | Remplacez l’URL d’aperçu/connexion par une sortie de téléchargement direct, avec un nouveau nom de test. |
| Refus de stockage, d’extension ou de droits | Corrigez la règle réelle de l’espace de travail, de la clé ou du rôle, puis retestez un petit élément. |

Une même exécution de Zap dérive une clé d’idempotence stable pour Upload File : la réessayer peut récupérer son résultat. Une nouvelle exécution a une autre identité. Importer un même nom visible dans un dossier crée une version dosya. Utilisez un nom propre à l’événement si vous voulez des fichiers distincts.

**Upload File From URL** attend le rappel de dosya à Zapier. Un rappel en échec apparaît comme **dosya could not import that file: …**. Notez l’ID de tâche et le code d’erreur. Un test pendant le chargement des champs témoins par Zapier renvoie un échantillon sans lancer de vrai téléchargement long. Vérifiez donc séparément une exécution publiée/réelle.

## Relancez sans effets en double

Avant de relancer, cherchez dans dosya la valeur renvoyée : File ID, Share ID, ID de requête ou nom exact propre à l’événement. Si la ressource attendue existe, reprenez à l’étape suivante en échec si Zapier le permet. Réexécuter une création peut ajouter une version de fichier, un lien, un dossier ou une demande.

Après correction, testez la seule étape dosya avec un élément non confidentiel. Confirmez les ID, examinez la ressource réelle, puis activez le Zap et déclenchez un événement nouveau. Gardez-le désactivé pendant la correction de champs associés pouvant affecter des fichiers ou destinataires de production.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Page Intégrations Zapier de dosya, avec aide sur la clé API et Ouvrir l’invitation Zapier pour rétablir une connexion à l’application privée absente." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Revenez à l’invitation actuelle si dosya manque dans le sélecteur Zapier. Les erreurs de connexion et de tâche s’examinent dans Zapier après ajout de l’application. <a href="/screenshots/zapier-setup-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Pour un échec non résolu, envoyez en privé à l’assistance le nom d’étape du Zap, l’opération, l’heure et le fuseau, le nom du compte, l’ID d’espace de travail, les champs associés, le statut/l’erreur et les ID non secrets de ressource/tâche. Masquez les clés API, les URL de partage privées, les codes d’accès, les URL de fichiers signées externes et le contenu des fichiers.

## Résultat attendu

Le Zap corrigé utilise le compte et l’espace de travail dosya prévus, traite un élément témoin contrôlé et laisse un seul résultat correspondant dans Task history et dosya.

## Guides associés

- [Connecter Zapier](/integrations/zapier)
- [Choisir les droits d’une clé](/developers/api-key-scopes)
- [Révoquer une clé](/developers/revoke-api-key)
