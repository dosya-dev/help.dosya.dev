---
{
  "articleId": "hc-webdav-connect",
  "locale": "fr",
  "revision": 2,
  "title": "Connectez-vous à dosya avec WebDAV",
  "summary": "Configurez l’accès WebDAV à dosya dans Cyberduck avec une clé API et le chemin de votre espace de travail. Vérifiez les octets transférés et les limites d’accès, de transfert et de récupération.",
  "category": "integrations",
  "articleSlug": "webdav",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérifié le 2026-10-14 à partir du code et des tests du dépôt local. Interface web actuelle de création de clé et Cyberduck natif 9.5.4 sur macOS vérifiés le 2026-10-11 avec API/D1/R2 isolés sur les sources actuelles via HTTPS local. Une clé Accès total restreinte à un espace de travail et à WebDAV a listé les six collections, créé un dossier d’essai, importé un échantillon de 58 octets dans All et l’a téléchargé via le client natif. Les téléchargements API/cloud et natif ont été identiques aux octets originaux. Contrôles de protocole : refus d’écriture à la racine et dans les vues intelligentes, rejet de clé invalide et exclusion REST. Quatre suites d’intégration existantes ont réussi 37 tests sans reprise pour méthodes, droits de rôles, ancrages et montages nommés. Le certificat connu de l’environnement local a été accepté à chaque connexion sans confiance permanente. Les certificats de production n’ont pas été vérifiés. Finder, Explorateur Windows, montages Linux, autres versions de clients, montages natifs ancrés ou en lecture seule et production restent non vérifiés. Captures de comptes d’essai et contrôles réels. Visuels et textes répétés relus selon les consignes existantes du guide et le sujet de capture. Migration : apps/help/scripts/rewrite-task-copy.mjs. Aucun comportement du produit modifié ni aucune image modifiée. Relecture complémentaire des sources actuelles : src/pages/developer/webdav.astro ; apps/web/src/pages/integrations/webdav.tsx ; apps/web/src/components/api-keys/create-key-dialog.tsx ; apps/api/src/lib/webdav/auth.ts ; apps/api/src/lib/webdav/path-resolver.ts ; apps/api/src/pages/webdav/[...path].ts ; apps/api/src/lib/webdav/methods/put.ts ; apps/api/src/lib/webdav/methods/get.ts ; apps/api/src/lib/webdav/methods/delete.ts ; apps/api/src/lib/usage/plan-limits.ts ; apps/api/src/lib/versioned-write.ts ; apps/api/src/pages/api/internal/files/trim-versions.ts ; apps/api/src/pages/api/internal/files/purge-trash.ts ; apps/api/src/lib/files/purge.ts ; apps/cron/src/index.ts. Référence officielle : https://docs.cyberduck.io/protocols/webdav/. Commandes externes tirées des sources et vérifiées sur des jeux d’essai locaux temporaires lorsque cela est indiqué. Aucun identifiant de production utilisé ni aucune écriture distante effectuée. Les captures existantes conservent leur portée de vérification initiale. Sources de restauration et révocation des partages : apps/api/src/pages/api/files/[id]/index.ts ; apps/api/src/lib/repo/repo-d1/files.ts ; apps/api/src/lib/folder-trash.ts ; apps/api/src/lib/webdav/views.ts.",
  "related": [
    "hc-api-key",
    "hc-upload-files",
    "hc-version-history",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "protocole WebDAV",
    "client Cyberduck",
    "connecter le stockage",
    "clé API",
    "dossier All",
    "lecteur réseau",
    "adresse d’espace de travail"
  ],
  "sourceRevision": 5,
  "sourceHash": "3304b7fdaac2aa1703ac29addb36c49dc4a255cfe354aaf9f1f9e95d674ff7e5"
}
---
Ouvrez **Intégrations → WebDAV** dans l’espace de travail voulu et copiez son adresse. Connectez-vous avec **WebDAV sur HTTPS**, l’adresse e-mail de votre compte comme nom d’utilisateur et la clé API `dos_…` complète comme mot de passe. Pour une connexion ordinaire, ouvrez **All** avant d’importer : les autres collections racines sont en lecture seule.

