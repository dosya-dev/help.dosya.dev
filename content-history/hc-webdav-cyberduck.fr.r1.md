---
{
  "articleId": "hc-webdav-cyberduck",
  "locale": "fr",
  "revision": 1,
  "title": "Connectez Cyberduck avec WebDAV",
  "summary": "Enregistrez un signet HTTPS Cyberduck avec les champs dosya exacts, choisissez All ou une racine ancrée et vérifiez les transferts dans les deux sens.",
  "category": "integrations",
  "articleSlug": "webdav-cyberduck",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Vérifié sur apps/web/src/pages/integrations/webdav.tsx ; apps/web/src/components/api-keys/create-key-dialog.tsx ; apps/api/src/lib/webdav/auth.ts ; apps/api/src/pages/webdav/[...path].ts ; apps/api/src/lib/webdav/path-resolver.ts ; apps/api/src/lib/webdav/methods/propfind.ts ; apps/api/src/lib/webdav/methods/put.ts ; apps/api/src/lib/webdav/methods/get.ts ; apps/api/src/lib/webdav/methods/delete.ts ; apps/api/src/lib/webdav/views.ts ; apps/api/src/lib/usage/plan-limits.ts ; apps/api/src/lib/versioned-write.ts ; apps/api/src/lib/folder-trash.ts ; apps/api/src/pages/api/internal/files/purge-trash.ts ; apps/api/src/pages/api/internal/files/trim-versions.ts ; apps/api/src/lib/repo/repo-d1/files.ts ; src/pages/developer/cyberduck.astro. Les captures natives et le test Cyberduck de 58 octets reprennent la vérification du 11/10/2026 de hc-webdav-connect, sur source isolée et macOS. Aucun nouveau test en production ni avec un client Windows. Références officielles : https://docs.cyberduck.io/protocols/webdav/ ; https://docs.cyberduck.io/cyberduck/bookmarks/ ; https://docs.cyberduck.io/cyberduck/connection/.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "WebDAV avec Cyberduck",
    "processus des clients de protocole",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "cce7d7c0ad43b1f8086646ee30ba14583d911df9fd3f757da92ba08b69290e8f"
}
---
Pour connecter Cyberduck au stockage cloud dosya, enregistrez un signet **WebDAV HTTPS** avec l’adresse d’**Integrations → WebDAV**. Utilisez votre adresse e-mail dosya et une clé API. Un montage ordinaire affiche des collections. **All** contient l’arborescence de dossiers inscriptible.

## Préparez la clé et l’adresse

Sélectionnez l’espace de travail de destination dans l’application web dosya, puis ouvrez **Integrations → WebDAV**. Copiez l’adresse entière sous **Point d’accès et identifiants**, avec son chemin `/webdav/mount/…/` et la barre oblique finale. L’identifiant d’espace de travail désigne le stockage, le dernier segment nomme le montage. Une URL de partage n’est pas un point d’accès WebDAV.

Dans **Profil → Clés API → Créer une clé API**, nommez clairement la connexion Cyberduck de cet ordinateur sous **À quoi sert-elle ?**. Choisissez **Read only** pour parcourir et télécharger, ou **Accès total** pour le test d’importation ci-dessous. **Importation uniquement** ne permet pas de lister les dossiers. Sous **Restrictions et expiration → Quel périmètre d’accès ? → Protocoles**, choisissez **Uniquement les protocoles choisis**, cochez **WebDAV** et limitez **Espace** à l’espace de travail voulu. Sélectionnez **Générer la clé** et copiez le secret `dos_…` complet avant **Terminer** : le préfixe conservé ne suffit pas et le secret ne pourra plus être affiché.

Votre rôle doit autoriser WebDAV et chaque action demandée sur les fichiers. Une clé Accès total n’étend pas les droits d’un lecteur dans l’espace de travail. Vérifiez l’expiration, les adresses autorisées, les horaires actifs et les limites d’usage avant d’enregistrer le signet.

<figure class="help-screenshot"><a href="/screenshots/webdav-endpoint-2026-10-11.webp"><img src="/screenshots/webdav-endpoint-2026-10-11.webp" alt="Configuration WebDAV dosya : exemple d’adresse de montage d’espace de travail et identifiants e-mail/clé API." width="1160" height="850" loading="lazy" decoding="async" /></a><figcaption>Le chemin de montage copié appartient à l’espace de travail choisi. Conservez-le en répartissant l’adresse dans les champs Cyberduck. <a href="/screenshots/webdav-endpoint-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : créez le signet Cyberduck

