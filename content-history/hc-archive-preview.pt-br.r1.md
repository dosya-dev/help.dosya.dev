---
{
  "articleId": "hc-archive-preview",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira um arquivo compactado antes de extrair arquivos",
  "summary": "Confira o conteúdo de arquivos ZIP, ISO e IMG sem extrair tudo. Entenda os limites de listagem, as regras de prévia e as opções seguras para salvar no dosya.",
  "category": "files",
  "articleSlug": "archive-preview",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/api/src/pages/api/files/[id]/archive/index.ts, apps/api/src/lib/zip/central-directory.ts e apps/api/src/lib/container/iso/directory.ts. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "prévia de arquivo compactado",
    "arquivo ZIP",
    "extrair arquivo compactado",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "c0a407fc96b1cbc6d98ad1fa070674c0967262ee0b8043f62227b9979c1c8d0e"
}
---
O dosya permite conferir arquivos `.zip`, `.iso` e `.img` no navegador e no app para computador sem extrair todo o contêiner antes. EPUB e CBZ usam seus leitores. Um `.img` precisa conter uma imagem ISO 9660. Este visualizador não aceita imagens brutas FAT ou ext4.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho para conferir arquivo compactado: árvore de entradas, seleção do arquivo, área de prévia e decisão segura sobre salvar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira nomes, tamanhos e tipos de entrada compatíveis antes de baixar ou salvar qualquer conteúdo do arquivo compactado. <a class="workflow-map-full" href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Você precisa de acesso para ver o arquivo compactado e todas as pastas que o contêm. Um bloqueio completo ou uma pasta ancestral oculta pode impedir a abertura.
- A listagem é só para leitura. Downloads e **Salvar no dosya** têm verificações de permissão separadas.
- Desconfie de nomes de entrada desconhecidos. O dosya neutraliza nomes inseguros na exibição e identifica entradas pelo índice no diretório, mas não avalia um arquivo extraído por você.

## Etapas

1. Em **Arquivos**, abra o ZIP, ISO ou IMG. Aguarde enquanto a prévia mostra **Abrindo…** e carrega só o diretório do arquivo compactado.
2. Leia o resumo acima da árvore. Ele informa o total de entradas, o tamanho do arquivo armazenado e se o dosya o abriu como arquivo compactado ou imagem de disco.
3. Expanda pastas em **Conteúdo do arquivo**. Os diretórios começam fechados para não exibir de uma vez todas as linhas aninhadas de um contêiner grande.
4. Digite parte de um nome em **Filtrar entradas** quando a árvore for longa. Você ainda pode chegar aos descendentes correspondentes, pois o filtro abre suas pastas superiores nos resultados.
5. Selecione um arquivo compatível. Entradas sem compressão e Deflate, métodos 0 e 8, podem abrir. Um cadeado indica entrada criptografada. A dica de ferramenta diz **Esta entrada está protegida por senha**. Outros métodos ficam indisponíveis e mostram seu número.
6. Confira a área à direita. Imagens, PDFs, vídeo, áudio e texto legível podem ter prévia. Outros formatos mostram **Baixar este arquivo** em vez de simular uma prévia.
7. Escolha **Baixar** para uma cópia local ou **Salvar no dosya** para criar um arquivo na nuvem só após confirmar o caminho, o nome exibido e o tamanho descompactado esperados.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Exemplo de prévia de imagem para comparar o nome e o tamanho de uma entrada do arquivo compactado com o conteúdo exibido na prévia." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Uma entrada de imagem deve mostrar o próprio conteúdo e uma legenda com seu nome normalizado e tamanho descompactado. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Limites e erros de listagem

O dosya lista no máximo 20.000 entradas. Os dados do diretório central ZIP e do diretório ISO têm, cada um, limite de processamento de 16 MiB. Os nomes decodificados têm limite total de 2 MiB. A navegação ISO também para após 400 leituras de diretório. Se um contêiner válido ultrapassar um limite de diretório, o serviço recusa com 413 e a prévia orienta a baixar o arquivo. Um resultado parcial informa **Mostrando as primeiras X de Y entradas**. O filtro só busca nas entradas retornadas.

**Este arquivo não é válido como zip** ou o equivalente para imagem de disco significa que o analisador recusou o contêiner. **Não foi possível abrir o arquivo compactado.** também pode indicar erro de acesso, armazenamento ou rede. Confirme a versão e a conexão e tente mais uma vez. Se o erro 413 persistir, baixe o arquivo compactado original e confira-o com uma ferramenta local confiável.

As respostas do índice do arquivo compactado e das entradas podem ficar em cache privado por até 3.600 segundos. O dosya inclui a versão selecionada nas requisições. Se outro envio criar uma versão mais recente, feche a prévia e abra a versão desejada. Não presuma que a árvore antiga descreva os novos bytes.

## Resultado esperado

O painel esquerdo mostra a parte permitida da hierarquia do arquivo compactado. Selecionar um arquivo compatível mostra a mesma entrada indexada à direita. Só conferir não cria pasta nem arquivo extraído e não altera o arquivo compactado original.

## Guias relacionados

- [Veja prévias de arquivos](/files/preview-files)
- [Organize arquivos](/files/organize-files)
