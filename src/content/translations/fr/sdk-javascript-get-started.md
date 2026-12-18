---
{
  "articleId": "hc-sdk-javascript-get-started",
  "locale": "fr",
  "revision": 1,
  "title": "Premiers pas avec le SDK JavaScript",
  "summary": "Installez le paquet dosyadev depuis npm, connectez-le avec une clé API, puis importez, listez et téléchargez votre premier fichier en JavaScript ou TypeScript.",
  "category": "developers",
  "articleSlug": "sdk-javascript-get-started",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après le dépôt dosya-js (package.json, README.md, src/client.ts, src/http.ts, src/errors.ts, src/types/{common,upload,files,download,shares,workspaces}.ts, src/resources/{upload,files,download,workspaces}.ts) et la version npm publiée dosyadev 0.2.0. Le code d’exemple a été vérifié avec TypeScript en mode strict contre les types du SDK. Il n’a pas été exécuté contre l’API de production, et l’utilisation avec Deno, Bun et dans un navigateur n’a pas été testée.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-rest-api-connect",
    "hc-sdk-errors-retries",
    "hc-sdk-java-get-started"
  ],
  "keywords": [
    "sdk javascript",
    "sdk typescript",
    "dosyadev npm",
    "importer un fichier avec node.js",
    "npm install dosyadev",
    "client js dosya",
    "envoyer un fichier depuis node"
  ],
  "sourceRevision": 1,
  "sourceHash": "b49fc3f4772e40410793880dae56e5b77e5d65b739e30ed1b4e1cfd26e264fe7"
}
---
Notre SDK JavaScript est publié sur npm sous le nom `dosyadev`. Il expose l’API REST de dosya sous forme d’appels typés, découpe pour vous les grosses importations en parties reprenables et relance les requêtes sans risque quand le réseau décroche. Ce guide vous mène d’un projet vide à un fichier importé, listé et téléchargé.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" alt="Quatre volets : créer une clé API, installer le paquet npm, importer un fichier et le vérifier dans la liste de l’espace de travail." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le SDK lit la clé dans votre environnement : elle n’a jamais besoin de figurer dans votre code source. <a class="workflow-map-full" href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- **Node.js 18 ou version ultérieure.** Le paquet n’a aucune dépendance d’exécution et utilise le `fetch` intégré. Il est livré en module ES et en CommonJS, avec les types TypeScript.
- **Une clé API.** Créez-en une sous **Profil**, puis **Clés API**, comme décrit dans [Créer et gérer une clé API](/developers/api-key). Pour ce guide, choisissez **Sauvegarde** ou **Accès total**, car l’exemple importe et lit. Une clé **Importation uniquement** peut importer, mais ne peut ni lister ni télécharger. Si vous restreignez les protocoles, incluez **API REST**.

Le client refuse une clé qui ne commence pas par `dos_` : un libellé collé par erreur ou une valeur tronquée échoue donc tout de suite, et non à la première requête.

## Installer et connecter

```bash
npm install dosyadev
export DOSYA_API_KEY="dos_..."
```

Enregistrez ceci sous le nom `first-upload.mjs`, à côté d’un fichier nommé `report.pdf` :

```javascript
import { readFile } from "node:fs/promises";
import { DosyaClient } from "dosyadev";

const client = new DosyaClient({ apiKey: process.env.DOSYA_API_KEY });

const { workspaces } = await client.workspaces.list();
const workspaceId = workspaces[0].id;

const { file } = await client.upload.file({
  workspaceId,
  fileName: "report.pdf",
  body: await readFile("report.pdf"),
  onProgress: (p) => console.log(`${p.percent}%`),
});
console.log("Uploaded", file.id);

const { files } = await client.files.list({ workspaceId, sort: "modified_desc" });
for (const f of files) console.log(f.name, f.sizeBytes);

const { url } = await client.download.getUrl(file.id, { ttl: 600 });
console.log(url);
```

`workspaces.list()` renvoie d’abord l’espace de travail le plus ancien. Si votre clé est limitée à un espace de travail, c’est le seul que vous voyez.

## Étapes

1. Créez une clé API avec le droit Sauvegarde ou Accès total et copiez la valeur qui commence par dos_.
2. Stockez la clé dans la variable d’environnement DOSYA_API_KEY que lit votre code JavaScript, plutôt que de la coller dans le code.
3. Lancez npm install dosyadev dans un projet qui utilise Node.js 18 ou une version ultérieure.
4. Enregistrez l’exemple ci-dessus sous first-upload.mjs et placez un fichier report.pdf à côté.
5. Lancez node first-upload.mjs et regardez le pourcentage d’importation monter jusqu’à 100.
6. Vérifiez que report.pdf apparaît en premier dans la liste affichée et que le lien de téléchargement ouvre le fichier.

## Ce qui se passe avec les fichiers plus gros

Les fichiers de 50 Mio au plus sont envoyés en une seule requête. Au-delà, le fichier est envoyé en parties de 10 Mio que le SDK lit une à une : un fichier de plusieurs gigaoctets n’est donc jamais chargé entièrement en mémoire. Importer un nom qui existe déjà dans le dossier ajoute une nouvelle version de ce fichier au lieu d’une seconde copie. Pour placer le fichier ailleurs qu’à la racine de l’espace de travail, passez `folderId`.

## Résultat attendu

Le script affiche la progression de l’importation, l’identifiant du nouveau fichier, une liste avec `report.pdf` en tête et un lien de téléchargement. Le lien expire après le nombre de secondes passé dans `ttl`, que le serveur plafonne à une heure. Le fichier apparaît aussi dans l’espace de travail, dans l’application web.

## Guides associés

- [Créer et gérer une clé API](/developers/api-key)
- [Choisir les droits d’une clé API : lecture, importation, sauvegarde ou accès total](/developers/api-key-scopes)
- [Gérer les erreurs et les nouvelles tentatives dans les SDK dosya](/developers/sdk-errors-retries)
- [Premiers pas avec le SDK Java](/developers/sdk-java-get-started)
- [Premiers pas avec l’API REST de stockage cloud](/developers/rest-api-quickstart)
