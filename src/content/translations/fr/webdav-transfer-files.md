---
{
  "articleId": "hc-webdav-transfer-files",
  "locale": "fr",
  "revision": 2,
  "title": "Importer et télécharger des fichiers par WebDAV",
  "summary": "Importez et téléchargez des fichiers dans dosya par WebDAV, vérifiez tailles et sommes de contrôle, et comprenez périmètres, multipart, versions et erreurs de transfert.",
  "category": "integrations",
  "articleSlug": "webdav-transfer-files",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Vérification locale dans le code source le 2026-10-14, d’après apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/usage/enforce.ts, apps/api/src/lib/versioned-write.ts et apps/api/src/pages/webdav/[...path].ts. Aucun transfert de fichier n’a été effectué en production.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "transfert de fichiers WebDAV",
    "opérations sur lecteur WebDAV monté",
    "aide dosya",
    "intégration au stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "6171c039e859d361fba4c8e3a7357382847ada99bf9485096bc69758d0f66d41"
}
---
Un PUT WebDAV importe dans l’arborescence réelle sous **All** ou une racine ancrée, tandis qu’un GET télécharge depuis les chemins réels et les vues intelligentes à plat. **Read only** permet de télécharger mais pas d’importer. **Importation uniquement** permet d’importer mais pas de télécharger. Un client qui doit vérifier dans les deux sens a besoin d’**Accès total** et des droits correspondants dans l’espace de travail.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : choisir un dossier réel inscriptible, terminer un PUT, comparer le nom, la taille et la somme de contrôle, puis télécharger un fichier connu sous un nouveau nom local." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : choisir un dossier réel inscriptible, terminer un PUT, comparer le nom, la taille et la somme de contrôle, puis télécharger un fichier connu sous un nouveau nom local. <a class="workflow-map-full" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Chaque importation WebDAV envoie le fichier entier en une seule requête, et une requête peut transporter au maximum environ 100 Mo. Un fichier plus gros est refusé avec 413 avant d’atteindre votre espace de travail. Au-delà, utilisez l’application web, le [point de terminaison S3](/integrations/s3-connect) avec les importations multipart, ou [rclone via S3](/integrations/rclone). dosya exige `Content-Length` à l’importation et vérifie le nombre réel d’octets avant validation. Les règles d’extension et de taille de l’espace de travail, le quota de stockage, les limites de taille par fichier de la clé ou du rôle et les limites de transferts simultanés peuvent refuser le transfert avant ou pendant l’envoi des octets.

## Étapes

1. Montez l’adresse de l’espace de travail avec son libellé, l’adresse e-mail du propriétaire de la clé et la clé API, puis ouvrez **All** ou la racine ancrée. Choisissez une destination inscriptible et un échantillon local au nom unique.
2. Vérifiez que la clé et le rôle peuvent importer, ainsi que le stockage restant et toute taille maximale par fichier. Importez l’échantillon et attendez que le client reçoive la réponse PUT finale.
3. Actualisez la destination et comparez le nom et la taille dans Fichiers de dosya. Si le client envoie `OC-Checksum` avec SHA-256/MD5 ou `Content-MD5`, dosya refuse toute différence avec **Checksum mismatch: the bytes received do not match the digest the client declared**.
4. Choisissez un fichier distant connu que le rôle peut télécharger, enregistrez-le sous un nouveau nom local et attendez la fin du téléchargement. dosya accepte une seule plage d’octets à la fois et renvoie 206 pour un téléchargement partiel valide.
5. Comparez la taille téléchargée et calculez une somme de contrôle locale à comparer à la source fiable ou à l’échantillon importé. La date de modification affichée ne prouve pas à elle seule un contenu identique.
6. Reconnectez-vous ou actualisez la liste une fois pour vérifier que les fichiers sont bien conservés. Supprimez les fichiers jetables seulement après le test dans les deux sens, car une suppression WebDAV autorisée met le contenu cloud dans la corbeille et révoque ses liens de partage.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Vue WebDAV dosya : la carte Browse indique Open, edit, save files pour les transferts sur lecteur monté." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue WebDAV dosya : la carte Browse indique explicitement Open, edit, save files pour les transferts sur lecteur monté. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Un PUT sans longueur renvoie 411, une longueur invalide 400, un refus de règles ou de périmètre 403, un fichier trop gros 413, un quota épuisé 507, un contenu verrouillé 423, et un refus d’usage ou de simultanéité 429 avec `Retry-After`. Un corps d’importation plus court ou plus long qu’annoncé est refusé, et non enregistré avec une taille erronée.

Importer sous un nom existant crée la version suivante et remplace le contenu actuel une fois les préconditions ETag satisfaites. `If-Match` et `If-None-Match` peuvent renvoyer 412 si un autre client a modifié ou créé la cible. Vérifiez l’état avant de relancer une écriture dont le résultat est incertain.

## Résultat attendu

Le fichier importé apparaît dans le dossier dosya voulu avec la taille annoncée, la copie téléchargée contient les octets attendus et toute comparaison de somme de contrôle réussit. Les refus liés au périmètre, aux règles, aux verrous, au quota, aux préconditions et à l’usage restent identifiables par leur statut et leur message exacts.

## Guides associés

- [Se connecter avec WebDAV](/integrations/webdav)
- [Connecter dosya à Cyberduck](/integrations/webdav-cyberduck)
