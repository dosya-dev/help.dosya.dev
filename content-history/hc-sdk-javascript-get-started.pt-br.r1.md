---
{
  "articleId": "hc-sdk-javascript-get-started",
  "locale": "pt-br",
  "revision": 1,
  "title": "Comece a usar o SDK para JavaScript",
  "summary": "Instale o pacote dosyadev pelo npm, conecte-o com uma chave de API e envie, liste e baixe seu primeiro arquivo com JavaScript ou TypeScript.",
  "category": "developers",
  "articleSlug": "sdk-javascript-get-started",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base no repositório dosya-js (package.json, README.md, src/client.ts, src/http.ts, src/errors.ts, src/types/{common,upload,files,download,shares,workspaces}.ts, src/resources/{upload,files,download,workspaces}.ts) e na versão publicada no npm dosyadev 0.2.0. Os tipos do código de exemplo foram verificados com as tipagens do SDK no TypeScript em modo strict. Ele não foi executado na API de produção, e o uso com Deno, Bun e no navegador não foi testado.",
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
    "enviar arquivo com node.js",
    "npm install dosyadev",
    "cliente js do dosya",
    "upload de arquivo pelo node"
  ],
  "sourceRevision": 1,
  "sourceHash": "b49fc3f4772e40410793880dae56e5b77e5d65b739e30ed1b4e1cfd26e264fe7"
}
---
Nosso SDK para JavaScript é publicado no npm como `dosyadev`. Ele transforma a API REST do dosya em chamadas tipadas, divide envios grandes em partes que podem ser retomadas e repete requisições seguras quando a rede cai. Este guia leva você de um projeto vazio a um arquivo enviado, listado e baixado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" alt="Quatro painéis: criar uma chave de API, instalar o pacote npm, enviar um arquivo e conferi-lo na listagem do espaço de trabalho." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O SDK lê a chave do seu ambiente, então ela nunca precisa ficar no código-fonte. <a class="workflow-map-full" href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-javascript-get-started-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- **Node.js 18 ou posterior.** O pacote não tem dependências em tempo de execução e usa o `fetch` nativo. Ele traz builds em módulo ES e em CommonJS, além dos tipos para TypeScript.
- **Uma chave de API.** Crie uma em **Perfil** e depois **Chaves de API**, como descrito em [Crie e gerencie uma chave de API](/developers/api-key). Para este guia, escolha **Backup** ou **Acesso total**, porque o exemplo envia e também lê. Uma chave **Somente envio** consegue enviar, mas não consegue listar nem baixar. Se você restringir os protocolos, inclua **API REST**.

O cliente recusa uma chave que não começa com `dos_`, então um rótulo colado por engano ou um valor cortado falha na hora, e não na primeira requisição.

## Instale e conecte

```bash
npm install dosyadev
export DOSYA_API_KEY="dos_..."
```

Salve isto como `first-upload.mjs` ao lado de um arquivo chamado `report.pdf`:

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

`workspaces.list()` retorna primeiro o espaço de trabalho mais antigo. Se a sua chave for limitada a um espaço de trabalho, ele é o único que você vê.

## Etapas

1. Crie uma chave de API com a permissão Backup ou Acesso total e copie o valor que começa com dos_.
2. Guarde a chave na variável de ambiente DOSYA_API_KEY que o seu JavaScript lê, em vez de colá-la no código.
3. Rode npm install dosyadev num projeto que use Node.js 18 ou posterior.
4. Salve o exemplo acima como first-upload.mjs e coloque um arquivo report.pdf ao lado dele.
5. Rode node first-upload.mjs e acompanhe a porcentagem do envio subir até 100.
6. Confira se report.pdf aparece primeiro na listagem impressa e se o link de download abre o arquivo.

## O que acontece com arquivos maiores

Arquivos de até 50 MiB sobem numa única requisição. Qualquer arquivo maior é enviado em partes de 10 MiB que o SDK lê uma de cada vez, então um arquivo de vários gigabytes nunca fica inteiro na memória. Enviar um nome que já existe na pasta adiciona uma nova versão desse arquivo, em vez de uma segunda cópia. Para colocar o arquivo em outro lugar que não a raiz do espaço de trabalho, passe `folderId`.

## Resultado esperado

O script imprime o andamento do envio, o id do novo arquivo, uma listagem com `report.pdf` no topo e um link de download. O link expira depois do número de segundos que você passou em `ttl`, que o servidor limita a uma hora. O arquivo também aparece no espaço de trabalho no app web.

## Guias relacionados

- [Crie e gerencie uma chave de API](/developers/api-key)
- [Escolha permissão de leitura, envio, backup ou acesso total para a chave de API](/developers/api-key-scopes)
- [Trate erros e novas tentativas nos SDKs do dosya](/developers/sdk-errors-retries)
- [Comece a usar o SDK para Java](/developers/sdk-java-get-started)
- [Início rápido da API REST de armazenamento na nuvem](/developers/rest-api-quickstart)
