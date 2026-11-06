---
{
  "articleId": "hc-download-verify-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir um arquivo baixado pelo nome e tamanho",
  "summary": "Compare o nome e o tamanho do arquivo baixado com os exibidos em Detalhes no dosya. Abra a cópia local para confirmar que recebeu o item desejado.",
  "category": "uploading",
  "articleSlug": "download-verify-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-15. O comportamento em produção não foi testado nesta revisão. Conferido em: apps/web/src/components/file-detail-panel.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx e apps/api/src/pages/api/files/[id]/download.ts. Verificação pontual do código em 2026-10-23: conferido que handleDownload em apps/web/src/pages/files.tsx e os links Baixar em apps/web/src/components/file-detail-panel.tsx e apps/web/src/components/file-viewer.tsx omitem o token pessoal do arquivo. apps/api/src/pages/api/files/[id]/download.ts exige ut para o modo full_lock do próprio arquivo, mas resolve concessões de acesso a pastas superiores pela identidade de quem acessa. Mantida a data da revisão integral original. Não foi feito download em produção.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "conferir arquivo baixado",
    "preparação e conferência de download",
    "ajuda do dosya",
    "envio de arquivo"
  ],
  "sourceRevision": 6,
  "sourceHash": "83ee361d079f4f975977131c77095492a280f07857c6633338713916225f5f8b"
}
---
**Baixar** em um arquivo abre `/api/files/:id/download`, que verifica participação, acesso a Arquivos, permissão `download_files`, restrição à pasta, ocultação e bloqueios. Uma requisição aceita redireciona para uma URL assinada do objeto, válida por 300 segundos. Baixar não altera o item do dosya.

O painel **Detalhes** do dosya mostra o nome salvo e o tamanho em formato legível. Use esses valores para identificar o resultado no navegador. O dosya não exibe nem anexa uma soma de verificação para essa comparação manual.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de quatro passos: abrir File details, anotar nome e tamanho na dosya, baixar o arquivo e comparar a cópia local antes de abri-la." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Anote o nome de origem e o tamanho exibido em <strong>File details</strong> e compare os campos com o download local concluído no navegador. <a class="workflow-map-full" href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Em **Arquivos**, selecione o item desejado e abra **Detalhes**. Anote o nome completo, a extensão e o **Tamanho** exibido.
2. Confirme que vê o arquivo atual, não uma versão histórica. O download pela linha de versão pode ter outro tamanho em bytes.
3. Escolha **Baixar** e aguarde o navegador marcar a transferência como concluída. Reinicie em Arquivos se o redirecionamento assinado de 300 segundos tiver expirado.
4. Na lista de downloads ou nas propriedades do arquivo no sistema operacional, compare o nome salvo com o do arquivo no dosya. O navegador pode adicionar um sufixo local se o nome já existir.
5. Compare a quantidade local de bytes ou o tamanho formatado com o valor exibido em **Detalhes**. Considere só o arredondamento da exibição em unidades legíveis.
6. Abra a cópia local em um app confiável e confira conteúdo representativo antes de usar, compartilhar ou excluir outra cópia.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Lista Files da dosya com itens nomeados e a coluna Size antes de conferir um download localmente." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>A lista Files fornece o nome de origem e o tamanho exibido para comparar com o download local. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

O arquivo local representa o item selecionado no dosya. O nome original é reconhecível, o tamanho coincide com o exibido em Detalhes após o arredondamento e um app confiável consegue lê-lo. A origem permanece no espaço de trabalho.

Um nome com sufixo acrescentado localmente, como `report (1).pdf`, normalmente indica que o navegador evitou substituir um arquivo local existente. Confira tamanho e conteúdo, sem presumir que o dosya renomeou. **This file is view-only and cannot be downloaded** exige outro item ou uma mudança de bloqueio por um membro autorizado. Para **This file is locked. Enter the lock password to access it**, a API direta exige que a requisição de download inclua o token pessoal de desbloqueio já emitido para o arquivo. O menu atual de Arquivos, o botão Baixar de Detalhes e Baixar no cabeçalho do visualizador não enviam o token. Por isso, desbloquear a prévia e clicar de novo não basta. Use um cliente que envie o token válido ou peça a um gestor com permissão para remover o bloqueio do arquivo só se a intenção for permitir o download normal. Pastas superiores protegidas por senha usam uma concessão de acesso pessoal separada, resolvida pela sua conta.

## Guias relacionados

- [Baixar o arquivo de origem que deseja conferir](/uploading/download-files)
- [Conferir um arquivo compactado ZIP baixado do dosya](/uploading/verify-downloaded-archive)
