---
{
  "articleId": "hc-webdav-map-windows",
  "locale": "fr",
  "revision": 1,
  "title": "Montez WebDAV dosya dans Windows",
  "summary": "Montez l’URL HTTPS WebDAV copiée dans l’Explorateur de fichiers Windows. Vérifiez les limites WebClient et l’arborescence distante, sans présumer d’une compatibilité testée.",
  "category": "integrations",
  "articleSlug": "webdav-map-windows",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/pages/integrations/webdav.tsx ; apps/web/src/components/api-keys/create-key-dialog.tsx ; apps/api/src/lib/webdav/auth.ts ; apps/api/src/pages/webdav/[...path].ts ; apps/api/src/lib/webdav/path-resolver.ts ; apps/api/src/lib/webdav/methods/propfind.ts ; apps/api/src/lib/webdav/methods/put.ts ; apps/api/src/lib/webdav/methods/get.ts ; apps/api/src/lib/webdav/methods/delete.ts ; apps/api/src/lib/webdav/views.ts ; apps/api/src/lib/usage/plan-limits.ts ; apps/api/src/lib/versioned-write.ts ; apps/api/src/lib/folder-trash.ts ; apps/api/src/pages/api/internal/files/purge-trash.ts ; apps/api/src/pages/api/internal/files/trim-versions.ts ; apps/api/src/lib/repo/repo-d1/files.ts. Montage natif Windows non testé. Le schéma illustre les étapes documentées, pas l’interface Windows. Références officielles : https://learn.microsoft.com/en-us/iis/publish/using-webdav/using-the-webdav-redirector ; https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows ; https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features ; https://docs.cyberduck.io/cyberduck/bookmarks/.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "montage WebDAV Windows",
    "opérations sur lecteur WebDAV monté",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "789ec750f0aa2b2340257ab1da427195fe6aca27acc04f0c35a3d3ba5b275708"
}
---
L’Explorateur de fichiers Windows peut monter une adresse HTTPS WebDAV si le service **WebClient** et son redirecteur sont disponibles. Utilisez l’URL de montage dosya complète et une clé API comme mot de passe. Microsoft a déprécié WebClient : cette voie intégrée dépend de l’installation et des règles Windows. [Cyberduck](/integrations/webdav-cyberduck) est une solution si le redirecteur est indisponible.

Cette procédure associe le montage WebDAV documenté par Microsoft aux commandes actuelles de l’Explorateur de fichiers Windows. Elle n’a pas été testée avec dosya sur un ordinateur Windows. Le schéma ci-dessous représente le processus, pas une capture de fenêtre Windows.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-light-href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-dark-href="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-map-windows-process-2026-10-14.webp" alt="Processus WebDAV Windows : vérifiez WebClient, montez l’URL HTTPS copiée, utilisez l’adresse e-mail et la clé API, puis vérifiez l’arborescence All." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le montage crée une connexion à un lecteur distant. Testez la destination All avant d’ouvrir des fichiers cloud importants. <a class="workflow-map-full" href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-light-href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-dark-href="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Préparez la connexion Windows

Ouvrez **Integrations → WebDAV** dans le bon espace de travail dosya. Copiez toute l’URL sous **Point d’accès et identifiants**, avec le chemin de montage et la barre oblique finale. Utilisez `https://api.dosya.dev/…`, pas une page commerciale, un lien de partage ou le nom d’hôte seul.

Créez une clé dédiée dans **Profil → Clés API → Créer une clé API**. Pour parcourir, choisissez **Read only**. Pour importer et gérer, choisissez **Accès total**. Sélectionnez **Restrictions and expiry → Protocols → Only the ones I pick → WebDAV** et imposez l’**Espace** voulu. Copiez le secret complet après **Générer la clé**. Votre rôle dans l’espace de travail doit aussi autoriser WebDAV et les actions demandées sur les fichiers.

Dans Windows, ouvrez **Services** et vérifiez le service **WebClient**. S’il est présent mais arrêté, un administrateur peut le démarrer si les règles de l’organisation le permettent. S’il est absent ou désactivé par ces règles, utilisez un autre client HTTPS WebDAV. Ne présumez pas que toutes les éditions actuelles de Windows le fournissent. Microsoft le déclare déprécié dans sa [note sur les fonctions Windows](https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features).

## Étapes : attribuez une lettre de lecteur dans l’Explorateur de fichiers

