---
{
  "articleId": "hc-trash-identify-item",
  "locale": "pt-br",
  "revision": 1,
  "title": "Identificar o item excluído correto",
  "summary": "Identifique um item excluído pelo tipo, tamanho, data e hora de exclusão, pessoa que enviou, origem e contexto da pasta antes de restaurar ou excluir permanentemente.",
  "category": "files",
  "articleSlug": "trash-identify-item",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts e apps/api/src/lib/files/purge.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "identificar item na lixeira",
    "retenção e limpeza de itens excluídos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "413ea96e5029635e00a06fb790efa1a55156682621dfda28dba46debe1cd69ea"
}
---
Itens excluídos podem ter nomes repetidos. Antes de agir, use os metadados atuais da linha e o contexto da raiz na lixeira. A lista web atual não mostra um campo específico de “caminho original” para cada arquivo excluído.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" alt="Mapa de quatro passos adaptado ao tema: abrir Deleted, filtrar por nome, comparar metadados visíveis e selecionar uma linha verificada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O fluxo de trabalho de identificação usa os campos que a tabela Deleted atual realmente mostra. <a class="workflow-map-full" href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Escolha **Excluídos** em Arquivos. A lista exibe os resultados da lixeira na ordem selecionada. A coluna obrigatória **Excluídos** mostra `deleted_at`, não a data de modificação comum.
2. Pesquise o nome e use a lista. Em **Colunas**, exiba Tamanho, Tipo, Extensão, Quem enviou, Região, Origem, Versão, Compartilhamentos ou Comentários, conforme necessário.
3. Compare primeiro a data e a hora em **Excluídos** e o tamanho. Para pastas, compare a quantidade de arquivos. Os descendentes são representados por essa raiz excluída.
4. Use Quem enviou e Origem só como informações complementares. Origem indica o app pelo qual o item entrou, não a pasta anterior nem uma cadeia de custódia completa.
5. Se a linha for a imagem de uma Live Photo, confira se o vídeo correspondente também está presente. Restaurar ou excluir permanentemente só uma linha pode afetar a vinculação de modo diferente de agir nas duas.
6. Selecione o item só quando os metadados corresponderem ao item esperado. Releia **Itens selecionados: N** antes de **Restaurar** ou **Excluir permanentemente**.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Tabela Deleted com colunas Name, Size, Created, Deleted e Origin em uma pasta, um arquivo ZIP e um PNG." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A data e hora visível em Deleted, o ícone de tipo, o tamanho e a origem ajudam a distinguir itens semelhantes na lixeira. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Os metadados não bastam.** Restaure o arquivo sobre o qual tem dúvida quando for seguro, confira-o na pasta ativa e exclua-o de novo se necessário. Não exclua permanentemente só pelo nome repetido. Essa operação não pode ser desfeita.

## Resultado esperado

Você tem uma linha verificada na lixeira, com tipo, tamanho, data e hora de exclusão e metadados de apoio que correspondem ao item desejado, sem presumir que a tabela Excluídos mostra o caminho original.

## Guias relacionados

- [Revisar a área de itens excluídos](/files/review-deleted-items)
- [Restaurar conteúdo verificado com segurança](/files/restore-deleted)
