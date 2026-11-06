---
{
  "articleId": "hc-download-folder-archive",
  "locale": "pt-br",
  "revision": 1,
  "title": "Baixar uma pasta da nuvem como arquivo compactado ZIP",
  "summary": "Baixe uma pasta do dosya com os caminhos internos intactos. Identifique conteúdo protegido ou vazio e lide com os limites exatos de tamanho e quantidade de arquivos por arquivo compactado.",
  "category": "uploading",
  "articleSlug": "download-folder-archive",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferidas a ação de contexto da pasta, as regras recursivas de entradas e as mensagens de recusa em apps/web/src/pages/files.tsx, apps/api/src/lib/archive-entries.ts e apps/api/src/pages/api/files/download-archive.ts. Só evidências do repositório local. Nenhuma requisição em produção. Verificação pontual do código em 2026-10-23: conferidos apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts e apps/api/src/lib/workspace-do/repo/gates.ts. O ZIP respeita concessões pessoais de acesso a pastas superiores, mas sempre exclui arquivos com modo próprio view_only/full_lock. Desbloquear a prévia de um arquivo não altera esse modo salvo. Mantida a data da revisão integral original. Não foi feito download em produção.",
  "related": [
    "hc-large-folder-download",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "baixar pasta da nuvem",
    "arquivo compactado ZIP de pasta",
    "baixar árvore de pastas",
    "download do armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "6856187d640c8a639baf43eb78bfc5cdeabca80049f851e4a86e73e0bc9c6705"
}
---
Baixar uma pasta cria um ZIP em fluxo com os arquivos que você pode baixar dessa pasta e de suas subpastas. Os caminhos até os arquivos incluídos são preservados. Pastas descendentes vazias não aparecem, pois o ZIP contém entradas de arquivos, sem entradas independentes de pastas.

Você precisa de uma função no espaço de trabalho com **download_files**. Sem essa permissão, a ação **Baixar** não aparece na pasta. Conteúdo protegido por ocultação ou bloqueio não é revelado no arquivo compactado. Antes de baixar, desbloqueie as pastas superiores protegidas por senha que você pode acessar. Para incluir um arquivo no ZIP, um gestor com permissão precisa remover deliberadamente o modo próprio **Só leitura** ou **Senha** dele. Um desbloqueio pessoal da prévia não basta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" alt="Ação Download no menu de contexto da pasta, seguida por um ZIP em fluxo que preserva os caminhos internos dos arquivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Inicie o arquivo compactado pela linha da pasta, aguarde o download do navegador e compare a hierarquia extraída com a dosya. <a class="workflow-map-full" href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Em **Arquivos**, confira o espaço de trabalho e vá até a pasta que contém a desejada.
2. Abra a pasta desejada primeiro se precisar revisar o conteúdo. Volte à pasta superior quando a lista estiver correta.
3. Abra o menu de ações da linha da pasta e escolha **Baixar**. No menu de contexto aberto com o ponteiro, a mesma ação fica entre **Abrir** e **Compartilhar**.
4. O navegador abre a requisição de arquivo compactado e começa a salvar `dosya-download.zip`. Com uma resposta de anexo bem-sucedida, normalmente a aba temporária se fecha e o download passa para a lista de downloads do navegador.
5. Aguarde o navegador marcar o arquivo como concluído antes de abri-lo, movê-lo ou renomeá-lo.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Linha de pasta da dosya pronta para baixar um arquivo compactado pela tela Files." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Uma pasta selecionada continua sendo uma requisição de arquivo compactado, mesmo com muitos descendentes na árvore. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Nomes incluídos e itens protegidos

O caminho de cada arquivo incluído no ZIP começa pelo nome da pasta escolhida e mantém os segmentos de pasta até o arquivo. O dosya torna cada segmento seguro para a extração local. Caminhos iguais são mantidos com nomes numerados, sem substituir uns aos outros.

Arquivos em **Só leitura**, arquivos bloqueados por senha e conteúdo oculto que você não pode visualizar são excluídos. Isso impede que a resposta revele a existência de um nome protegido. Se esperava um arquivo assim, confira o bloqueio dele e todas as pastas superiores. Desbloquear uma pasta pessoalmente pode permitir a inclusão de descendentes elegíveis. Mas um arquivo com modo próprio **Só leitura** ou **Senha** continua excluído mesmo após desbloquear sua prévia. Só peça a um gestor com permissão para remover o bloqueio do arquivo se a intenção for permitir downloads. Depois, faça uma nova requisição de arquivo compactado.

## Limites do download de pastas

A preparação do arquivo compactado recusa uma árvore com mais de **10.000 arquivos para baixar**, com **“Too many files to archive at once (max 10000)”**. O total dos dados de origem não pode exceder **5 GiB**. Acima disso, a resposta é **“Archive too large (max 5 GiB)”**. Os limites são por ZIP e independem do espaço livre no disco do computador.

Uma pasta realmente vazia retorna **“This folder is empty - there's nothing to download.”** Se selecionar várias pastas vazias pela ação em lote, a resposta é **“These folders are empty - there's nothing to download.”** Uma pasta protegida ou indisponível pode retornar **“No items found”**, sem explicar o que foi ocultado.

## Resultado esperado

Extraia o ZIP em um novo diretório local. Compare o nome da pasta do primeiro nível, os caminhos descendentes e uma amostra dos tamanhos com Arquivos. Não exclua a pasta da nuvem até o arquivo compactado abrir, os ramos esperados existirem e os arquivos representativos poderem ser lidos.

Se um arquivo incluído sumiu do object storage, mas continua listado no banco de dados, o dosya insere um aviso `MISSING - <original filename>.txt` no caminho correspondente. Por exemplo, `report.pdf` vira `MISSING - report.pdf.txt`. O aviso indica que os bytes originais não estão neste ZIP. Tente a ação **Baixar** individual do arquivo. Se também falhar, informe ao suporte o nome visível do arquivo.

## Guias relacionados

- [Lidar com o download de uma pasta grande](/uploading/large-folder-download)
- [Conferir o ZIP baixado](/uploading/verify-downloaded-archive)
