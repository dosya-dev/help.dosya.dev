---
{
  "articleId": "hc-sdk-javascript-get-started",
  "locale": "en",
  "revision": 1,
  "title": "Get started with the JavaScript SDK",
  "summary": "Install the dosyadev package from npm, connect it with an API key, then upload, list and download your first file from JavaScript or TypeScript.",
  "category": "developers",
  "articleSlug": "sdk-javascript-get-started",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against the dosya-js repository (package.json, README.md, src/client.ts, src/http.ts, src/errors.ts, src/types/{common,upload,files,download,shares,workspaces}.ts, src/resources/{upload,files,download,workspaces}.ts) and the published npm version dosyadev 0.2.0. The sample code was type-checked against the SDK typings with TypeScript in strict mode. It was not run against the production API, and Deno, Bun and browser use were not tested.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-rest-api-connect",
    "hc-sdk-errors-retries",
    "hc-sdk-java-get-started"
  ],
  "keywords": [
    "javascript sdk",
    "typescript sdk",
    "dosyadev npm",
    "node.js file upload",
    "npm install dosyadev",
    "dosya js client",
    "upload file from node"
  ]
}
---
Our JavaScript SDK is published on npm as `dosyadev`. It wraps the dosya REST API in typed calls, splits large uploads into resumable parts for you, and retries safe requests when the network drops. This guide takes you from an empty project to one uploaded, listed and downloaded file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" alt="Four panels show creating an API key, installing the npm package, uploading a file and checking it in the workspace listing." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>The SDK reads the key from your environment, so it never has to sit in your source code. <a class="workflow-map-full" href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Before you start

- **Node.js 18 or later.** The package has no runtime dependencies and uses the built-in `fetch`. It ships both ES module and CommonJS builds, plus TypeScript types.
- **An API key.** Create one under **Profile**, then **API keys**, as described in [Creating and managing an API key](/developers/api-key). For this guide, choose **Backup** or **Full access**, because the sample both uploads and reads. An **Upload only** key can upload but cannot list or download. If you restrict protocols, include **REST API**.

The client refuses a key that does not start with `dos_`, so a pasted label or a truncated value fails at once instead of on the first request.

## Install and connect

```bash
npm install dosyadev
export DOSYA_API_KEY="dos_..."
```

Save this as `first-upload.mjs` next to a file called `report.pdf`:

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

`workspaces.list()` returns the oldest workspace first. If your key is limited to one workspace, that is the only one you see.

## Steps

1. Create an API key with Backup or Full access permission and copy the value that starts with dos_.
2. Store the key in the DOSYA_API_KEY environment variable that your JavaScript reads, rather than pasting it into the code.
3. Run npm install dosyadev in a project that uses Node.js 18 or later.
4. Save the sample above as first-upload.mjs and put a report.pdf file beside it.
5. Run node first-upload.mjs and watch the upload percentage climb to 100.
6. Check that report.pdf is first in the printed listing and that the download link opens the file.

## What happens with larger files

Files up to 50 MiB go up in a single request. Anything larger is sent in 10 MiB parts that the SDK reads one at a time, so a file of several gigabytes is never held in memory. Uploading a name that already exists in the folder adds a new version of that file rather than a second copy. To place the file somewhere other than the workspace root, pass `folderId`.

## Expected result

The script prints the upload progress, the new file id, a listing with `report.pdf` at the top, and a download link. The link expires after the number of seconds you passed as `ttl`, which the server caps at one hour. The file also appears in the workspace in the web app.

## Related guides

- [Creating and managing an API key](/developers/api-key)
- [Choose read, upload, backup or full API-key permission](/developers/api-key-scopes)
- [Handle errors and retries in the dosya SDKs](/developers/sdk-errors-retries)
- [Get started with the Java SDK](/developers/sdk-java-get-started)
- [Cloud storage REST API quickstart](/developers/rest-api-quickstart)
