---
{
  "articleId": "hc-api-key-read-only",
  "locale": "pt-br",
  "revision": 1,
  "title": "Crie uma chave de API do dosya só para leitura",
  "summary": "Crie uma chave Somente leitura para listar e baixar, aplique controles de alcance compatíveis e comprove que o escopo recusa a criação de uma pasta.",
  "category": "developers",
  "articleSlug": "api-key-read-only",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.unit.test.ts, apps/api/src/middleware.ts, apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/kv-cache.ts e apps/api/src/lib/kv-defer.ts. Status em produção: as verificações do escopo Somente leitura ainda não foram repetidas ao vivo para este texto.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "chave de API só para leitura",
    "operações com chaves de API",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "328b8e18f42dcf48c5fc238c0f68263bf231a265789ae2b637de36483639e4ec"
}
---
Uma credencial **Somente leitura** permite listar e baixar, mas não iniciar transações de envio ou alterar dados armazenados. Use para relatórios, leitura de backups ou tarefas de inventário.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" alt="Quatro painéis: escolher Somente leitura, restringir a chave REST a um espaço de trabalho, listar arquivos com GET e receber 403 de escopo ao criar pasta com POST." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: escolher Somente leitura, restringir a chave REST a um espaço de trabalho, listar arquivos com GET e receber 403 de escopo ao criar pasta com POST. <a class="workflow-map-full" href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Configure um alcance compatível

O cartão de permissão diz **Permite listar e baixar arquivos, mas não enviar, mover nem excluir.** Para um cliente REST, selecione **API REST** e, se quiser, fixe um espaço de trabalho. Não escolha uma pasta de acesso restrito para REST: credenciais restritas a uma pasta só funcionam por WebDAV ou S3.

A função atual ainda precisa de `access_files`. Recursos ocultos ou bloqueados continuam sujeitos às verificações normais.

## Etapas

1. Abra **Perfil → Chaves de API**, selecione **Criar chave de API** e dê à chave um nome distinto para identificar o cliente de relatórios ou download.
2. Escolha **Somente leitura** em **O que ela pode fazer?** e abra **Restrições e validade**.
3. Permita **API REST**, fixe o espaço de trabalho desejado quando possível e defina controles de origem, uso ou validade adequados à tarefa.
4. Pressione **Gerar chave**, copie o segredo uma vez e guarde-o no mecanismo de credenciais do cliente.
5. Teste a operação permitida com `GET /api/files?workspace_id=wks_…` e confirme a listagem esperada na resposta.
6. Comprove a recusa com `POST /api/folders` para uma pasta de teste descartável. Confirme que recebe um 403 de escopo e confirme que nenhuma pasta foi criada.

## Limite do escopo

REST trata GET, HEAD e OPTIONS como leitura. Rotas POST documentadas de download em lote são leitura porque retornam bytes existentes. Endpoints de envio e `POST /api/folders` exigem gravação. Renomear, mover, compartilhar e excluir geralmente exigem Acesso total.

A recusa da requisição de pasta informa `This credential's scope is 'read' and cannot perform POST /api/folders`. Outro 403 pode vir de interface, espaço de trabalho fixado, função ou bloqueio. Investigue separadamente.

Revogar exclui a linha da chave de forma irreversível e agenda a invalidação dos caches REST/S3. A autenticação em cache pode continuar válida por até cinco minutos. Pare o cliente e comprove que o segredo antigo é recusado antes de considerar o acesso encerrado. Só mantenha uma credencial de leitura em produção depois de comprovar tanto a listagem/download desejada quanto a recusa de alterações.

## Resultado esperado

A credencial retorna metadados ou downloads permitidos. O teste inofensivo de criação é recusado antes de mudar dados e o limite do espaço de trabalho permanece intacto.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para criar chave de API só de leitura: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para criar chave de API só de leitura: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Crie uma chave de API](/developers/api-key)
- [Escolha escopos da chave](/developers/api-key-scopes)
