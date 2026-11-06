---
{
  "articleId": "hc-zapier-map-file-identifier",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mapeie um identificador de arquivo do dosya no Zapier",
  "summary": "Mapeie o File ID estável do dosya no Zapier. Diferencie raiz de pasta desconhecida e mantenha as ações no arquivo desejado entre versões.",
  "category": "integrations",
  "articleSlug": "zapier-map-file-identifier",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/zapier/src/lib/file-row.js, apps/zapier/src/triggers/new-file.js, apps/zapier/src/searches/find-file.js, apps/zapier/src/lib/files.js. O comportamento de “Mapeie um identificador de arquivo dosya no Zapier” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "zapier mapear identificador de arquivo",
    "confiabilidade dos fluxos de trabalho no Zapier",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a307458d91413f172844e7b51a473d35354969fbec6bb9e4d9fd51b786a40a6"
}
---
Nomes de arquivos do dosya podem se repetir e mudar. O Zapier fornece o identificador estável em `id` e `file_id`. Ambos identificam o mesmo registro de arquivo. `name` é um dado de exibição.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" alt="Quatro painéis: testar arquivo único, mapear File ID ou file_id, tratar ID de pasta folder_id nulo como raiz e comparar o ID da etapa seguinte com a origem." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: testar arquivo único, mapear File ID ou file_id, tratar ID de pasta folder_id nulo como raiz e comparar o ID da etapa seguinte com a origem. <a class="workflow-map-full" href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. No gatilho do dosya de origem ou na etapa **Find a File**, teste um arquivo com nome único e sem dados confidenciais. Confira os campos retornados.
2. Mapeie **File ID** (`file_id`) nas ações seguintes do dosya que pedem um arquivo. O `id` do nível superior é idêntico e permite ao Zapier eliminar entregas duplicadas do gatilho.
3. Não mapeie **File name** como identidade. Duas pastas podem ter o mesmo nome de arquivo. Renomear depois não muda o ID estável.
4. Use `folder_id` só para roteamento. Um ID de pasta `null` indica expressamente a raiz do espaço de trabalho, sem significar que a integração não conferiu a pasta.
5. Se a versão importar, use `version` do webhook **New File** ou da amostra do gatilho. **Find a File** não promete informar a versão, de propósito, pois seus dois caminhos de busca não retornam um campo de versão consistente.
6. Rode um teste da etapa seguinte e compare o ID retornado com o da origem. Se usar uma amostra salva, atualize-a antes de publicar para garantir que o registro de teste ainda exista e pertença ao espaço de trabalho escolhido.

O campo `file` do gatilho é uma referência carregada sob demanda. O Zapier só baixa os dados quando uma etapa seguinte realmente usa o campo. Mapear só o nome ou o ID não transfere o arquivo nem consome saída de dados de download.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Referência de “Mapeie um identificador de arquivo dosya no Zapier”: visão geral da integração dosya com Zapier." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Mapeie um identificador de arquivo dosya no Zapier”: visão geral da integração dosya com Zapier. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A ação recebe o ID estável exato do arquivo e usa o registro desejado mesmo com nomes repetidos ou novas versões. O roteamento por pasta trata `null` como raiz. Os fluxos não inventam uma versão quando ela não consta da resposta da busca.

## Guias relacionados

- [Conecte o dosya ao Zapier](/integrations/zapier)
- [Resolva problemas no Zapier](/troubleshooting/zapier)
