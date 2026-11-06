---
{
  "articleId": "hc-download-selection-archive",
  "locale": "pt-br",
  "revision": 1,
  "title": "Baixar arquivos selecionados como arquivos compactados ZIP",
  "summary": "Use Baixar ZIP para uma seleção mista de arquivos. Entenda quando o dosya cria vários arquivos compactados e resolva erros de tamanho, quantidade ou permissão.",
  "category": "uploading",
  "articleSlug": "download-selection-archive",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferidos os controles de seleção, a divisão, as mensagens e o arquivo compactado em fluxo em apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts e apps/api/src/pages/api/files/download-archive.ts. Só evidências do repositório local. Nenhuma requisição em produção. Verificação pontual do código em 2026-10-23: conferidos apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts e apps/api/src/lib/workspace-do/repo/gates.ts. O ZIP respeita concessões pessoais de acesso a pastas superiores, mas sempre exclui arquivos com modo próprio view_only/full_lock. Desbloquear a prévia de um arquivo não altera esse modo salvo. Mantida a data da revisão integral original. Não foi feito download em produção.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "baixar arquivos selecionados",
    "baixar ZIP",
    "vários downloads ZIP",
    "download de arquivo da nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "c2c552bd418a37fdb38a8d07639e679570ff45859331eb335528f218053470f5"
}
---
Use **Baixar ZIP** para baixar vários arquivos ou pastas selecionados em um download local. O dosya transmite cada arquivo compactado ao navegador como fluxo, sem montar o ZIP inteiro na memória da página.

O controle só aparece se sua função no espaço de trabalho tiver a permissão **download_files**. Conteúdo bloqueado e oculto é protegido ao criar o arquivo compactado. Um arquivo ou uma subárvore que você não pode baixar é omitido sem revelar o nome. Desbloqueie as pastas superiores protegidas por senha que você pode acessar antes de selecionar seu conteúdo elegível. Arquivos com modo próprio **Senha** ou **Só leitura** continuam excluídos após desbloquear a prévia pessoalmente. Um gestor com permissão precisa remover esse bloqueio deliberadamente se quiser incluir o arquivo no ZIP.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" alt="Arquivos selecionados da dosya levando a Download ZIP, preparação do arquivo compactado no navegador e conferência de cada entrada esperada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Selecione as linhas desejadas, inicie Download ZIP e confira o arquivo compactado antes de compartilhar ou excluir as cópias da nuvem. <a class="workflow-map-full" href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-selection-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-selection-archive-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Abra **Arquivos** e entre no espaço de trabalho e na pasta que contêm os itens.
2. Selecione cada arquivo ou pasta. A barra de ações em lote mostra a quantidade selecionada.
3. Revise os nomes destacados e escolha **Baixar ZIP**.
4. Leia a confirmação. Para um arquivo compactado, aparece **Download iniciado** com “O navegador está preparando seu ZIP.” Para uma seleção maior, pode aparecer “Itens demais para um único arquivo. Serão preparados *N* arquivos ZIP.”
5. Use a lista de downloads do navegador para conferir se todos os ZIPs previstos chegam ao estado concluído.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Tela Files da dosya com várias linhas selecionadas e Download ZIP disponível na barra de ações em lote." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>A barra de ações em lote envia os IDs dos arquivos e pastas selecionados para o download de arquivo compactado. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Quando a seleção é dividida em vários ZIPs

Uma requisição de download do navegador comporta até **300 IDs selecionados**. Uma seleção maior é dividida em partes de até 300 IDs, separando as partes de pastas das de arquivos. Uma ação pode iniciar até **20 downloads**.

Se forem necessárias mais de 20 partes, nada começa. **Problema ao baixar** informa a quantidade necessária e o máximo de 20. Desmarque parte da seleção, baixe o restante e repita com os itens que desmarcou.

Cada ZIP gerado ainda segue os limites do servidor: até **10.000 arquivos incluídos** e **5 GiB** de dados de origem por arquivo compactado. A contagem de uma pasta selecionada inclui todos os arquivos que você pode baixar da árvore dela. Assim, pode ultrapassar qualquer limite mesmo ocupando uma única linha da seleção.

## O que o ZIP contém

Arquivos selecionados diretamente aparecem na raiz do arquivo compactado. Uma pasta selecionada mantém seu nome nos caminhos dos arquivos incluídos. Pastas descendentes vazias não têm entrada no ZIP. Se duas entradas tiverem o mesmo caminho, o nome posterior recebe um número, como `report (2).pdf`, sem substituir a primeira cópia. O dosya usa o nome de anexo `dosya-download.zip`.

## Resolver uma seleção recusada ou incompleta

- **“Too many files to archive at once (max 10000)”**: selecione menos pastas ou baixe uma árvore de pastas grande separadamente.
- **“Archive too large (max 5 GiB)”**: divida os itens em grupos menores, com tamanho total de origem abaixo de 5 GiB.
- **“You don't have download permission”**: peça ao administrador do espaço de trabalho uma função que permita baixar arquivos. Tentar de novo não contorna a função.
- **“No items found”**: atualize Arquivos. Os IDs podem não corresponder mais a itens, ou todo o conteúdo solicitado pode estar oculto ou bloqueado na visualização atual.
- **“This folder/file is outside the folder you're confined to”**: volte à pasta à qual seu acesso de membro está restrito e selecione conteúdo dentro dela.
- **“Nothing to download - the selection contains no files”**: escolha linhas com arquivos que podem ser baixados.
- **Só alguns downloads divididos começaram**: o aviso **Problema ao baixar** mostra quantidades, sem os IDs que falharam. Use a lista de verificação dos itens de origem para repetir grupos menores conhecidos e conferir os caminhos resultantes, evitando cópias locais duplicadas.

## Resultado esperado

Todos os ZIPs previstos chegam ao estado concluído no navegador. Abra cada um em uma ferramenta confiável de arquivos compactados. Compare os caminhos com os dos arquivos que você pode baixar da seleção e abra pelo menos um arquivo de cada subpasta incluída. Se um objeto sumiu do armazenamento durante o fluxo, o ZIP contém `MISSING - <original filename>.txt` no lugar dele. Baixe o original sozinho e contate o suporte se também falhar.

## Guias relacionados

- [Baixar arquivos individuais](/uploading/download-files)
- [Conferir um arquivo compactado antes de compartilhar](/uploading/verify-downloaded-archive)
