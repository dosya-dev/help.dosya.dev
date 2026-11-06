---
{
  "articleId": "hc-api-stream-download",
  "locale": "pt-br",
  "revision": 1,
  "title": "Grave um download da API no disco por fluxo",
  "summary": "Siga o redirecionamento protegido de download do dosya sem repassar a chave de API, grave os bytes do armazenamento no disco por fluxo e valide o arquivo pelos metadados.",
  "category": "developers",
  "articleSlug": "api-stream-download",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/pages/api/files/[id]/download-url.ts, apps/api/src/pages/api/files/[id]/raw.ts e apps/api/src/lib/download-ttl.ts. Nenhum download de produção foi feito.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "download da API por fluxo",
    "fluxos de trabalho de leitura da API REST",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "95d99f815c9dac9ded90c7251be6e135ec444f65be10a3e511bcd0ce67e8d2af"
}
---
A rota padrão de download autoriza a requisição e retorna HTTP 302 para uma URL pré-assinada de armazenamento válida por cinco minutos. A rota de bytes brutos permanece no dosya e aceita intervalos de bytes. São contratos distintos: uma resposta 302 não é um fluxo de arquivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" alt="Quatro painéis do fluxo de trabalho: registrar metadados do arquivo, capturar a URL do 302 protegido, baixar por fluxo sem credencial do dosya e conferir bytes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra registrar metadados, capturar a URL do 302 protegido, baixar o arquivo por fluxo sem credencial do dosya e conferir bytes. <a class="workflow-map-full" href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Uma chave de API com escopo de leitura basta, mas a função no espaço de trabalho precisa permitir a página de arquivos e incluir `download_files`.
- Saiba o ID do arquivo. Adicione `version=N` para versão anterior ou `ut=token` só se seu fluxo recebeu um token de desbloqueio.
- Grave em um caminho local temporário para que uma resposta interrompida nunca substitua um arquivo válido.

## Etapas

1. Busque os metadados antes e registre o nome e o tamanho esperados. Recuse a tarefa se a versão ou o contexto de desbloqueio não for o pretendido por quem faz a chamada.
2. Faça a requisição `GET /api/files/file_id/download` sem seguir redirecionamentos automaticamente. Confirme 302 e leia `Location`. A URL assinada normalmente vence após 300 segundos.
3. Abra `Location` em uma requisição separada, sem `Authorization` nem chave de API do dosya. Grave os blocos da resposta no arquivo temporário sem carregar todo o objeto na memória.
4. Outra opção é chamar `GET /api/files/file_id/download-url`. Seu JSON contém `url`, `size`, `name` e `region`. O prazo solicitado tem padrão de 300 segundos e limite de 3600.
5. Para retomar bytes, use `GET /api/files/file_id/raw` com `Range: bytes=start-`. Espere receber 206 e `Accept-Ranges`. Um intervalo fora do objeto retorna 416.
6. Após encerrar o fluxo, compare os bytes gravados com os metadados ou `size` de download-url. Só renomeie o arquivo temporário para o destino final após validar.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Visão geral para desenvolvedores do dosya com acessos à API e aos SDKs para gravar download no disco por fluxo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral para desenvolvedores fornece os acessos à API e aos SDKs citados em “Grave um download da API no disco por fluxo”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cliente salva o objeto completo sem expor a credencial da API ao host de armazenamento. O download completo tem a quantidade esperada de bytes, e uma requisição retomada de bytes brutos retorna o intervalo restante correto.

## Solução de problemas

**A primeira resposta é 302.** Esse é o contrato de sucesso da rota padrão. Siga `Location` em uma requisição sem credencial.

**A URL assinada venceu.** Peça uma URL nova após obter autorização de novo. Não edite seus parâmetros de consulta.

**A requisição de bytes brutos retorna 416.** Compare o tamanho do arquivo local parcial com o tamanho remoto atual. Recomece se o arquivo parcial for maior ou de outra versão.

## Guias relacionados

- [Liste arquivos com a API](/developers/api-list-files)
- [Trate erros da API](/developers/api-errors-pagination)
