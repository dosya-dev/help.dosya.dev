---
{
  "articleId": "hc-api-key-protocols",
  "locale": "fr",
  "revision": 1,
  "title": "Limiter une clé API à certains protocoles",
  "summary": "Limitez une clé API aux protocoles REST, WebDAV, SFTP ou S3 voulus, testez un accès autorisé et un refus, et évitez les combinaisons que le serveur ne peut pas appliquer.",
  "category": "developers",
  "articleSlug": "api-key-protocols",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de apps/web/src/lib/api-keys.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/access/gate.ts, apps/api/src/lib/access/credential.ts, apps/api/src/middleware.ts, apps/ftp-server/src/access.ts et apps/ftp-server/src/sftp.ts. En production : la matrice de compatibilité des protocoles attend confirmation sur le service réel.",
  "related": [
    "hc-api-key",
    "hc-webdav-connect",
    "hc-rclone-copy"
  ],
  "keywords": [
    "clé limitée par protocole",
    "clé WebDAV",
    "clé S3",
    "clé SFTP",
    "clé API REST",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "a528b89d1ae7935e55e12000baaa152927711e80fad42efaf82102aff5273a89"
}
---
Les contrôles de protocole décident quels accès réseau acceptent un secret. Ils complètent les droits, le périmètre d’espace de travail, le rôle, les conditions d’origine et les limites d’usage.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" alt="Quatre volets : choisir les protocoles requis, préparer les identifiants S3 séparés et les droits du rôle, tester un accès autorisé et vérifier le refus du protocole non coché dans la réponse JSON, DAV ou S3, ou dans le client." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre volets : choisir les protocoles requis, préparer les identifiants S3 séparés et les droits du rôle, tester un accès autorisé et vérifier le refus du protocole non coché dans la réponse JSON, DAV ou S3, ou dans le client. <a class="workflow-map-full" href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Protocoles disponibles

Dans **Restrictions et expiration** → **Quel périmètre d’accès ?**, choisissez **Tous les protocoles** ou **Uniquement les protocoles choisis**. Les choix sont **WebDAV**, **SFTP**, **Passerelle S3** et **API REST**.

Pour choisir les protocoles un par un, cochez-en au moins un. Si la sélection est vide, le modèle de création n’envoie aucune restriction. Le serveur enregistre alors un accès à tous les protocoles.

## Étapes

1. Déterminez le protocole réel du client sans le déduire du nom de l’outil.
2. Ouvrez **Créer une clé API**, choisissez les droits minimaux et développez **Restrictions et expiration**.
3. Sélectionnez **Uniquement les protocoles choisis** et cochez chaque protocole requis. Laissez les autres décochés.
4. Vérifiez le périmètre d’espace de travail. Ne combinez pas un ancrage de dossier avec REST ou SFTP : l’identifiant ancré ne fonctionne que via WebDAV et S3, même si d’autres cases sont cochées.
5. Générez et stockez la clé. Pour S3, choisissez séparément **Activer** sous **Identifiants S3** et copiez l’**Identifiant de clé d’accès** et le secret à affichage unique, avec le point d’accès et la région.
6. Effectuez une requête sans risque via un protocole coché, puis testez-en un non coché. Exigez son refus, pas une opération réussie.

## Règles de compatibilité

Choisir un protocole n’accorde pas de droit de lecture ou d’écriture. Une clé **Read only** ne peut modifier les données via un protocole activé, et **Importation uniquement** ne gagne pas le droit de lister. Le rôle actuel doit aussi inclure `access_webdav`, `access_sftp` ou `access_s3` pour ces passerelles. Les routes REST appliquent leurs propres droits de rôle.

Les ancrages de dossier s’appliquent seulement à WebDAV et S3. Ajouter REST ou SFTP ne rend pas la combinaison utilisable. S3 ne s’authentifie jamais avec la valeur `dos_…` affichée : il exige l’**Identifiant de clé d’accès** et la **Clé d’accès secrète** activés séparément. Une clé avec **Plages IP autorisées** ne peut utiliser SFTP, car le serveur SFTP se connecte pour l’utilisateur. Le refus explique que l’adresse source ne peut être vérifiée et invite à changer de protocole ou à retirer la restriction IP.

Le corps du refus dépend du protocole. REST renvoie du JSON, par exemple `This API key is not permitted to use the api surface`. WebDAV renvoie une erreur XML DAV avec son message texte. S3 renvoie du XML `AccessDenied`. SFTP expose une erreur d’authentification ou d’opération dans le client, pas du JSON REST.

Changer l’accès aux protocoles exige une clé de remplacement : les identifiants enregistrés sont immuables. Validez le nouvel accès avant de révoquer irréversiblement l’ancienne ligne.

## Résultat attendu

L’authentification réussit via chaque protocole choisi requis par le client. Un protocole exclu renvoie son 403 spécifique ou une erreur client. Aucun choix n’élargit les droits d’opération de l’identifiant.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restrictions de clé API dosya : choix des protocoles et contrôles d’emplacement." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Limiter une clé aux protocoles choisis réduit l’impact d’une réutilisation accidentelle. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Guides associés

- [Créer et gérer une clé API](/developers/api-key)
- [Se connecter avec WebDAV](/integrations/webdav)
- [Utiliser rclone](/integrations/rclone)
