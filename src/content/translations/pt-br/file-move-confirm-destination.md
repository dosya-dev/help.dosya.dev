---
{
  "articleId": "hc-file-move-confirm-destination",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confirmar o destino antes de mover um arquivo",
  "summary": "Confira o destino pelo espaço de trabalho, árvore de pastas, resultado da busca e listagem final antes de mudar o local do arquivo. Não há como desfazer automaticamente.",
  "category": "files",
  "articleSlug": "file-move-confirm-destination",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/pages/files.tsx e apps/api/src/pages/api/files/[id]/move.ts em 2026-10-14. As pastas em produção ficaram inalteradas.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "confirmar destino ao mover arquivo",
    "cuidados ao mover e copiar arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "7465816dfcd36aeb50f4c839f894de1adaa7314185836f19c73ab0634c094032"
}
---
O seletor de destino mostra pastas do espaço de trabalho ativo. Confira toda a hierarquia antes de confirmar. Pastas de mesmo nome podem existir em pastas pai diferentes, e o app web não oferece a opção de desfazer automaticamente.

<figure class="help-screenshot"><a href="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: abrir Move to folder, expandir o caminho, selecionar a pasta final, mover uma amostra e conferir o destino." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O mapa destaca a conferência do espaço de trabalho e do caminho das pastas pai antes de confirmar a movimentação. <a href="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Controles do seletor.** O título da janela é **Mover para a pasta**. Ela oferece **Buscar pastas…**, **Raiz**, árvore expandida sob demanda, **Criar pasta em “…”** ou **Criar pasta na raiz**, **Cancelar** e **Mover**. A busca começa após uma pausa de 250 ms na digitação.

## Etapas

1. Confirme o espaço de trabalho ativo e o nome, a pasta e o ID do arquivo de origem antes de abrir seu menu de contexto.
2. Escolha **Mover para...**. Expanda a árvore a partir de uma pasta ancestral conhecida, em vez de selecionar o primeiro resultado de busca com o mesmo nome da pasta final.
3. Selecione o destino exato e releia sua cadeia de pastas pai. Se criar uma pasta nessa janela, confira se o rótulo diz **Criar pasta em “…”** ou **Criar pasta na raiz** antes de dar o nome.
4. Escolha **Mover** uma vez. O sucesso informa **Movidos — O arquivo foi movido.**
5. Abra a pasta de destino e confira se o arquivo aparece com o mesmo ID e os metadados esperados. Confira a pasta antiga para garantir que ela não liste mais o item.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Janela Move to folder mostrando Root e uma hierarquia com Projects, Brand assets e Client contracts." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>A imagem mostra a árvore de pastas e o contexto da pasta pai selecionada, usados para distinguir destinos com nomes parecidos. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Validação no servidor.** O destino deve ser uma pasta não excluída e visível no mesmo espaço de trabalho. Um destino bloqueado retorna `Target folder is locked`. Um destino ausente ou oculto retorna `Target folder not found`. Selecionar a pasta atual retorna `File is already in this folder`. O acesso restrito a uma pasta exige que a origem e o destino estejam na subárvore permitida ao membro.

**Conflito de nome.** O dosya nunca substitui outro arquivo. Se o destino já tiver um arquivo com o mesmo nome, a API retorna `A file with this name already exists in the target folder`. Renomeie um item ou escolha outra pasta e reabra o seletor. O aviso genérico de falha na web é **Erro ao mover. — Não foi possível mover o arquivo.**

**Reversão.** Só é possível mover de volta se a pasta antiga ainda existir, continuar acessível e não contiver um arquivo com nome em conflito. Anote o local de origem se precisar reverter depois.

## Resultado esperado

O mesmo registro de arquivo aparece no destino confirmado e deixa de aparecer na pasta anterior. Seus bytes, versões e alocação de armazenamento continuam inalterados.

## Guias relacionados

- [Rever todas as regras para mover e renomear arquivos](/files/move-and-rename)
- [Escolher Copiar se a origem precisar permanecer](/files/copy-file)
