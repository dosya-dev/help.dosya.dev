---
{
  "articleId": "hc-mobile-archive-browse",
  "locale": "pt-br",
  "revision": 1,
  "title": "Navegue em um arquivo compactado no celular",
  "summary": "Navegue por pastas ZIP, ISO e IMG no dosya para celular, veja prévias de imagens, baixe outras entradas e salve arquivos elegíveis no armazenamento na nuvem com segurança.",
  "category": "files",
  "articleSlug": "mobile-archive-browse",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com apps/mobile/app/file/[id]/archive.tsx, apps/mobile/src/archive/ArchiveList.tsx, apps/mobile/app/pick-archive-destination.tsx, apps/mobile/src/archive/archiveSave.ts e apps/api/src/pages/api/files/[id]/archive/entry.ts. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "navegar em arquivo compactado no celular",
    "ferramentas de arquivos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "a1b023f8f4c196789f06a7658ffb665f039a8b82d7893d980b7bb95d8746123c"
}
---
O dosya para celular permite navegar em contêineres `.zip`, `.iso` e `.img` ISO 9660 um nível de pasta por vez. Abrir o diretório do arquivo compactado não extrai todas as entradas nem baixa o arquivo de origem inteiro.

<figure class="help-screenshot"><a href="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de arquivo compactado no celular: botões de raiz e pastas, lista de entradas, prévia de imagem, transferência e salvamento na nuvem." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Navegue um nível do arquivo compactado por vez. Depois, escolha entre prévia de imagem, transferência pelo sistema operacional ou uma nova cópia no dosya. <a href="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Navegação e disponibilidade

O cabeçalho mostra o diretório atual e **em nome-do-arquivo**. A linha de botões começa com **Raiz**, seguida dos diretórios do caminho atual, e informa quantas linhas há nesse nível. Ao tocar em uma pasta, você entra nela. O botão **Voltar** do cabeçalho e o botão Voltar do Android sobem primeiro um nível. Só voltar na raiz sai do arquivo compactado. O gesto de voltar fica desativado dentro de pastas aninhadas para não descartar todo o contexto de navegação.

Entradas STORE e DEFLATE podem abrir. Linhas criptografadas mostram **Protegido por senha**, e métodos incompatíveis mostram **Compressão incompatível**. Ambas ficam desativadas. Linhas de pastas mostram a quantidade de itens. Arquivos elegíveis mostram o tamanho descompactado.

## Etapas

1. No app para iOS ou Android, abra um ZIP, ISO ou IMG do espaço de trabalho desejado.
2. Aguarde a lista da raiz. A faixa superior o identifica como **Compactado** ou **Imagem ISO**.
3. Toque em uma pasta para entrar nela. Use um botão do caminho para ir direto a qualquer nível anterior sem tocar várias vezes em **Voltar**.
4. Toque em uma entrada de imagem para abrir a prévia escura no app. O rodapé mostra o nome e o tamanho da entrada. Use **Fechar prévia** para retornar.
5. Toque em outro tipo de arquivo elegível para baixá-lo no cache do app e abrir o painel de compartilhamento do sistema operacional. O token de acesso vai no cabeçalho da requisição, não na URL.
6. Para manter uma entrada no armazenamento na nuvem, use a ação **Salvar nome no dosya**, escolha uma pasta em **Salvar em…** e pressione **Salvar aqui**.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Visão geral do dosya para celular para identificar os apps compatíveis para iPhone e Android usados para navegar em arquivos compactados." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A tela de arquivos compactados faz parte dos apps do dosya para celular. No navegador e no computador, os controles usam uma árvore com dois painéis. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Regras de prévia, transferência e salvamento

Imagens usam as permissões de prévia e podem continuar visíveis no acesso apenas para visualização. Tocar em qualquer item que não seja imagem faz uma requisição com exportação e `dl=1`, pois o painel do sistema pode oferecer Save to Files ou AirDrop. Se o acesso de download estiver bloqueado, o app informa **Você não tem permissão para salvar ou compartilhar esta entrada.** Outras falhas de cache ou rede mostram **Não foi possível baixar esta entrada.**

Salvar no dosya também exige permissão de envio e destino permitido. Membros restritos a uma pasta permanecem na árvore atribuída a eles. Para um item, o sucesso informa **nome salvo no dosya**. Uma recusa do servidor por bloqueio, cota, permissão ou limite de arquivo aparece no seletor.

**Salvar tudo no dosya** fica disponível na raiz do arquivo compactado e também exige permissão de **Criar pastas**, pois põe a hierarquia extraída em uma pasta com o nome do arquivo compactado. Um plano de pasta pode ter no máximo 500 arquivos elegíveis. Acima disso, o app informa **Esta pasta tem N arquivos. Salve pastas menores, com até 500, ou transfira o arquivo compactado.** O progresso mostra **Salvando N de M** e oferece **Cancelar**. Cancelar ou falhas posteriores não removem diretórios nem entradas já salvos.

Se não houver linhas seguras, a raiz informa **Este arquivo compactado está vazio.** Em uma pasta aninhada vazia, aparece **Não há nada nesta pasta.** Um índice parcial informa **Mostrando as primeiras X de Y entradas. Transfira o arquivo inteiro para ver o restante.** Uma recusa 413 na listagem mostra **Este arquivo compactado é grande demais para listar. Baixe-o para abrir o conteúdo.**

## Resultado esperado

Os botões do caminho e o cabeçalho identificam o nível atual. Uma imagem abre no dosya. Outro formato elegível chega ao painel de compartilhamento do sistema quando a exportação é permitida. Uma entrada salva aparece como arquivo separado na pasta escolhida do espaço de trabalho. Só navegar mantém o contêiner inalterado.

## Guias relacionados

- [Navegue pelos arquivos no celular](/files/mobile-browse-files)
- [Confira arquivos duplicados](/files/review-duplicates)