## Avant de commencer

- Connectez-vous à dosya et choisissez l’espace de travail voulu. Votre rôle doit autoriser WebDAV et les opérations sur fichiers prévues.
- Utilisez un client WebDAV acceptant HTTPS et l’authentification par nom d’utilisateur et mot de passe. Ce guide utilise Cyberduck sur macOS. D’autres clients peuvent nommer leurs champs différemment.
- Décidez si le client doit seulement lister et télécharger ou aussi importer et gérer les fichiers. Prévoyez une clé distincte pour ce client afin de pouvoir la remplacer ou la révoquer séparément.
- Préparez un fichier de test sans importance, avec un nom unique. Gardez l’original local pendant la vérification de la destination.
- Cette connexion vise les fichiers ordinaires de l’espace de travail. Vault fonctionne séparément et n’est pas accessible via WebDAV.

## Étapes : créer la clé du client

1. **Ouvrez Profil → Clés API.** Sélectionnez **Créer une clé API**. Saisissez un nom reconnaissable dans **À quoi sert-elle ?**, par exemple le client et l’ordinateur.
2. **Choisissez Que peut-elle faire ?** Sélectionnez **Read only** pour lister et télécharger. Le test d’importation exige **Accès total**, qui permet aussi de déplacer et supprimer dans le périmètre autorisé du compte. **Importation uniquement** ne liste pas les dossiers et ne convient donc pas pour parcourir les dossiers.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-permission-2026-10-11.webp"><img src="/screenshots/webdav-key-permission-2026-10-11.webp" alt="Formulaire de nouvelle clé API : nom de client WebDAV d’essai et choix Read only, Importation uniquement et Accès total." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Choisissez les droits adaptés à l’usage prévu. Cet exemple utilise <strong>Accès total</strong> pour tester une importation. <strong>Read only</strong> suffit pour lister et télécharger. <a href="/screenshots/webdav-key-permission-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

3. **Limitez les protocoles et l’espace de travail.** Ouvrez **Restrictions et expiration**. Dans **Quel périmètre d’accès ? → Protocoles**, sélectionnez **Uniquement les protocoles choisis** et cochez **WebDAV**. Choisissez le bon **Espace**. Vérifiez les limites d’expiration, d’adresse, d’horaires et d’usage définies : elles restent applicables dans le client.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp"><img src="/screenshots/webdav-key-restrictions-2026-10-11.webp" alt="Restrictions de clé API : option Uniquement les protocoles choisis sélectionnée, WebDAV coché et espace de travail d’essai choisi." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Cette clé d’essai autorise <strong>WebDAV</strong> dans un espace de travail. La restriction de protocole et celle d’espace de travail sont deux réglages distincts. <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

4. **Générez et gardez la clé en privé.** Vérifiez le résumé du formulaire et sélectionnez **Générer la clé**. Copiez la clé complète avant de choisir **Terminer** : elle ne s’affiche qu’une fois. Le nom et le préfixe enregistrés ne suffisent pas à authentifier un client. Pour toutes les étapes, consultez la [gestion des clés API](/developers/api-key).

## Étapes : connecter l’espace de travail

1. **Copiez l’adresse de l’espace de travail.** Revenez à **Intégrations → WebDAV** et copiez l’URL sous **Point d’accès et identifiants**, avec tout son chemin et le / final. L’ID désigne l’espace de travail ; le segment de nom sert de libellé à la connexion. Gardez les espaces encodés, comme `%20`, dans l’URL copiée.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-endpoint-2026-10-11.webp"><img src="/screenshots/webdav-endpoint-2026-10-11.webp" alt="Page WebDAV dosya : point d’accès de l’espace de travail d’essai et consignes d’authentification par adresse e-mail du compte et clé API." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Copiez l’adresse de <strong>l’espace de travail actuellement choisi</strong>. L’adresse e-mail de votre compte est le nom d’utilisateur et la clé API, le mot de passe. <a href="/screenshots/webdav-endpoint-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

