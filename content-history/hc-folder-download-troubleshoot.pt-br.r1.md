---
{
  "articleId": "hc-folder-download-troubleshoot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver problemas ao baixar uma pasta como arquivo compactado",
  "summary": "Use a aba do arquivo compactado e a recusa exata para distinguir pasta vazia, bloqueio, excesso de tamanho, permissão, seleção grande e outras falhas de transferência do navegador.",
  "category": "uploading",
  "articleSlug": "folder-download-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-15. O comportamento em produção não foi testado nesta revisão. Conferido em: apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/api/src/pages/api/files/download-archive.ts e apps/api/src/lib/archive-entries.ts. Verificação pontual do código em 2026-10-23: conferidos apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts e apps/api/src/lib/workspace-do/repo/gates.ts. O ZIP respeita concessões pessoais de acesso a pastas superiores, mas sempre exclui arquivos com modo próprio view_only/full_lock. Desbloquear a prévia de um arquivo não altera esse modo salvo. Mantida a data da revisão integral original. Não foi feito download em produção.",
  "related": [
    "hc-download-files",
    "hc-slow-transfer"
  ],
  "keywords": [
    "resolver problemas no download de pasta",
    "baixar arquivos compactados pelo navegador",
    "ajuda do dosya",
    "transferência de arquivo"
  ],
  "sourceRevision": 7,
  "sourceHash": "d05af71353724acdd648725f263f7e2af94c348bb3b8cfc93e1c3f59b31ce9e1"
}
---
Para baixar uma pasta, use **Baixar** na linha dela ou **Baixar ZIP** em uma seleção. Isso transmite `dosya-download.zip` ao navegador como fluxo direto. O servidor não cria uma tarefa de preparação de arquivo compactado em segundo plano. A nova aba, a lista de downloads e a recusa exata da API são as evidências para o diagnóstico.

O download de uma pasta continua sendo uma requisição de arquivo compactado, independentemente dos descendentes. O servidor aplica os limites de 10.000 entradas e 5 GiB aos arquivos que pode incluir. Arquivos ocultos e conteúdo bloqueado no próprio arquivo ou nas pastas superiores são omitidos. Se tudo estiver bloqueado, a resposta neutra pode ser **No items found**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" alt="Diagnóstico de arquivo compactado de pasta em quatro passos: permissão para baixar, conteúdo vazio ou oculto, limite de 10.000 arquivos e de 5 GiB de dados de origem." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Relacione a recusa exata à permissão, visibilidade, limite de 10.000 arquivos ou total de origem de 5 GiB antes de escolher uma pasta menor. <a class="workflow-map-full" href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Reabra **Arquivos**, encontre a pasta e confira se sua função mostra a ação **Baixar**. A ausência aponta para um problema de permissão para baixar, não de tamanho do arquivo compactado.
2. Inicie o download da pasta uma vez e mantenha a nova aba visível. Anote a resposta inteira em vez de clicar repetidamente enquanto um fluxo já pode estar começando.
3. Para **This folder is empty - there's nothing to download**, adicione um arquivo ou selecione uma pasta com conteúdo. Para **No items found**, confira a visibilidade e desbloqueie pastas superiores elegíveis protegidas por senha. O modo próprio **Senha** ou **Só leitura** de um arquivo ainda o exclui do ZIP após desbloquear a prévia. Só a remoção deliberada do bloqueio por um gestor com permissão muda isso.
4. Para **Too many files to archive at once (max 10000)**, divida a árvore abaixo da pasta problemática e baixe pastas filhas menores.
5. Para **Archive too large (max 5 GiB)**, divida o conteúdo de acordo com o total de bytes de origem. Excluir cópias locais do navegador não reduz o tamanho do arquivo compactado no servidor.
6. Confirme que o download do novo `dosya-download.zip` terminou e confira caminhos e nomes. Árvores parcialmente bloqueadas podem omitir legitimamente arquivos que você não pode baixar.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Barra de seleção de Files da dosya com Download ZIP acima das linhas selecionadas, incluindo uma pasta e arquivos individuais." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Use a mesma barra de seleção para testar um lote menor quando uma pasta exceder um limite de arquivo compactado. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Uma pasta de teste permitida, com conteúdo e dentro dos dois limites, inicia um download no navegador. O arquivo compactado concluído preserva os caminhos internos do conteúdo incluído e não altera o espaço de trabalho.

**You don't have download permission** exige que um proprietário ou administrador do espaço de trabalho mude a função. **Nothing to download - the selection contains no files** indica que as linhas ativas selecionadas não geraram entradas no arquivo compactado. Uma falha de rede após o fluxo começar pode deixar um arquivo local parcial, sem controle do dosya para tentar de novo. Descarte a cópia parcial e repita em Arquivos após a conexão estabilizar.

## Guias relacionados

- [Baixar uma pasta menor para teste em Arquivos](/uploading/download-files)
- [Resolver lentidão no envio ou download](/troubleshooting/slow-transfer)
