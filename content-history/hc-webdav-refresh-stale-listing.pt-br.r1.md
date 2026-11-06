---
{
  "articleId": "hc-webdav-refresh-stale-listing",
  "locale": "pt-br",
  "revision": 1,
  "title": "Atualize uma listagem WebDAV desatualizada",
  "summary": "Atualize uma pasta WebDAV do dosya após mudanças por outro cliente, considere o limite de 60 segundos do cache e identifique listagens grandes truncadas.",
  "category": "integrations",
  "articleSlug": "webdav-refresh-stale-listing",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/api/src/lib/webdav/listing-cache.ts, apps/api/src/lib/webdav/methods/propfind.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/webdav/path-resolver.ts, apps/api/src/lib/webdav/views.ts e apps/api/src/pages/webdav/[...path].ts. Nenhum cache de diretório em produção medido.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "atualizar listagem WebDAV desatualizada",
    "detalhes de confiabilidade da conexão WebDAV",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "e0520d7744c32cfc3219f4eaa2b981c6d2aa9d1ba5757f1c4f808f3fe3a73fe4"
}
---
O dosya invalida caches de diretórios WebDAV após alterações suportadas. No servidor, listagens desatualizadas de filhos diretos expiram em até 60 segundos se a invalidação não ocorrer. O cliente no computador pode guardar seu cache por mais tempo. Atualize a pasta exata e compare com a página de arquivos do dosya antes de remontar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: confirmar o item em Arquivos do dosya, abrir a pasta correspondente em All, esperar 60 segundos e conferir truncamento PROPFIND." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: confirme o item em Arquivos do dosya, abra a pasta correspondente em All, espere 60 segundos e confira o truncamento PROPFIND. <a class="workflow-map-full" href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Um resultado em cache pode manter uma entrada antiga até expirar. Um item ausente nem sempre é problema de permissão. Conteúdo oculto fica ausente de propósito para quem não tem acesso. Visualizações inteligentes planas podem mudar independentemente do local real do arquivo em **All**.

## Etapas

1. Em **Arquivos** do dosya, confirme o espaço de trabalho atual, a pasta real, o nome exato e se o item foi criado, renomeado, movido, substituído, enviado à lixeira ou restaurado. Use essa visualização no navegador como referência da verificação.
2. No cliente WebDAV, abra a pasta correspondente em **All** ou na raiz restrita. Não compare uma pasta da árvore real com **Documents**, **Images**, **Shared** ou outra visualização plana.
3. Use o comando de atualizar/recarregar do cliente nessa pasta. Saia e abra de novo. Uma gravação WebDAV bem-sucedida normalmente invalida de imediato as listagens da origem e do destino.
4. Se a lista antiga persistir, espere pelo menos 60 segundos e atualize de novo. O cache do servidor usa esse prazo fixo em diretórios com até 1.000 filhos diretos. Pastas maiores são consultadas sem cache.
5. Desconecte e remonte só após a segunda atualização, sem gravações ativas. Reabra o mesmo caminho e compare nome e tamanho com o navegador.
6. Se ainda faltarem entradas, teste acesso direto a um caminho conhecido e registre a resposta PROPFIND. Uma listagem Depth:1 limita-se a 25.000 itens visíveis e informa `X-Dosya-Truncated: returned/total`. Atualizar não revela entradas além desse limite.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Página WebDAV do dosya com URL de conexão com rótulo e etapa Browse atualizada neste guia." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página WebDAV do dosya com URL de conexão com rótulo e etapa Browse atualizada neste guia. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Resource not found** pode indicar caminho ausente ou oculto. Uma chave restrita a uma pasta só mostra sua subárvore. Se essa pasta for enviada à lixeira, o acesso à montagem será recusado. Usar uma chave mais ampla para fazer um item aparecer só é adequado se a função e a tarefa do usuário exigirem esse alcance.

Atualizar o cliente e remontar são leituras quando nenhum arquivo está aberto. Não desfazem renomeações, não restauram itens excluídos nem recriam envios ausentes.

## Resultado esperado

A pasta montada corresponde ao local verificado na página de arquivos do dosya após atualizar, esperar o limite de 60 segundos ou remontar normalmente. Se não, as evidências indicam caminho oculto/restrito, espaço de trabalho errado, recurso ausente ou truncamento em 25.000 itens, em vez de atribuir o problema ao cache indefinidamente.

## Guias relacionados

- [Conecte-se por WebDAV](/integrations/webdav)
- [Resolva erros de bloqueio e permissão do WebDAV](/integrations/webdav-lock-permission-errors)