2. **Ouvrez la fenêtre de connexion du client.** Dans Cyberduck, sélectionnez **Open Connection**, puis **WebDAV (HTTPS)**. Si votre version affiche **WebDAV (HTTP/SSL)**, il s’agit de l’option sécurisée. La [documentation WebDAV de Cyberduck](https://docs.cyberduck.io/protocols/webdav/) décrit l’authentification HTTPS.
3. **Saisissez l’adresse et les identifiants.** Si le client accepte une URL entière, collez celle que vous avez copiée. S’il sépare les paramètres, utilisez les champs suivants. Dans Cyberduck, saisissez le chemin dans **Path**, distinct de **Server**.

| Champ | Valeur à saisir |
| --- | --- |
| Protocol | WebDAV sur HTTPS |
| Server | `api.dosya.dev` |
| Port | `443` |
| Path | Tout ce qui suit l’hôte dans l’URL copiée, dont `/webdav/mount/…/` |
| Username | Adresse e-mail du compte propriétaire de la clé API |
| Password | Clé API `dos_…` complète |

Laissez **Anonymous Login** désactivé. Saisissez la clé API dans le champ du mot de passe, et non le mot de passe du compte ni celui d’un lien de partage. N’enregistrez ces identifiants dans le client que si cet ordinateur est sûr.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Fenêtre de connexion Cyberduck WebDAV HTTPS avec champs séparés Server, Port, Username, Password masqué et Path." width="1040" height="750" loading="lazy" decoding="async" /></a>
  <figcaption>La fenêtre native sépare <strong>Server</strong> et <strong>Path</strong>. Cette capture utilise un serveur local d’essai. Pour dosya, utilisez <strong>api.dosya.dev</strong>, le port <strong>443</strong> et le chemin copié. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

4. **Connectez-vous et inspectez le résultat.** Sélectionnez **Connecter**. Si une autre fenêtre de connexion apparaît, saisissez la même adresse e-mail et la même clé API. Une racine d’espace de travail ordinaire liste **All**, **Documents**, **Videos**, **Images**, **Shared** et **Deleted**. Ouvrez **All** pour parcourir les dossiers réels et choisir la destination d’importation.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-collections-2026-10-11.webp" alt="Client Cyberduck natif connecté listant All, Deleted, Documents, Images, Shared et Videos à la racine de l’espace de travail d’essai." width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>La racine de connexion ordinaire liste six collections. Ouvrez <strong>All</strong> pour accéder à l’arborescence de dossiers modifiable. Les cinq autres collections sont des vues en lecture seule. <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : vérifiez un transfert d’essai

1. **Choisissez la destination dans All.** Utilisez **All** pour la racine habituelle de l’espace de travail, ou ouvrez un sous-dossier. Vous pouvez créer un dossier d’essai si la clé et votre rôle l’autorisent. Vous ne pouvez rien importer à la racine de connexion ni dans les cinq vues intelligentes.
2. **Importez l’échantillon.** Dans Cyberduck, utilisez **File → Upload…** et choisissez le fichier portant un nom unique. Attendez la fin du transfert. Pour ce premier essai, n’écrasez aucun fichier existant.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-files-2026-10-11.webp" alt="Cyberduck dans All : échantillon webdav-upload-check.txt importé, taille de 58 octets et dossier WebDAV checks distinct." width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>L’échantillon importé apparaît à la racine de <strong>All</strong>, sous <strong>webdav-upload-check.txt</strong>, avec sa taille de 58 octets à côté du nom. <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

3. **Vérifiez dans dosya.** Ouvrez **Fichiers** dans le même espace de travail et le même dossier, actualisez si nécessaire et confirmez le nom et la taille. La collection WebDAV **All** correspond à l’arborescence ordinaire de l’espace de travail. Ce n’est pas un dossier supplémentaire à chercher dans l’application web.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-destination-2026-10-11.webp"><img src="/screenshots/webdav-destination-2026-10-11.webp" alt="Page Fichiers de dosya montrant le même échantillon webdav-upload-check.txt, importé via le client WebDAV natif." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Vérifiez <strong>le même espace de travail et la même destination</strong> dans Fichiers de dosya. L’échantillon a été importé à la racine ordinaire via la collection WebDAV All. <a href="/screenshots/webdav-destination-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

4. **Vérifiez une copie téléchargée.** Téléchargez l’échantillon via le client vers un autre emplacement local, puis ouvrez-le. Confirmez qu’il correspond au fichier attendu avant d’utiliser la connexion pour d’autres tâches.

## Résultat attendu

Le client affiche les dossiers de l’espace de travail voulu. Avec les droits requis, l’échantillon apparaît dans l’arborescence **All** du client et dans **Fichiers** de dosya, et sa copie téléchargée correspond à la source.

Déconnecter le client termine cette connexion sans supprimer les fichiers cloud ni révoquer la clé. Reconnectez-vous avec l’adresse et l’identifiant enregistrés. WebDAV ne crée pas à lui seul de synchronisation de dossiers sur ordinateur et ne garantit pas de copie hors ligne. Si c’est ce que vous cherchez, consultez la [synchronisation de dossiers sur ordinateur](/desktop/sync-folder).

## Clés limitées à un dossier et autres limites

Si vous sélectionnez **Choisir un dossier…** lors de la création d’une clé restreinte à un espace de travail, ce dossier devient la racine. Son contenu apparaît directement, sans **All** ni vues intelligentes. Utilisez l’adresse de montage copiée de l’espace de travail. N’ajoutez pas le nom du dossier d’ancrage devant cette racine. Les clés ancrées fonctionnent via WebDAV et la passerelle S3, mais sont refusées via l’API REST et SFTP. Si le dossier d’ancrage est mis à la corbeille, la connexion reste indisponible jusqu’à sa restauration.

Les droits de clé n’ajoutent pas de droits au rôle d’espace de travail. Une connexion réussie ne garantit donc pas le droit d’importer, créer des dossiers, déplacer ou supprimer. L’expiration, les protocoles, les adresses, les horaires et les limites d’usage et de stockage s’appliquent aussi.

Ce guide concerne Cyberduck. Un montage dans le Finder ou l’Explorateur se configure et se comporte différemment. Consultez le [tutoriel de montage WebDAV](https://dosya.dev/tutorials/mount-your-storage-with-webdav/) et la [référence du protocole](https://dosya.dev/developer/webdav/) pour ces cas.


## Transferts et limites de récupération

Un nouveau PUT WebDAV réussi renvoie **201**. Un remplacement au même chemin renvoie **204** et crée une version de fichier dosya. Les deux renvoient un ETag. Un conflit de nom n’est donc pas un simple avertissement de doublon : vérifiez la destination avant d’accepter l’écrasement. L’historique garde 10 versions par défaut, sauf changement du plafond dans les paramètres de l’espace de travail. Si le propriétaire utilise le forfait gratuit, les anciennes versions peuvent être supprimées au bout de sept jours. Une sauvegarde conservée uniquement dans l’historique des versions ne remplace pas une copie indépendante et permanente.

Les importations WebDAV exigent **Content-Length**. Sans longueur, la réponse est **411** avec **Content-Length header is required**. Une longueur de corps incohérente renvoie 400. Le dossier parent doit exister, sinon PUT indique **409 Parent folder does not exist**. Les règles d’extensions, la taille maximale par fichier et le quota de stockage de l’espace de travail s’ajoutent aux limites explicites d’octets de la clé ou du rôle. Un refus de taille peut donner 413, un manque de stockage 507. Les valeurs exactes dépendent de vos règles actuelles. Par ailleurs, une importation WebDAV ne peut pas dépasser environ 100 Mo, quel que soit votre forfait : envoyez les fichiers plus gros via l’application web ou le [point de terminaison S3](/integrations/s3-connect).

GET accepte une plage d’octets avec **206** et **Content-Range**. Une plage invalide donne **416**. Avant d’envoyer les octets, il vérifie l’accès, les droits de téléchargement et les verrous. Chaque flux peut occuper un emplacement de transfert et entamer le quota quotidien de trafic sortant. HEAD ou 304 sans corps n’est pas un téléchargement de fichier. Si le client ouvre plusieurs flux de plages pour un fichier, réduire seulement le nombre de fichiers simultanés peut ne pas réduire les flux simultanés. Réduisez les transferts ou requêtes de plages parallèles quand une limite explicite les refuse.

Les forfaits gratuits et payants peuvent utiliser WebDAV. Les plafonds de requêtes et de simultanéité du forfait ne s’y appliquent pas, mais les limites explicites de clé ou de rôle et le trafic sortant quotidien du forfait s’appliquent toujours. Les limites de fréquence indépendantes sont de **600 requêtes/minute par utilisateur** et **1 200 par IP**. Un 429 peut inclure **Retry-After**. Respectez ce délai au lieu de vous reconnecter en boucle. Une authentification réussie ne contourne pas les conditions d’horaires ou d’adresse.

Une suppression faite depuis un client à accès total s’applique au cloud : les fichiers admissibles et les sous-arborescences vont à la corbeille, leurs liens de partage sont révoqués. Votre rôle peut limiter la suppression à vos propres fichiers, donc un dossier de propriété mixte peut être refusé. Les octets en corbeille occupent du stockage jusqu’à la purge. La durée de conservation dépend du forfait effectif du propriétaire : sept jours pour le forfait gratuit, 30 pour les autres, la purge planifiée intervenant après l’échéance. La purge est irréversible. Restaurer un fichier ne recrée pas un lien de partage révoqué. La vue WebDAV **Deleted** est en lecture seule. Utilisez la corbeille dosya pour restaurer ou supprimer définitivement.

## Messages de refus de connexion

| Statut et réponse | Point à vérifier |
| --- | --- |
| 401 **Unauthorized**, avec `WWW-Authenticate: Basic realm="dosya.dev"` | Authentification Basic absente ou mal formée, mauvaise adresse e-mail du propriétaire de la clé, clé invalide, expirée ou révoquée, ou clé de site WordPress. La casse de l’adresse e-mail est ignorée. Le mot de passe complet doit commencer par `dos_`. |
| 500 **Internal Server Error** à l’authentification | Il s’agit d’une panne du stockage des identifiants, pas d’un mauvais mot de passe. Attendez avant de remplacer une clé valide. |
| 403 **This API key is not permitted to use WebDAV** | Les protocoles autorisés pour cette clé excluent WebDAV. |
| 403 **This API key is pinned to a different workspace** | L’espace de travail du montage diffère de celui imposé par la clé. |
| 403 **Not a member of this workspace** | Posséder la clé ne suffit pas : il faut être membre de l’espace de travail. |
| 403 **This API key is anchored outside your permitted folder** | La racine de la clé est incompatible avec le périmètre plus restreint du membre. |
| 403 **This API key's anchor folder is no longer available** | Le dossier choisi a été supprimé ou mis à la corbeille. Restaurez l’ancrage autorisé ou créez une clé de remplacement au bon périmètre. |
| 403 **This role is not permitted to use WebDAV** | Demandez l’accès WebDAV au propriétaire ou à l’administrateur de l’espace de travail. |
| 403 **API key scope 'read' cannot upload files** | Gardez cette clé en lecture seule ou créez un client d’importation distinct au périmètre adapté. |
| 423 **Locked** | Le fichier, un dossier parent ou la destination est verrouillé. Résolvez le verrou dans dosya au lieu de retenter un écrasement. |

Les vérifications portent, dans l’ordre, sur le chemin et la configuration, la limite IP, l’authentification, le protocole de la clé, les conditions et l’usage, la limite par utilisateur, l’espace de travail, l’appartenance, l’ancrage et le rôle, puis sur les droits sur les fichiers propres à la méthode. Une erreur corrigée peut donc révéler une autre restriction valide. Les ressources masquées et leur contenu semblent inexistants pour qui n’y a pas accès. Deviner un chemin n’élargit pas le montage.

## Dépannage

**Le client redemande le mot de passe ou indique Unauthorized.** Utilisez l’adresse e-mail du propriétaire et la clé API complète. Vérifiez l’expiration et la révocation. Un nom ou préfixe copié ne suffit pas. Remplacez une clé perdue via Profil → Clés API, mettez à jour le client et révoquez l’ancien identifiant si nécessaire.

**Le client indique Forbidden.** Vérifiez **Autorisation**, **Protocoles** et **Périmètre d’accès** de la clé, et l’autorisation WebDAV de votre rôle. Une clé restreinte à un espace de travail ne se connecte pas à un autre. Les restrictions d’adresse et d’horaires peuvent refuser un identifiant valide. Pour changer le rôle, contactez le propriétaire ou l’administrateur.

**Le listage fonctionne, mais les importations échouent.** Pour une connexion standard, utilisez **All** ou un sous-dossier. **Documents**, **Videos**, **Images**, **Shared** et **Deleted** sont en lecture seule. Vérifiez si la clé est Read only, si votre rôle autorise les importations et si la destination est verrouillée ou a atteint une limite. Créez d’abord les dossiers parents manquants.

**Seuls les enfants d’un dossier apparaissent, sans All.** Vérifiez si la clé ou votre accès de membre à l’espace de travail est limité à un dossier. Ce dossier est la racine de connexion : il est normal qu’il n’apparaisse pas dans la liste de son propre contenu.

**Serveur ou espace de travail introuvable.** Copiez l’adresse actuelle depuis la page d’intégration du bon espace de travail. Gardez son ID et le chemin entier, sans utiliser l’hôte seul ni deviner le nom. En cas de maintenance temporaire ou de limite de fréquence des requêtes, attendez le délai indiqué.

**Avertissement de certificat.** Arrêtez et vérifiez l’adresse HTTPS copiée et l’hôte prévu. Ne contournez pas un avertissement inexpliqué pour réussir une connexion de production. Notez le message exact pour le transmettre à l’assistance.

**Le client semble avoir réussi, mais la destination manque.** Vérifiez l’espace de travail et le dossier actifs dans les deux interfaces, actualisez et inspectez le résultat du transfert. Confirmez la destination réelle et la copie téléchargée sans vous fier au seul message de connexion ou de fin.

Si le problème persiste, contactez [l’assistance en privé](https://app.dosya.dev/support) avec le client et sa version, le protocole, l’opération et le message d’erreur. Masquez la clé API complète, le champ de mot de passe, les en-têtes d’autorisation et les noms de fichiers privés sur les captures que vous partagez.

## Questions fréquentes

### Dois-je utiliser mon mot de passe dosya ?

Non. Utilisez l’adresse e-mail du compte comme nom d’utilisateur et la clé API complète comme mot de passe. La clé doit autoriser WebDAV.

### Puis-je importer dans Documents ou Images ?

Ces collections racines sont en lecture seule dans une connexion d’espace de travail ordinaire. Importez dans **All** ou le sous-dossier voulu.

### Puis-je limiter le client à un dossier ?

Oui. Choisissez l’espace de travail et le dossier en créant la clé. Ce dossier devient la racine de connexion, sans les collections de tout l’espace de travail.

### Mon Vault est-il connecté ?

Non. WebDAV expose les fichiers ordinaires de l’espace de travail. Pour Vault, suivez le processus Vault de dosya.

## Guides associés

- [Gestion des clés API](/developers/api-key)
- [Importer des fichiers et des dossiers](/uploading/files-and-folders)
- [Restaurer une ancienne version d’un fichier](/files/version-history)
- [Référence du protocole WebDAV](https://dosya.dev/developer/webdav/)
- [WebDAV : définition et usages](https://dosya.dev/blog/what-is-webdav/)
