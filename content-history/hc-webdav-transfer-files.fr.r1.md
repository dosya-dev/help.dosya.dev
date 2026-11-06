---
{
  "articleId": "hc-webdav-transfer-files",
  "locale": "fr",
  "revision": 1,
  "title": "Importez et téléchargez des fichiers par WebDAV",
  "summary": "Importez et téléchargez des fichiers par WebDAV dosya, vérifiez les tailles ou les sommes de contrôle et comprenez les périmètres, le multipart, les versions et les erreurs de transfert.",
  "category": "integrations",
  "articleSlug": "webdav-transfer-files",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Revue locale des sources le 14/10/2026 : apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/usage/enforce.ts, apps/api/src/lib/versioned-write.ts et apps/api/src/pages/webdav/[...path].ts. Aucun transfert de fichier en production n’a été effectué.",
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
  "sourceRevision": 5,
  "sourceHash": "954afe84540094f40c711afd305aad60236c2654cdff7051747750e1fcc8f869"
}
---
PUT WebDAV importe dans l’arborescence réelle sous **All** ou la racine ancrée. GET télécharge depuis les chemins réels et les vues intelligentes à plat. **Read only** télécharge sans importer. **Importation uniquement** importe sans télécharger. Pour vérifier dans les deux sens, il faut **Accès total** et les droits correspondants dans l’espace de travail.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : choisir un dossier réel inscriptible, terminer un PUT, comparer le nom, la taille et la somme de contrôle, puis télécharger des octets connus sous un nouveau nom local." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : choisir un dossier réel inscriptible, terminer un PUT, comparer le nom, la taille et la somme de contrôle, puis télécharger des octets connus sous un nouveau nom local. <a class="workflow-map-full" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

dosya exige `Content-Length` à l’importation, transmet les fichiers de plus de 50 Mio en parties multipart de 10 Mio et vérifie les octets reçus avant validation. Les règles d’extension et de taille de l’espace de travail, le quota de stockage, les limites de taille par fichier du rôle ou de la clé et de transferts simultanés peuvent bloquer le transfert avant ou pendant l’envoi des octets.

## Étapes

1. Montez l’adresse de l’espace de travail avec son libellé, l’adresse e-mail du propriétaire de la clé et la clé API. Ouvrez **All** ou la racine ancrée. Choisissez une destination inscriptible et un échantillon local au nom unique.
2. Vérifiez les droits d’importation de la clé et du rôle, le stockage restant et la taille maximale par fichier. Importez l’échantillon et attendez que le client reçoive la réponse PUT finale.
3. Actualisez la destination et comparez le nom et la taille dans Fichiers de dosya. Si le client envoie `OC-Checksum` avec SHA-256/MD5 ou `Content-MD5`, dosya refuse toute différence avec **Checksum mismatch: the bytes received do not match the digest the client declared**.
4. Choisissez un fichier distant connu que le rôle peut télécharger. Enregistrez-le sous un nouveau nom local et attendez la fin. dosya accepte une plage d’octets à la fois et renvoie 206 pour un téléchargement partiel valide.
5. Comparez la taille téléchargée et calculez une somme de contrôle locale à comparer à la source fiable ou à l’échantillon importé. La date de modification affichée seule ne prouve pas un contenu identique.
6. Reconnectez-vous ou relistez une fois pour vérifier la persistance. Retirez les fichiers temporaires seulement après le test dans les deux sens : une suppression WebDAV autorisée met le contenu cloud dans la corbeille et révoque ses liens de partage.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Vue WebDAV dosya : la carte Browse indique Open, edit, save files pour les transferts sur lecteur monté." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vue WebDAV dosya : la carte Browse indique explicitement Open, edit, save files pour les transferts de fichiers sur lecteur monté. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

PUT sans longueur renvoie 411, une longueur invalide 400, un refus de règles ou de périmètre 403, un fichier trop gros 413, un quota épuisé 507, un contenu protégé 423 et un refus d’usage ou de simultanéité 429 avec `Retry-After`. Un corps d’importation plus court ou plus long qu’annoncé est refusé, jamais enregistré avec une taille erronée.

Importer sous un nom existant crée la version suivante et modifie les octets courants après validation des préconditions ETag. `If-Match` et `If-None-Match` peuvent renvoyer 412 si un autre client a modifié ou créé la cible. Vérifiez l’état avant de rejouer une écriture au résultat incertain.

## Résultat attendu

Le fichier importé apparaît à la taille annoncée dans le dossier dosya voulu. La copie téléchargée contient les octets attendus et toute comparaison de somme de contrôle réussit. Les refus liés au périmètre, aux règles, aux verrous, au quota, aux préconditions ou à l’usage restent identifiables par leur statut et leur message exacts.

## Guides associés

- [Connectez-vous avec WebDAV](/integrations/webdav)
- [Connectez dosya à Cyberduck](/integrations/webdav-cyberduck)