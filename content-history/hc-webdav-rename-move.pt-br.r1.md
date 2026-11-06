---
{
  "articleId": "hc-webdav-rename-move",
  "locale": "pt-br",
  "revision": 1,
  "title": "Renomeie e mova arquivos por WebDAV",
  "summary": "Renomeie ou mova um arquivo do dosya por WebDAV com chave de acesso total, confirme as permissões exigidas da função e evite substituir destinos por acidente.",
  "category": "integrations",
  "articleSlug": "webdav-rename-move",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/api/src/lib/webdav/methods/move.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/webdav/listing-cache.ts, apps/api/src/lib/backup-lock.ts e apps/api/src/pages/webdav/[...path].ts. Nenhum recurso em produção renomeado ou movido. Verificação restrita em 2026-10-23: conferidos apps/api/src/lib/webdav/methods/move.ts e seu move.repo.unit.test.ts, apps/api/src/lib/repo/repo-d1/files.ts, apps/api/src/lib/workspace-do/repo/files.ts e o caminho de restauração em apps/api/src/pages/api/files/[id]/index.ts. A substituição por MOVE envia o arquivo deslocado à lixeira e revoga compartilhamentos. A linha pode ser restaurada antes da exclusão permanente após verificações normais de acesso e resolução de conflito com nome em uso. Restaurar não reativa links revogados. Essa distinção substitui a afirmação irrestrita de local irreversível. Data da revisão completa original mantida. Nenhuma gravação em produção.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "renomear e mover por WebDAV",
    "operações de unidade montada WebDAV",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "04d39591c09db3a644a5f082c7cc69d24c3e0456f7a26bed50a77090dfe2169b"
}
---
WebDAV usa uma requisição MOVE para renomear, mudar de pasta ou ambos. O dosya exige chave de API com **Acesso total**. A função do espaço de trabalho deve permitir renomear se o nome muda, enviar se a pasta pai muda e excluir se um destino existente for substituído.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: conferir permissões de acesso total, escolher destino livre, realizar um WebDAV MOVE e conferir as pastas de origem e destino." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: confira permissões de acesso total, escolha destino livre, realize um WebDAV MOVE e confira as pastas de origem e destino. <a class="workflow-map-full" href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Faça a operação em **All** ou na árvore real de uma montagem restrita a uma pasta. Sem restrição a uma pasta, **Documents**, **Videos**, **Images**, **Shared** e **Deleted** são visualizações só de leitura e não podem ser origem nem destino de MOVE.

## Etapas

1. Confirme que a chave tem **Acesso total**, inclui WebDAV e alcança o espaço de trabalho atual. Confira se a função permite renomear para mudar o nome e enviar para mover a outra pasta.
2. Confira a origem na página de arquivos do dosya e escolha um destino com nome final livre. Anote a pasta de origem, a pasta de destino, o nome, o tamanho e a versão atual antes da operação.
3. Confira se há bloqueios de arquivo, pasta ancestral, Vault ou backup WordPress no alvo e nas duas árvores de pastas. Se a origem estiver protegida ou o destino estiver selado, a resposta é 423 e é preciso remover o bloqueio pelo dosya.
4. Renomeie ou arraste o item uma vez no cliente WebDAV. Aguarde o resultado MOVE. O destino deve permanecer na mesma origem WebDAV do dosya e dentro do espaço de trabalho ou pasta restrita montados.
5. Atualize as pastas antiga e nova. Confirme que o caminho de origem não é mais resolvido e só um item com nome e tamanho desejados aparece no destino.
6. Abra a página de arquivos do dosya no destino e confira o item. Se o cliente informar 409 ou 412, atualize e concilie o estado simultâneo antes de mover de novo.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Página WebDAV do dosya com conexão da unidade montada e etapa Browse onde começam as ações de arquivos." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página WebDAV do dosya com conexão da unidade montada e etapa Browse onde começam as ações de arquivos. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

MOVE permite substituir, a menos que o cliente envie `Overwrite: F`. Se existir um arquivo e a substituição prosseguir, o dosya envia esse destino à lixeira, revoga seus links de compartilhamento e retorna 204 após substituir. A função precisa permitir excluir arquivos próprios ou quaisquer arquivos, conforme o proprietário do destino. Um destino novo retorna 201. O arquivo deslocado é recuperável da lixeira até a exclusão permanente, sujeito às permissões normais de restauração. Resolva antes conflitos com nomes em uso no local original. Restaurar não recria os links revogados. Escolha nome livre para não deslocar outro arquivo e revogar seus compartilhamentos.

Recursos de tipos diferentes não podem substituir um ao outro. Destinos inválidos ou ausentes retornam 400/409. Origem oculta aparece como 404. Um conflito causado por alteração simultânea retorna **Conflict: resource was modified concurrently, retry the move**.

## Resultado esperado

Um MOVE coloca o arquivo na pasta desejada, com o nome escolhido. O caminho antigo desaparece e WebDAV e a página de arquivos do dosya mostram o mesmo resultado. Nenhum destino existente foi substituído, a menos que essa ação e seus efeitos na lixeira e links de compartilhamento fossem explicitamente desejados.

## Guias relacionados

- [Conecte-se por WebDAV](/integrations/webdav)
- [Conecte o dosya ao Cyberduck](/integrations/webdav-cyberduck)
