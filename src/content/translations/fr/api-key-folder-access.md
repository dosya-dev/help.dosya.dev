---
{
  "articleId": "hc-api-key-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Limiter une clé API à un dossier d’espace de travail",
  "summary": "Ancrez un identifiant à un dossier pour WebDAV ou S3, vérifiez la sous-arborescence montée et comprenez les effets de la mise à la corbeille ou de la suppression définitive de l’ancrage.",
  "category": "developers",
  "articleSlug": "api-key-folder-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/webdav/[...path].anchor-homes.unit.test.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/pages/s3/[...path].unit.test.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/lib/access/gate.ts, apps/api/src/middleware.ts, apps/api/src/lib/access/folder-scoped-keys.ts, apps/ftp-server/src/sftp.ts et apps/web/src/components/api-keys/api-keys-section.tsx. En production : le comportement réel de l’ancrage reste à revérifier après publication.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "clé API limitée à un dossier",
    "clé d’espace de travail",
    "ancrage de dossier",
    "identifiant restreint",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "ec9e9d1aaa4740e5769171a4bfb75305bc80a2b3cc5a8cec62661e2a179c6404"
}
---
L’ancrage de dossier fait de la sous-arborescence choisie la racine visible de l’identifiant. Cette restriction s’applique aux passerelles WebDAV et S3, pas à REST ni SFTP.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" alt="Quatre volets : choisir l’ancrage de dossier, préparer WebDAV ou les identifiants S3 à affichage unique, vérifier le droit de protocole du rôle et refuser le chemin d’un dossier frère." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets : choisir l’ancrage de dossier, préparer WebDAV ou les identifiants S3 à affichage unique, vérifier le droit de protocole du rôle et refuser le chemin d’un dossier frère. <a class="workflow-map-full" href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Combinaison prise en charge

Ouvrez **Profil → Clés API**, choisissez **Créer une clé API**, puis développez **Restrictions et expiration**. Sous **Quel périmètre d’accès ?**, choisissez un espace de travail et utilisez **Choisir un dossier…**. Le sélecteur s’intitule **Limiter la clé à un dossier**. Confirmez avec **Sélectionner un dossier**.

Sélectionnez **WebDAV** ou **Passerelle S3** sous **Protocoles**. Le rôle dans l’espace de travail doit inclure `access_webdav` pour WebDAV ou `access_s3` pour S3. REST ordinaire renvoie un JSON avec `This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway`. Un client SFTP signale plutôt une erreur d’authentification ou de requête de sa passerelle.

## Étapes

1. Créez une arborescence de test jetable dans un espace de travail, avec un fichier dans l’ancrage prévu et un autre dans un dossier frère.
2. Dans la boîte de dialogue de clé, choisissez les droits requis, limitez l’espace de travail, sélectionnez l’ancrage via **Choisir un dossier…** et autorisez WebDAV ou S3.
3. Générez le secret `dos_…` pour WebDAV. Pour S3, développez la clé enregistrée, choisissez **Activer** sous **Identifiants S3** et copiez les valeurs à affichage unique : **Identifiant de clé d’accès**, **Clé d’accès secrète**, **Point d’accès** et **Région**.
4. Vérifiez le droit de protocole du rôle du membre, puis montez WebDAV ou accédez à l’espace de travail S3. Exigez que sa racine commence au dossier choisi.
5. Lisez ou écrivez l’élément test autorisé dans cette sous-arborescence, selon les droits de la clé.
6. Demandez le chemin du dossier frère et exigez un refus. Consignez la limite vérifiée, puis révoquez la clé jetable.

## Cycle de vie de l’ancrage

Portée, protocole, rôle actuel du membre, verrous et autres conditions de clé restent applicables. WebDAV renvoie un texte tel que `This API key is not permitted to use WebDAV` ou `This role is not permitted to use WebDAV`. S3 renvoie un XML `AccessDenied` avec le message équivalent de passerelle ou de rôle. Le périmètre de dossier du membre humain peut réduire encore l’accès de l’identifiant. Deux périmètres incompatibles renvoient `This API key is anchored outside your permitted folder`.

Si l’ancrage est mis à la corbeille, WebDAV et S3 renvoient `This API key's anchor folder is no longer available`. Restaurer ce dossier peut rendre son ID réutilisable. Supprimer définitivement l’ancrage ou une sous-arborescence qui le contient supprime toutes les clés qui y sont ancrées et vide leurs caches d’authentification REST/S3. La suppression de ces clés est irréversible.

Déplacer ou renommer un ancrage actif conserve l’ID stocké du dossier. Les clients voient donc la même sous-arborescence au nouvel emplacement ou sous le nouveau nom, sans recevoir un identifiant de nouvelle portée.

## Résultat attendu

La racine du protocole expose le dossier choisi et ses descendants. Les données des dossiers frères sont inaccessibles. Un ancrage à la corbeille ou purgé définitivement ferme l’accès, sans l’élargir.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restrictions de clé API dosya : limites d’espace de travail, de dossier et de protocole." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Combinez l’ancrage de dossier avec des droits d’opération adaptés. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Créer et gérer une clé API](/developers/api-key)
- [Choisir les droits de clé](/developers/api-key-scopes)
- [Limiter un membre à un dossier](/workspaces/folder-access)