1. Ouvrez la vue **Bookmarks** de Cyberduck, puis **Bookmark → New Bookmark**. Choisissez **WebDAV (HTTPS)**. Dans certaines versions, **WebDAV (HTTP/SSL)** désigne HTTPS. N’utilisez ni HTTP simple, ni FTP, ni SFTP pour cette adresse.
2. Dans **Nickname**, nommez l’espace de travail et l’ordinateur. Saisissez ces valeurs de connexion, en séparant **Path** de **Server**.

| Champ du signet | Valeur |
| --- | --- |
| Server | `api.dosya.dev` |
| Port | `443` |
| Username | Adresse e-mail dosya du propriétaire de la clé |
| Password, à la demande | Secret complet de la clé API |
| Path | Chemin entier après le nom d’hôte de l’adresse copiée |
| Anonymous Login | Désactivé |

3. Gardez les caractères encodés et le nom d’espace de travail du chemin copié. Si une version accepte l’URL complète, vérifiez Server et Path avant la connexion. Ne mettez la clé ni dans une URL ni dans le nom du signet.
4. Fermez l’éditeur et ouvrez le signet. Saisissez la clé API comme mot de passe. N’enregistrez les identifiants que sur un ordinateur dont le compte utilisateur est fiable. Cyberduck stocke les mots de passe dans macOS Keychain ou Windows Credential Manager. Supprimer un signet ne revient pas à révoquer son secret.

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Fenêtre native de connexion Cyberduck : serveur HTTPS, port, nom d’utilisateur et chemin séparés, mot de passe masqué." width="1040" height="750" loading="lazy" decoding="async" /></a><figcaption>Cette fenêtre vérifiée utilisait un transport de test local. Pour le signet réel, remplacez le serveur donné en exemple par api.dosya.dev, utilisez 443 et gardez le chemin de montage copié. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Cette capture provient de Cyberduck 9.5.4 sur macOS, connecté à une API dosya isolée issue du code source actuel. Le test local a listé six collections et transféré un échantillon de 58 octets. Il ne valide ni un client Windows ni les certificats en production. Une connexion réelle doit valider le certificat de `api.dosya.dev`. Examinez toute alerte de certificat ou de nom d’hôte avant de saisir une clé.

## Choisissez la bonne racine

Un signet d’espace de travail ordinaire liste **All**, **Documents**, **Videos**, **Images**, **Shared** et **Deleted**. Ouvrez **All**, puis le dossier de destination, avant d’importer. La racine du montage et les cinq autres collections sont en lecture seule, même avec Accès total. **All** représente l’arborescence réelle de l’espace de travail, pas un dossier ajouté dans Fichiers de dosya.

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-collections-2026-10-11.webp" alt="Cyberduck connecté au montage exemple : collections All, Deleted, Documents, Images, Shared et Videos." width="2200" height="1600" loading="lazy" decoding="async" /></a><figcaption>Double-cliquez sur All pour atteindre les dossiers où Cyberduck peut importer. Deleted est une vue de consultation, pas une commande de restauration. <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Si la clé utilise aussi **Choisir un dossier…**, ce dossier devient la racine et ses enfants apparaissent directement, sans collection All. Gardez l’URL de montage copiée, sans y ajouter à nouveau le nom de l’ancrage. Mettre l’ancrage à la corbeille bloque la connexion jusqu’à sa restauration. Une restriction à un espace de travail n’implique pas un ancrage de dossier.

## Vérifiez une importation et un téléchargement

1. Créez un petit fichier texte local au nom unique, par exemple `cyberduck-check-20261014.txt`. Gardez l’original hors du dossier de téléchargement.
2. Ouvrez un dossier autorisé dans **All** ou dans la racine ancrée. Avec **File → Upload…**, choisissez l’échantillon et attendez la fin du transfert Cyberduck. Arrêtez-vous à toute demande d’écrasement lors de ce premier test.
3. Actualisez la liste. Dans **Fichiers** de dosya, ouvrez le même espace de travail et le même dossier. Comparez le nom et la taille en octets. Un transfert terminé côté client ne prouve pas que la destination est la bonne.
4. Téléchargez l’échantillon distant dans un autre dossier local. Comparez ses octets à l’original avec un outil de comparaison de fichiers ou SHA-256. Pour un signet en lecture seule, utilisez un fichier existant connu au lieu d’importer.
5. Fermez la connexion et rouvrez le signet enregistré pour confirmer son chemin. Cette connexion aux fichiers est en ligne, sans synchronisation de dossier hors ligne.

