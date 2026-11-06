---
{
  "articleId": "hc-download-archive-preparation",
  "locale": "pt-br",
  "revision": 1,
  "title": "Iniciar o download de um ZIP em fluxo",
  "summary": "Inicie o download de um ZIP em fluxo pela página Arquivos, aguarde o navegador aceitá-lo e confira se começou, sem duplicar requisições de arquivo compactado.",
  "category": "uploading",
  "articleSlug": "download-archive-preparation",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-15. O comportamento em produção não foi testado nesta revisão. Conferido em: apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/api/src/pages/api/files/download-archive.ts e apps/api/src/lib/archive-stream.ts. Verificação pontual do código em 2026-10-23: conferidos apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts e apps/api/src/lib/workspace-do/repo/gates.ts. O ZIP respeita concessões pessoais de acesso a pastas superiores, mas sempre exclui arquivos com modo próprio view_only/full_lock. Desbloquear a prévia do arquivo não muda esse modo salvo. A data da revisão integral original foi mantida. Não foi feito download em produção.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "preparação do download de arquivo compactado",
    "preparação e conferência de download",
    "ajuda do dosya",
    "envio de arquivo"
  ],
  "sourceRevision": 6,
  "sourceHash": "ce43a3e599b5bf191776bd4e74bc34abf07bb6f70e6b9115def432f6eb1983de"
}
---
O dosya não cria uma tarefa de preparação do arquivo compactado com uma tela separada de conclusão. **Baixar ZIP** leva o navegador a uma resposta de arquivo compactado em fluxo. Arquivos informa **Download iniciado** imediatamente com **O navegador está preparando seu ZIP.** Mantenha a nova aba do arquivo compactado ou o download do navegador ativo enquanto o fluxo começa.

Uma requisição pode incluir no máximo 10.000 arquivos e 5 GiB de dados de origem. O arquivo compactado se chama `dosya-download.zip`. Você precisa acessar Arquivos e ter a permissão `download_files`. Uma função sem permissão recebe **You don't have download permission**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" alt="Mapa de início do arquivo compactado em quatro passos: disponibilidade de Download ZIP, resposta direta em fluxo, dosya-download.zip no navegador e conferência final do ZIP." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira <strong>Download ZIP</strong>, inicie um fluxo direto, confirme <code>dosya-download.zip</code> no navegador e confira os nomes no primeiro nível. <a class="workflow-map-full" href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Abra **Arquivos** no espaço de trabalho que contém os itens de origem e confira se sua função mostra as ações de download.
2. Selecione os arquivos ou pastas desejados. A barra de seleção informa a quantidade selecionada e mostra **Baixar ZIP**.
3. Escolha **Baixar ZIP** uma vez. Para um arquivo compactado, o dosya abre o endpoint de transmissão em uma nova aba e mostra **Download iniciado**.
4. Mantenha a nova aba ou a transferência do navegador aberta enquanto o servidor percorre as pastas e inicia o fluxo ZIP. Não há cartão de progresso do dosya para aguardar.
5. Abra a lista de downloads do navegador e procure `dosya-download.zip`. Uma página de erro JSON visível indica que o arquivo compactado foi recusado antes do download.
6. Após a transferência terminar, abra o ZIP e compare os nomes do primeiro nível com a seleção antes de excluir ou mover qualquer original.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Lista Files da dosya com duas linhas selecionadas e Download ZIP visível na barra de seleção." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>A barra de seleção de Files mostra a ação exata <strong>Download ZIP</strong> usada para combinar os itens em um arquivo compactado. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

O navegador inicia um download chamado `dosya-download.zip`. O dosya registra a transferência do arquivo compactado antes de transmitir o fluxo. Os arquivos e as pastas originais não mudam.

Se a nova aba mostrar **Too many files to archive at once (max 10000)** ou **Archive too large (max 5 GiB)**, reduza a pasta ou seleção e inicie arquivos compactados separados. **This folder is empty - there's nothing to download** indica que a pasta escolhida não tem arquivos para baixar. O aviso neutro **No items found** também pode indicar que todos os candidatos estão ocultos ou bloqueados. Volte a Arquivos e confira a visibilidade, os bloqueios próprios dos arquivos e as pastas superiores. Desbloquear uma pasta superior elegível protegida por senha pode ajudar. Para incluir um arquivo no ZIP, um gestor com permissão precisa remover deliberadamente o modo próprio **Senha** ou **Só leitura** desse arquivo. Desbloquear só a prévia do arquivo não o inclui no arquivo compactado.

## Guias relacionados

- [Escolher arquivos e pastas para baixar em um arquivo compactado](/uploading/download-files)
- [Conferir um arquivo ZIP baixado do dosya](/uploading/verify-downloaded-archive)