1. Ouvrez **File Explorer → This PC**. Choisissez **More (…) → Map network drive**, ou faites un clic droit sur **This PC** pour cette commande. Ces contrôles actuels figurent dans les [instructions Microsoft sur les lecteurs réseau](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows).
2. Sélectionnez une lettre **Drive** libre. Dans **Dossier**, collez l’URL HTTPS WebDAV copiée avec son chemin complet. La [procédure Microsoft du redirecteur WebDAV](https://learn.microsoft.com/en-us/iis/publish/using-webdav/using-the-webdav-redirector) documente bien une URL web dans cet assistant.
3. Utilisez **Connect using different credentials** si proposé. Choisissez si vous voulez **Reconnect at sign-in**. Ce réglage demande une reconnexion ultérieure, mais une clé expirée, un réseau indisponible ou des règles peuvent l’empêcher.
4. Sélectionnez **Terminer**. À la demande d’identifiants, saisissez l’adresse e-mail exacte du propriétaire de la clé comme nom d’utilisateur et la clé API `dos_…` complète comme mot de passe. N’utilisez ni le mot de passe Windows ni celui du compte dosya. Évitez de mémoriser l’identifiant sur un ordinateur partagé.
5. Ouvrez le lecteur créé. Avec un montage ordinaire, entrez dans **All** pour atteindre les fichiers réels. **Documents**, **Videos**, **Images**, **Shared** et **Deleted** sont en lecture seule. Une clé ancrée affiche directement les enfants du dossier autorisé.

**Add a network location** crée un emplacement nommé, pas un lecteur avec lettre. Cette option n’est pas nécessaire à la procédure **Map network drive** documentée. Ne passez pas de l’une à l’autre en présumant qu’une lettre a été attribuée. Si l’assistant Windows refuse l’URL HTTPS copiée, arrêtez-vous et utilisez Cyberduck au lieu d’inventer une adresse de partage SMB.

## Résultat attendu : vérifiez l’emplacement distant

Ouvrez un petit fichier connu et téléchargez-le dans un autre dossier local. Comparez la taille en octets et le contenu. Avec Accès total et le droit d’importer, copiez un fichier texte temporaire au nom unique dans **All** ou un dossier autorisé. Attendez la fin de la copie, actualisez **Fichiers** dans le même espace de travail dosya et vérifiez-y le nom, la taille et le contenu téléchargé.

L’Explorateur accède aux fichiers cloud. Un lecteur monté ne suffit pas à établir une synchronisation hors ligne. Enregistrer un fichier sous un nom distant existant dans un éditeur peut remplacer son contenu. Testez d’abord ce comportement avec un fichier temporaire. La conservation des versions est limitée : gardez des originaux indépendants pour récupérer vos données. Supprimer des éléments cloud peut les mettre dans la corbeille dosya et révoquer leurs liens de partage. Une copie purgée ne peut plus être restaurée.

## Limites et erreurs Windows

Microsoft documente **FileSizeLimitInBytes** à **50 000 000 octets** par défaut pour les transferts WebClient et **FileAttributesLimitInBytes** à **1 000 000 octets** pour les propriétés d’une collection. Ce sont des paramètres Windows, pas des capacités de stockage dosya. Réussir avec un petit échantillon ne prouve pas que de gros fichiers ou une longue liste fonctionneront. Essayez Cyberduck dans ces cas avant d’envisager une modification du registre par un administrateur.

La valeur documentée par défaut **1** de **BasicAuthLevel** n’autorise Basic que sur HTTPS. **0** le désactive. Gardez HTTPS pour l’authentification dosya par adresse e-mail et clé API. **2** autoriserait aussi HTTP non chiffré, sans être nécessaire ici. Les règles locales peuvent différer des valeurs documentées.

| Symptôme | Point à vérifier |
| --- | --- |
| **System error 67** / **The network name cannot be found** | Vérifiez la disponibilité de WebClient et l’URL HTTPS entière. Ce message ne prouve pas que la clé est erronée. |
| **System error 5** / **Access is denied** ou connexion répétée | Ressaisissez l’adresse e-mail du propriétaire et la clé complète. Vérifiez l’expiration, le protocole WebDAV et les droits du rôle. |
| Seuls les petits fichiers passent | Vérifiez les limites Windows de transfert et de collection, puis réessayez avec un client dédié. |
| Lecture possible, copie à la racine impossible | Entrez dans All ou la destination ancrée. Les vues en lecture seule refusent l’écriture. |
| **429**, **413**, **423** ou **507** de dosya | Respectez le délai de reprise, les règles de taille, les verrous ou les refus de stockage, sans modifier les paramètres d’authentification Windows. |

La documentation Microsoft du redirecteur vise d’anciennes versions Windows. Les noms actuels des commandes de l’Explorateur de fichiers et la note de dépréciation ont des sources distinctes. Aucune de ces sources ne prouve une compatibilité dosya testée sur votre appareil. Pour poursuivre le diagnostic, relevez l’erreur locale exacte et l’heure.

## Déconnectez sans supprimer les fichiers cloud

Dans This PC, déconnectez le lecteur à la fin. `net use Z: /delete` convient aussi pour un montage créé sous Z:. Si Windows a mémorisé la connexion, retirez l’identifiant correspondant dans **Credential Manager → Windows Credentials**. Révoquez la clé dédiée dans dosya pour empêcher sa réutilisation. Retirer ces connexions n’efface pas les fichiers importés. Traitez la suppression cloud séparément.

## Guides associés

- [Configuration WebDAV de Cyberduck](/integrations/webdav-cyberduck)
- [Limites et dépannage WebDAV détaillés](/integrations/webdav)