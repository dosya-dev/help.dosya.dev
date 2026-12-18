---
{
  "articleId": "hc-sdk-javascript-get-started",
  "locale": "de",
  "revision": 1,
  "title": "Erste Schritte mit dem JavaScript-SDK",
  "summary": "Das Paket dosyadev aus npm installieren, mit einem API-Schlüssel verbinden und dann mit JavaScript oder TypeScript die erste Datei hochladen, auflisten und herunterladen.",
  "category": "developers",
  "articleSlug": "sdk-javascript-get-started",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand des Repositorys dosya-js (package.json, README.md, src/client.ts, src/http.ts, src/errors.ts, src/types/{common,upload,files,download,shares,workspaces}.ts, src/resources/{upload,files,download,workspaces}.ts) und der veröffentlichten npm-Version dosyadev 0.2.0 quellengeprüft. Der Beispielcode wurde mit TypeScript im Strict-Modus gegen die Typen des SDK geprüft. Gegen die Produktions-API wurde er nicht ausgeführt, und die Nutzung mit Deno, Bun und im Browser wurde nicht getestet.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-rest-api-connect",
    "hc-sdk-errors-retries",
    "hc-sdk-java-get-started"
  ],
  "keywords": [
    "JavaScript-SDK",
    "TypeScript-SDK",
    "dosyadev npm",
    "Datei-Upload mit Node.js",
    "npm install dosyadev",
    "dosya JS-Client",
    "Datei aus Node hochladen"
  ],
  "sourceRevision": 1,
  "sourceHash": "b49fc3f4772e40410793880dae56e5b77e5d65b739e30ed1b4e1cfd26e264fe7"
}
---
Unser JavaScript-SDK ist auf npm als `dosyadev` veröffentlicht. Es bildet die dosya-REST-API in typisierten Aufrufen ab, teilt große Uploads für Sie in fortsetzbare Teile und wiederholt sichere Anfragen, wenn das Netz abbricht. Diese Anleitung führt Sie von einem leeren Projekt bis zu einer hochgeladenen, aufgelisteten und heruntergeladenen Datei.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" alt="Vier Schritte: einen API-Schlüssel erstellen, das npm-Paket installieren, eine Datei hochladen und sie in der Workspace-Auflistung prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das SDK liest den API-Schlüssel aus Ihrer Umgebung. Er muss also nie in Ihrem Quellcode stehen. <a class="workflow-map-full" href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vorbereitung

- **Node.js 18 oder neuer.** Das Paket hat keine Laufzeitabhängigkeiten und nutzt das eingebaute `fetch`. Es enthält Builds als ES-Modul und als CommonJS sowie TypeScript-Typen.
- **Ein API-Schlüssel.** Erstellen Sie ihn unter **Profil** und dann **API-Schlüssel**, wie in [Einen API-Schlüssel erstellen und verwalten](/developers/api-key) beschrieben. Wählen Sie für diese Anleitung **Sicherung** oder **Vollzugriff**, denn das Beispiel lädt hoch und liest. Ein API-Schlüssel mit **Nur Upload** kann hochladen, aber weder auflisten noch herunterladen. Wenn Sie Protokolle einschränken, schließen Sie **REST API** ein.

Der Client lehnt einen API-Schlüssel ab, der nicht mit `dos_` beginnt. Eine versehentlich eingefügte Bezeichnung oder ein abgeschnittener Wert scheitert also sofort und nicht erst bei der ersten Anfrage.

## Installieren und verbinden

```bash
npm install dosyadev
export DOSYA_API_KEY="dos_..."
```

Speichern Sie Folgendes als `first-upload.mjs` neben einer Datei namens `report.pdf`:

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

`workspaces.list()` liefert den ältesten Workspace zuerst. Ist Ihr API-Schlüssel auf einen Workspace beschränkt, sehen Sie nur diesen.

## Schritte

1. Erstellen Sie einen API-Schlüssel mit der Berechtigung Sicherung oder Vollzugriff und kopieren Sie den Wert, der mit dos_ beginnt.
2. Legen Sie den API-Schlüssel in der Umgebungsvariablen DOSYA_API_KEY ab, die Ihr JavaScript liest, statt ihn in den Code einzufügen.
3. Führen Sie npm install dosyadev in einem Projekt aus, das Node.js 18 oder neuer nutzt.
4. Speichern Sie das Beispiel oben als first-upload.mjs und legen Sie eine Datei report.pdf daneben.
5. Führen Sie node first-upload.mjs aus und verfolgen Sie, wie der Upload auf 100 Prozent steigt.
6. Prüfen Sie, dass report.pdf in der ausgegebenen Auflistung oben steht und der Downloadlink die Datei öffnet.

## Was bei größeren Dateien passiert

Dateien bis 50 MiB werden in einer einzigen Anfrage hochgeladen. Alles Größere wird in Teilen zu 10 MiB gesendet, die das SDK nacheinander liest. Eine Datei mit mehreren Gigabyte liegt also nie vollständig im Arbeitsspeicher. Laden Sie einen Namen hoch, der im Ordner schon existiert, entsteht eine neue Version dieser Datei statt einer zweiten Kopie. Um die Datei an einer anderen Stelle als im Stammordner des Workspaces abzulegen, übergeben Sie `folderId`.

## Erwartetes Ergebnis

Das Skript gibt den Upload-Fortschritt, die ID der neuen Datei, eine Auflistung mit `report.pdf` an erster Stelle und einen Downloadlink aus. Der Link läuft nach der Anzahl Sekunden ab, die Sie als `ttl` übergeben haben. Der Server begrenzt sie auf eine Stunde. Die Datei erscheint außerdem im Workspace in der Web-App.

## Weitere Anleitungen

- [Einen API-Schlüssel erstellen und verwalten](/developers/api-key)
- [Lese-, Upload-, Sicherungs- oder Vollzugriff für API-Schlüssel wählen](/developers/api-key-scopes)
- [Fehler und Wiederholungen in den dosya-SDKs behandeln](/developers/sdk-errors-retries)
- [Erste Schritte mit dem Java-SDK](/developers/sdk-java-get-started)
- [REST-API-Schnellstart für Cloud-Speicher](/developers/rest-api-quickstart)
