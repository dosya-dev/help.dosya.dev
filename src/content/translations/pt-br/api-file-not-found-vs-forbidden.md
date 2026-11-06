---
{
  "articleId": "hc-api-file-not-found-vs-forbidden",
  "locale": "pt-br",
  "revision": 1,
  "title": "Diferencie arquivo indisponível de acesso não autorizado na API",
  "summary": "Interprete respostas 404 e 403 de arquivos sem testar identificadores alheios, revelar recursos ocultos nem confundir falha de permissão com exclusão.",
  "category": "developers",
  "articleSlug": "api-file-not-found-vs-forbidden",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/access/files-page.ts, apps/api/src/pages/api/files/[id]/member-anchor.homes.unit.test.ts e apps/api/src/pages/api/files/[id]/index.folder-lock.unit.test.ts. Status em produção: respostas 403 e 404 ao vivo ainda não foram observadas após esta reescrita.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "arquivo não encontrado ou proibido na API",
    "fluxos de trabalho de leitura da API REST",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "eab50dc87cb42cb262889c26d57944a7226a13e5a4076d380c027114499e1c3b"
}
---
Uma requisição de arquivo pode retornar 404 para não revelar um recurso. O status sozinho não prova se o registro foi excluído. Investigue apenas identificadores que a integração já recebeu legitimamente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14.webp" alt="Quatro painéis: partir de um ID de arquivo confiável, conferir chave e espaço de trabalho, preservar o corpo exato de 403 ou 404 e resolver sem testar identificadores." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: partir de um ID de arquivo confiável, conferir chave e espaço de trabalho, preservar o corpo exato de 403 ou 404 e resolver sem testar identificadores. <a class="workflow-map-full" href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que cada resposta pode significar

Em `GET /api/files/:id`, 404 `File not found` abrange ID desconhecido ou não resolvido, arquivo oculto para quem faz a requisição e chave de site WordPress usada fora da pasta desse site. A mesma resposta evita revelar a existência do recurso.

Um arquivo identificado pode retornar 403 `Access denied` se faltar participação no espaço de trabalho. Outros corpos de 403 apontam causas mais específicas: `You don't have access to the files page`, `This file is outside the folder you're confined to`, resultado estruturado `folder_locked`, divergência no espaço de trabalho fixado ou recusa de escopo ou protocolo da chave de API.

## Etapas

1. Comece com um ID de arquivo já retornado à mesma integração. Anote o espaço de trabalho, a pasta e a identidade da chave esperados.
2. Confirme que a credencial está completa, dentro da validade, permitida na API REST e sem restrição a uma pasta.
3. Compare o espaço de trabalho fixado com o do arquivo conhecido e confira se o membro atual ainda participa dele.
4. Faça a requisição `GET /api/files/:id`, guardando o status exato e o corpo do erro sem dados sensíveis, sem resumir ambos como “ausente”.
5. Para 403, resolva a regra indicada de escopo, protocolo, espaço de trabalho fixado, função, restrição a uma pasta ou bloqueio. Para 404, confira o estado confiável do app e a interface do dosya, em vez de testar IDs vizinhos.
6. Repita a requisição com o ID conhecido só depois de corrigir a condição relevante. Se o 404 de proteção de privacidade continuar, trate o recurso como indisponível para quem faz a chamada.

## Comportamento seguro do cliente

Não percorra valores `file_…` adivinhados para distinguir os casos. Um arquivo oculto se comporta de propósito como ausente. Uma chave de API comum restrita a uma pasta é recusada em toda requisição REST de arquivo antes deste manipulador, mesmo se a pasta contiver o arquivo. Use WebDAV ou S3 para esse tipo de credencial.

A resposta estruturada de bloqueio é HTTP 403 com `error:"folder_locked"`, seu `folder_id` e `lock_mode:"full_lock"`. Ela fornece a quem tem acesso legítimo informações suficientes para prosseguir com o desbloqueio, enquanto um arquivo oculto continua retornando 404.

## Resultado esperado

O cliente preserva a privacidade tratando 404 como indisponível, mostra causas precisas de 403 a um responsável autorizado e nunca usa identificadores alheios para deduzir se existem dados privados.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para diferenciar arquivo indisponível de acesso não autorizado: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para diferenciar arquivo indisponível de acesso não autorizado: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Liste arquivos com a API](/developers/api-list-files)
- [Trate erros da API](/developers/api-errors-pagination)
