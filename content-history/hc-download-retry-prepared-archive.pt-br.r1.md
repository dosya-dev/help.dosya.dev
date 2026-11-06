---
{
  "articleId": "hc-download-retry-prepared-archive",
  "locale": "pt-br",
  "revision": 1,
  "title": "Tentar de novo um download de arquivo compactado que falhou",
  "summary": "Refaça a seleção original em Arquivos e inicie outro arquivo compactado ZIP em fluxo após a falha. O dosya não mantém uma tarefa preparada com validade para reabrir.",
  "category": "uploading",
  "articleSlug": "download-retry-prepared-archive",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-15. O comportamento em produção não foi testado nesta revisão. Conferido em: apps/web/src/lib/archive-download.ts, apps/web/src/pages/files.tsx, apps/web/src/pages/files.download.test.tsx e apps/api/src/pages/api/files/download-archive.ts.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "tentar de novo download de arquivo compactado preparado",
    "preparação e conferência de download",
    "ajuda do dosya",
    "envio de arquivo"
  ],
  "sourceRevision": 5,
  "sourceHash": "81b69200ece67f48f7fa7378ef7706ddb483fb6fc28828304fb1674e0b63977c"
}
---
Um ZIP do dosya é transmitido diretamente ao navegador. Não há tarefa de preparação salva, página de conclusão reutilizável nem contador de validade do arquivo compactado. Se a aba mostrar um erro ou a transferência falhar, volte à tela de Arquivos ativos e inicie outro download com uma seleção atual.

Seleções com mais de 300 IDs são divididas em partes de até 300 IDs. Uma ação inicia no máximo 20 downloads ZIP. IDs de pastas e arquivos são agrupados separadamente. Por isso, o número exato de partes pode ser maior que o total dividido por 300.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" alt="Mapa de quatro passos para repetir o download de arquivo compactado: falha anotada, seleção atual menor, início automático das partes em até 11,6 segundos e revisão só das contagens de falha." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Inicie outro fluxo com uma seleção menor, aguarde a sequência automática terminar e compare o conteúdo dos ZIPs. O registro da falha mostra quantidades, sem identificar as partes. <a class="workflow-map-full" href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Feche a aba de erro ou cancele a transferência que falhou no navegador. Antes de tentar de novo, anote a resposta exata.
2. Volte a **Arquivos** e reabra a pasta original para selecionar itens que ainda existem e que sua função pode ver agora.
3. Selecione as linhas de origem de novo. Se a resposta anterior indicou o limite de 10.000 entradas ou 5 GiB, divida o conteúdo em pastas ou lotes menores.
4. Escolha **Baixar ZIP** uma vez. Se o dosya recusar mais de 20 downloads no navegador, selecione menos IDs e repita após o lote menor terminar.
5. Para uma seleção dividida, deixe o navegador executar a sequência automática. As partes começam com 400 milissegundos de intervalo, e a espera pelo último quadro oculto termina quatro segundos após ele iniciar. Isso leva `(N - 1) × 400 ms + 4 s`, cerca de 11,6 segundos para 20 partes, o máximo permitido.
6. Confira a lista de downloads, abra todos os ZIPs concluídos e compare o conteúdo com a seleção. Se uma parte falhou, o dosya só informa quantidades. Tente de novo com um subconjunto menor e conhecido para identificar o que falta.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Barra de seleção de Files da dosya com dois itens selecionados e Download ZIP para iniciar outro fluxo de arquivo compactado." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Refaça a seleção em Files e use <strong>Download ZIP</strong>. Uma transferência anterior no navegador não é uma tarefa de arquivo compactado salva na dosya. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Cada parte aceita aparece como um novo download no navegador. Para uma parte, o aviso informa **O navegador está preparando seu ZIP.** Para várias, informa **Itens demais para um único arquivo. Serão preparados N arquivos ZIP.**

**That selection would need N separate downloads, and 20 is the most one action will start** é uma recusa do cliente. Selecione menos linhas. **X of N downloads started** indica que uma ou mais partes de arquivo compactado retornaram erro em vez de virar download. O registro não identifica a parte que falhou nem os IDs de origem. Compare o conteúdo dos ZIPs concluídos com a seleção original ou tente lotes menores e conhecidos. Reiniciar pode gerar outro ZIP completo. Só remova duplicatas locais depois de abrir e comparar os arquivos.

## Guias relacionados

- [Iniciar outro download em Arquivos](/uploading/download-files)
- [Conferir um arquivo compactado ZIP baixado do dosya](/uploading/verify-downloaded-archive)
