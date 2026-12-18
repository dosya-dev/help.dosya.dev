---
{
  "articleId": "hc-sdk-errors-retries",
  "locale": "pt-br",
  "revision": 1,
  "title": "Trate erros e novas tentativas nos SDKs do dosya",
  "summary": "Saiba quais requisições os SDKs para JavaScript e Java repetem por você, quais tipos de erro eles lançam e como retomar um envio que parou no meio.",
  "category": "developers",
  "articleSlug": "sdk-errors-retries",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base no repositório dosya-js (README.md, src/http.ts, src/errors.ts, src/types/common.ts, src/resources/{upload,remote-downloads}.ts) e em apps/sdk-java/{README.md,CHANGELOG.md}, apps/sdk-java/src/main/java/dev/dosya/sdk/DosyaClientOptions.java e exception/*.java. Os dois exemplos tiveram os tipos verificados ou foram compilados com dosyadev 0.2.0 e dosya-java 0.3.0. O tempo das novas tentativas diante de respostas 429 e 5xx reais da produção não foi testado.",
  "related": [
    "hc-sdk-javascript-get-started",
    "hc-sdk-java-get-started",
    "hc-api-rate-limit-handling",
    "hc-api-errors-pagination",
    "hc-api-upload-idempotency"
  ],
  "keywords": [
    "nova tentativa no sdk",
    "DosyaApiError",
    "DosyaApiException",
    "limite de requisições 429 no sdk",
    "retomar envio pelo sdk",
    "tempo limite no sdk",
    "tratamento de erros no sdk do dosya"
  ],
  "sourceRevision": 1,
  "sourceHash": "5a4c1ae90d7d65d22b1bc7b9c1cf4ae6b59cfbec4761a9e368d596a6df41c391"
}
---
Os dois SDKs oficiais, `dosyadev` para JavaScript e `dosya-java`, seguem as mesmas regras para falhas. Eles só repetem uma requisição quando repeti-la não pode mudar o resultado e entregam a você um erro tipado em todos os outros casos. Conhecer essas regras mostra quais falhas o seu próprio código ainda precisa tratar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" alt="Quatro painéis: ajustar as novas tentativas, capturar um erro da API, retomar um envio interrompido e registrar o resultado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Um POST que falhou nunca é repetido automaticamente, então uma nova tentativa não pode criar um segundo link de compartilhamento ou webhook. <a class="workflow-map-full" href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que os SDKs repetem por você

- **GET, HEAD, PUT e DELETE** são tentados de novo depois de um erro do servidor (5xx), de um tempo limite esgotado ou de uma conexão perdida. A espera dobra a cada vez, começando em 500 ms, com uma variação aleatória, e nunca passa de 30 segundos. Por padrão, há três novas tentativas, ou seja, até quatro tentativas no total.
- **POST e PATCH** só são repetidos depois de um 429 que traz `Retry-After`. A API envia essa resposta antes de fazer qualquer trabalho, então repetir é seguro.
- **Um 429 sem `Retry-After`** é um limite de uso, como um limite diário, e é lançado na hora.
- **Uma espera maior que o atraso máximo** não é cumprida. O erro é lançado com o atraso da nova tentativa preenchido, para que o seu agendador de tarefas decida.
- **Algumas chamadas nunca são repetidas**, como mover para a lixeira, eliminar, restaurar e mover, porque uma segunda tentativa poderia ter outro efeito.
- **Envios** perguntam ao servidor como terminou uma tentativa não confirmada antes de tentar de novo, para que um arquivo não seja guardado duas vezes.

## Tipos de erro

| JavaScript | Java | Significado |
|---|---|---|
| `DosyaApiError` | `DosyaApiException` | A API respondeu com um status de erro. |
| `DosyaTimeoutError` | `DosyaTimeoutException` | Uma tentativa esgotou o tempo e não restava nova tentativa. |
| `DosyaNetworkError` | `DosyaNetworkException` | Nenhuma resposta chegou. |
| `DosyaUploadError` | `DosyaUploadException` | Um envio parou. O erro traz o id da sessão. |

A retomada funciona para arquivos maiores que 50 MiB, que são enviados em partes. Ela pula as partes que o servidor já tem e recusa um arquivo cujo tamanho é diferente do original. Um arquivo menor sobe numa única requisição, então depois de uma falha você começa um envio novo. Tentar retomá-lo lança um novo erro de envio.

O tipo de tempo limite é uma subclasse do tipo de rede, então capture-o primeiro. Em Java, todos esses erros são não verificados e estendem `DosyaException`. Um erro da API expõe o status HTTP, a mensagem da API, um código de máquina quando existe (por exemplo `version_conflict`, `folder_locked` ou `quota`) e o atraso da nova tentativa em segundos.

```javascript
try {
  await client.upload.file({ workspaceId, fileName: "report.pdf", body });
} catch (err) {
  if (err instanceof DosyaUploadError) {
    // Only a multipart upload (over 50 MiB) can be resumed.
    await client.upload.resume(err.sessionId, body);
  } else if (err instanceof DosyaApiError) {
    console.error(err.status, err.code, err.errorMessage, err.retryAfter);
  } else if (err instanceof DosyaTimeoutError) {
    console.error("timed out after", err.timeoutMs, "ms");
  } else if (err instanceof DosyaNetworkError) {
    console.error("no response", err.cause);
  } else {
    throw err;
  }
}
```

```java
try {
    client.upload().file(UploadParams.fromPath(workspaceId, path));
} catch (DosyaUploadException e) {
    // Only a multipart upload (over 50 MiB) can be resumed.
    client.upload().resume(e.getSessionId(), UploadSource.ofPath(path));
} catch (DosyaApiException e) {
    System.err.println(e.getStatus() + " " + e.getCode() + " " + e.getRequestId());
} catch (DosyaTimeoutException e) {
    System.err.println("timed out after " + e.getTimeoutMs() + " ms");
} catch (DosyaNetworkException e) {
    System.err.println("no response: " + e.getCause());
}
```

## Etapas

1. Defina maxRetries, baseDelay e maxDelay no cliente só se o tempo padrão das novas tentativas não servir para a sua tarefa.
2. Acrescente um callback onRateLimit para registrar quantas requisições restam antes de o limite ser renovado.
3. Capture primeiro o erro de envio e, para um arquivo maior que 50 MiB, passe o id da sessão para a retomada com o mesmo arquivo.
4. Leia o status e o código de um erro da API para decidir entre corrigir a requisição e esperar.
5. Trate um erro de tempo limite ou de rede numa movimentação, envio para a lixeira ou outra alteração como resultado desconhecido e confira o item antes de repetir.
6. Registre o status e o código do erro e, em Java, o id da requisição, mas nunca a chave de API.

## Resultado esperado

Quedas rápidas e limites de requisições passam sem que o seu código perceba, um envio grande interrompido continua sem mandar de novo as partes já concluídas, e toda falha restante chega ao seu tratamento como um dos quatro tipos de erro, com detalhes suficientes para agir.

## Guias relacionados

- [Comece a usar o SDK para JavaScript](/developers/sdk-javascript-get-started)
- [Comece a usar o SDK para Java](/developers/sdk-java-get-started)
- [Trate limites de requisições da API do dosya](/developers/api-rate-limit-handling)
- [Trate erros e paginação da API REST](/developers/api-errors-pagination)