## Résultat attendu

Le signet rouvre la bonne racine et le fichier test téléchargé avec Cyberduck est identique à l’original. La copie cloud est dans le même espace de travail dosya. Enregistrer le signet ne crée pas de sauvegarde hors ligne.

## Limites et conséquences

WebDAV est ouvert aux comptes gratuits et payants. La capacité de stockage, les règles d’extension et de taille de l’espace de travail et les limites explicites de rôle ou de clé s’appliquent. Les plafonds de protocole du forfait ne comptent ni requêtes ni connexions simultanées à l’entrée, mais le trafic sortant quotidien des téléchargements reste limité. Des limites distinctes autorisent 600 requêtes/minute par utilisateur et 1 200 par IP. Sur **429**, attendez **Retry-After** et réduisez les transferts parallèles. Se reconnecter sans cesse ne lève pas ces limites.

Importer vers un nouveau chemin renvoie 201. Remplacer un chemin existant renvoie 204 et crée une version dosya. L’historique garde 10 versions par défaut, sauf changement par l’espace de travail. Celles des propriétaires utilisant le forfait gratuit sont aussi soumises au nettoyage après sept jours. Gardez une copie indépendante avant un écrasement volontaire. Une suppression côté client place les éléments admissibles dans la corbeille et révoque leurs liens de partage. Ils occupent du stockage jusqu’à la purge : conservation de sept jours pour les propriétaires utilisant le forfait gratuit, 30 pour ceux utilisant les autres forfaits. La purge est irréversible et restaurer ne recrée pas un lien révoqué.

## Résolvez la cause de l’erreur

| Réponse | Action |
| --- | --- |
| **401 Unauthorized** ou nouvelle demande de mot de passe | Vérifiez le secret complet, l’adresse e-mail du propriétaire, l’expiration et la révocation. Une clé de site WordPress ne permet pas l’authentification WebDAV. |
| **500 Internal Server Error** à la connexion | Attendez le rétablissement du service d’identifiants sans supposer que le secret valide a changé. |
| **403 This API key is not permitted to use WebDAV** | Autorisez WebDAV dans les protocoles de la clé ou créez-en une pour ce client. |
| **403 This role is not permitted to use WebDAV** | Demandez au propriétaire ou à l’administrateur de l’espace de travail d’autoriser cet accès. |
| **403 This API key is pinned to a different workspace** | Faites correspondre le chemin du signet à l’espace de travail imposé par la clé. |
| **411 Content-Length header is required** | La requête d’importation exige sa longueur en octets. Réessayez avec un mode client qui la transmet. |
| **409 Parent folder does not exist** | Actualisez et ouvrez un dossier de destination réel sous All ou l’ancrage. |
| **423 Locked** | Résolvez le verrou du fichier ou du dossier dans dosya, puis réessayez. |
| **413** ou **507** | Vérifiez le refus de taille affiché ou le stockage disponible. Modifier le signet n’augmente pas les limites de l’espace de travail. |

Cyberduck peut intégrer la réponse serveur à sa propre fenêtre d’erreur. Notez le code numérique, le nom du fichier et l’heure, en masquant la clé. Si l’importation échoue à la racine, entrez dans **All**. Se reconnecter ne rend pas les vues intelligentes inscriptibles.

## Retirez l’accès à cet ordinateur

Déconnectez la session Cyberduck et supprimez son signet devenu inutile. Effacez séparément l’identifiant enregistré dans Keychain Access ou **Control Panel → User Accounts → Credential Manager → Windows Credentials**, selon le système. Dans **Profil → Clés API** de dosya, révoquez la clé Cyberduck dédiée pour empêcher sa réutilisation. Retirer le signet ou la clé conserve les fichiers cloud existants. Les supprimer est une action cloud distincte.

## Guides associés

- [Connexion WebDAV et comportement du protocole](/integrations/webdav)
- [Contrôles des clés API](/developers/api-key)