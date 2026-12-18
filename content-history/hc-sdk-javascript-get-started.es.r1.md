---
{
  "articleId": "hc-sdk-javascript-get-started",
  "locale": "es",
  "revision": 1,
  "title": "Empieza con el SDK de JavaScript",
  "summary": "Instala el paquete dosyadev desde npm, conéctalo con una clave de API y sube, lista y descarga tu primer archivo desde JavaScript o TypeScript.",
  "category": "developers",
  "articleSlug": "sdk-javascript-get-started",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a the dosya-js repository (package.json, README.md, src/client.ts, src/http.ts, src/errors.ts, src/types/{common,upload,files,download,shares,workspaces}.ts, src/resources/{upload,files,download,workspaces}.ts) y the published npm version dosyadev 0.2.0. El código de ejemplo se comprobó con TypeScript en modo estricto frente a los tipos del SDK. No se ejecutó contra la API de producción, y no se probó su uso en Deno, Bun ni navegadores.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-rest-api-connect",
    "hc-sdk-errors-retries",
    "hc-sdk-java-get-started"
  ],
  "keywords": [
    "sdk de javascript",
    "sdk de typescript",
    "dosyadev npm",
    "subir archivos con node.js",
    "npm install dosyadev",
    "cliente js de dosya",
    "subir un archivo desde node"
  ],
  "sourceRevision": 1,
  "sourceHash": "b49fc3f4772e40410793880dae56e5b77e5d65b739e30ed1b4e1cfd26e264fe7"
}
---
Nuestro SDK de JavaScript está publicado en npm como `dosyadev`. Envuelve la API REST de dosya en llamadas con tipos, divide por ti las subidas grandes en partes reanudables y reintenta las solicitudes seguras cuando se cae la red. Esta guía te lleva de un proyecto vacío a un archivo subido, listado y descargado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" alt="Cuatro paneles: crear una clave de API, instalar el paquete de npm, subir un archivo y comprobarlo en el listado del espacio de trabajo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El SDK lee la clave de tu entorno, así que nunca tiene que estar en tu código fuente. <a class="workflow-map-full" href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- **Node.js 18 o posterior.** El paquete no tiene dependencias en tiempo de ejecución y usa el `fetch` integrado. Incluye compilaciones como módulo ES y CommonJS, además de los tipos de TypeScript.
- **Una clave de API.** Crea una en **Perfil** y después **Claves API**, como se explica en [Crea y gestiona una clave de API](/developers/api-key). Para esta guía, elige **Copia de seguridad** o **Acceso completo**, porque el ejemplo sube y también lee. Una clave **Solo subidas** puede subir, pero no listar ni descargar. Si restringes los protocolos, incluye **API REST**.

El cliente rechaza una clave que no empiece por `dos_`, así que una etiqueta pegada por error o un valor cortado fallan de inmediato y no en la primera solicitud.

## Instalar y conectar

```bash
npm install dosyadev
export DOSYA_API_KEY="dos_..."
```

Guarda esto como `first-upload.mjs` junto a un archivo llamado `report.pdf`:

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

`workspaces.list()` devuelve primero el espacio de trabajo más antiguo. Si tu clave está limitada a un espacio de trabajo, es el único que ves.

## Pasos

1. Crea una clave de API con el permiso Copia de seguridad o Acceso completo y copia el valor que empieza por dos_.
2. Guarda la clave en la variable de entorno DOSYA_API_KEY que lee tu JavaScript, en lugar de pegarla en el código.
3. Ejecuta npm install dosyadev en un proyecto que use Node.js 18 o posterior.
4. Guarda el ejemplo anterior como first-upload.mjs y pon un archivo report.pdf a su lado.
5. Ejecuta node first-upload.mjs y observa cómo el porcentaje de subida llega a 100.
6. Comprueba que report.pdf aparece el primero en el listado impreso y que el enlace de descarga abre el archivo.

## Qué pasa con archivos más grandes

Los archivos de hasta 50 MiB se suben en una sola solicitud. Los más grandes se envían en partes de 10 MiB que el SDK lee de una en una, así que un archivo de varios gigabytes nunca se carga entero en memoria. Subir un nombre que ya existe en la carpeta añade una versión nueva de ese archivo en lugar de una segunda copia. Para colocar el archivo en otro sitio que no sea la raíz del espacio de trabajo, pasa `folderId`.

## Resultado esperado

El script muestra el progreso de la subida, el id del archivo nuevo, un listado con `report.pdf` arriba y un enlace de descarga. El enlace caduca tras los segundos que pasaste en `ttl`, que el servidor limita a una hora. El archivo también aparece en el espacio de trabajo en la aplicación web.

## Guías relacionadas

- [Crea y gestiona una clave de API](/developers/api-key)
- [Elige el permiso de lectura, subidas, copia de seguridad o acceso completo para una clave de API](/developers/api-key-scopes)
- [Gestiona errores y reintentos en los SDK de dosya](/developers/sdk-errors-retries)
- [Empieza con el SDK de Java](/developers/sdk-java-get-started)
- [Primeros pasos con la API REST de almacenamiento en la nube](/developers/rest-api-quickstart)
