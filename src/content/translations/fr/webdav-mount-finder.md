---
{
  "articleId": "hc-webdav-mount-finder",
  "locale": "fr",
  "revision": 1,
  "title": "Montez WebDAV dosya dans le Finder de macOS",
  "summary": "Montez l’espace de travail actif dans le Finder avec l’URL WebDAV dosya, votre adresse e-mail et une clé API restreinte, puis diagnostiquez les échecs de montage.",
  "category": "integrations",
  "articleSlug": "webdav-mount-finder",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts et gestionnaires des méthodes WebDAV. Aucun montage Finder ni identifiant de production n’a été testé.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "montage WebDAV Finder",
    "montage de stockage cloud macOS",
    "URL WebDAV dosya",
    "clé WebDAV restreinte"
  ],
  "sourceRevision": 5,
  "sourceHash": "b70ebd1815f6ec8eeff1d55c6c73bccd463dc9c678d91e695bb0a9fcb597b626"
}
---
Le Finder peut monter un espace de travail dosya en volume réseau. Utilisez son adresse dans **Integrations → WebDAV**. Elle contient l’identifiant de l’espace de travail, un nom d’affichage encodé et une barre oblique finale. L’identifiant choisit l’espace de travail. Le nom final nomme seulement le volume monté : renommer l’espace de travail n’invalide donc pas un montage existant.

<figure class="help-screenshot"><a href="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp"><img src="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp" alt="Séquence Finder WebDAV : adresse d’espace de travail dosya, adresse e-mail comme nom d’utilisateur, clé API comme mot de passe et volume monté." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Utilisez l’adresse HTTPS propre à l’espace de travail et les identifiants HTTP Basic. Vérifiez ensuite que le Finder affiche l’arborescence dosya voulue. <a href="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

Votre rôle dans l’espace de travail doit inclure **WebDAV access**. Sinon, la page d’intégration affiche **Votre rôle ne permet pas d’utiliser WebDAV** et précise que les identifiants seront refusés. Demandez au propriétaire ou à un administrateur de modifier le rôle avant de chercher un problème dans le Finder.

Créez une clé distincte dans **Profil → Clés API**. Sous **Restrictions et expiration → Quel périmètre d’accès ?**, choisissez **Uniquement les protocoles choisis** et activez **WebDAV**. Une clé **Read only** permet de lister et télécharger. Utilisez **Accès total** seulement si le Finder doit importer, déplacer, renommer ou supprimer. Vous pouvez restreindre la clé à cet espace de travail. Un ancrage de dossier facultatif fait de ce dossier la racine du montage et masque tout ce qui est au-dessus ou à côté, dont les vues intelligentes `Documents`, `Videos`, `Images`, `Shared` et `Deleted`.

Copiez la clé à son affichage et conservez-la en lieu sûr. Le Finder utilise l’adresse e-mail dosya du propriétaire comme nom d’utilisateur et la clé `dos_…` complète comme mot de passe.

## Étapes

1. Dans dosya, passez à l’espace de travail à monter et ouvrez **Integrations → WebDAV**.
2. Copiez l’adresse sous **Point d’accès et identifiants**, de forme `https://api.dosya.dev/webdav/mount/WORKSPACE_ID/WORKSPACE_LABEL/`. Gardez la barre oblique finale.
3. Dans le Finder, choisissez **Aller → Se connecter au serveur…** ou appuyez sur <kbd>Commande</kbd>+<kbd>K</kbd>.
4. Collez l’adresse HTTPS copiée et sélectionnez **Connecter**.
5. Choisissez l’authentification comme utilisateur enregistré à la demande du Finder. Dans **Nom**, saisissez l’adresse e-mail du compte propriétaire de la clé API. Collez la clé `dos_…` dans **Mot de passe**.
6. Terminez la connexion et ouvrez le nouveau volume Finder. Vérifiez un dossier connu et téléchargez un petit fichier test. Avec une clé autorisant l’écriture, créez un dossier temporaire, puis supprimez-le après vérification.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Page d’intégration WebDAV dosya affichant l’adresse de l’espace de travail et l’instruction de connexion au Finder de macOS." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La page d’intégration fournit l’adresse exacte de l’espace de travail actif et indique l’authentification par adresse e-mail et clé API. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Dépannage

- Des demandes d’identifiants répétées indiquent souvent un refus de la paire HTTP Basic. Vérifiez que le nom d’utilisateur est l’adresse e-mail du propriétaire de la clé, que le mot de passe commence par `dos_`, que la clé est active et que ses protocoles incluent WebDAV. Une paire mal formée ou invalide renvoie `Unauthorized`.
- **This API key is pinned to a different workspace** indique que l’adresse et la clé désignent des espaces de travail différents. Passez à celui imposé par la clé, puis recopiez l’adresse.
- **This role is not permitted to use WebDAV** signale un problème de droits du rôle. Modifier les paramètres du Finder ne peut pas donner cet accès.
- **This API key's anchor folder is no longer available** indique que le dossier de l’identifiant est dans la corbeille ou supprimé. Restaurez-le ou créez une clé de remplacement avec un ancrage existant.
- Une clé ancrée est volontairement refusée par REST et SFTP, mais reste valide pour WebDAV et S3. Si le Finder affiche la racine de l’espace de travail au lieu du dossier attendu, arrêtez-vous et vérifiez les restrictions **Espace** et **Dossier** de la clé.
- Une clé `Read only` refuse l’écriture. Le Finder peut afficher le volume normalement tandis que la création, le renommage ou la suppression échouent. N’élargissez pas le périmètre pour faire passer un test de lecture.

Déconnecter le volume Finder ne change aucune donnée cloud. Supprimer via un montage en accès total modifie le contenu dosya, dans les limites des droits de suppression du membre et des règles de verrouillage.

## Résultat attendu

Le Finder affiche un volume nommé d’après le dernier segment de l’adresse. Il ne liste que l’espace de travail ou la sous-arborescence ancrée autorisée par l’identifiant. Le petit test de lecture réussit. Toute écriture tentée respecte le périmètre de la clé et les droits du rôle sur les fichiers.

## Guides associés

- [Connectez WebDAV](/integrations/webdav)
- [Utilisez Cyberduck](/integrations/webdav-cyberduck)