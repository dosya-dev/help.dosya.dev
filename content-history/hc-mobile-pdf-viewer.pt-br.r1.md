---
{
  "articleId": "hc-mobile-pdf-viewer",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ler um PDF no celular",
  "summary": "Veja prévias e leia PDFs no celular, retome a página salva, use conteúdo e marcadores, compartilhe uma cópia local e saiba o que fazer se o documento não abrir.",
  "category": "files",
  "articleSlug": "mobile-pdf-viewer",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com apps/mobile/src/viewer/stages/PdfStage.tsx, apps/mobile/src/reader/PdfReader.tsx, apps/mobile/src/viewer/useFilePreview.ts e apps/mobile/src/reader/PdfReader.test.tsx. A disponibilização no celular em produção não foi testada e nenhuma ação foi realizada em produção.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "celular visualizador PDF",
    "Visualização de mídia no celular",
    "Ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "59f980449c370b35bbaace152eff5d425563c8d2bce254381d57de447b94c9bf"
}
---
O visualizador de arquivos do celular começa com uma prévia nativa de PDF e o indicador **Página _n_ de _total_**. Selecionar **Ler** abre o leitor dedicado, que salva no dispositivo o progresso e os marcadores associados ao ID do arquivo.

<figure class="help-screenshot"><a href="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de PDF no celular: prévia com contador Page, Read, posição salva, conteúdo e controles de marcadores." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira o contador de páginas e entre no modo Read para retomar a leitura, acessar o conteúdo e usar marcadores. <a href="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Entre na conta e no espaço de trabalho do PDF. Um arquivo com bloqueio completo exige a senha antes de o app obter os bytes da prévia.
- PDFs comuns ficam em cache no dispositivo após a primeira abertura pela rede. Um arquivo apenas para visualização usa a rota raw autenticada e não entra no cache de downloads.
- Na primeira abertura, o consumo de dados móveis pode corresponder aos bytes exigidos pela biblioteca nativa de PDF. Use Wi-Fi para documentos grandes e mantenha espaço local suficiente para o cache.

## Etapas

1. Abra o PDF no visualizador de arquivos do celular. Aguarde o indicador de atividade e confira **Página 1 de _total_** ou a página em que a prévia parar.
2. Faça o gesto de pinça para usar o zoom e deslize ou role até uma página posterior conhecida. Um toque mostra ou oculta os controles.
3. Selecione **Ler** para abrir o leitor completo. Após carregar o estado salvo, o dosya retoma a última página salva, a menos que você já tenha mudado de página nessa abertura.
4. Vire uma página e deixe os controles sumirem. O dosya espera 2 segundos após a última mudança de página para salvar a posição. Toque uma vez para mostrar os controles e abra o menu do leitor.
5. Use **Conteúdo** para ver a estrutura do PDF, se houver. Use o controle de marcador para marcar ou desmarcar a **Página _n_** atual e abra a aba separada **Marcadores** para voltar às páginas salvas ou removê-las. A aba **Conteúdo** só lista itens da estrutura do documento.
6. Use a ação de compartilhar do leitor apenas se uma cópia local puder sair do dosya. Os controles de busca e tema não estão disponíveis para PDFs nesse leitor.
7. Feche o leitor normalmente. Ao encerrar a tela, o app conclui o salvamento pendente da página atual.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Visão geral do app dosya para celular, representando os clientes iPhone e Android que usam o leitor nativo de PDF." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O leitor nativo usa a mesma identidade de arquivo salva nos clientes iPhone e Android compatíveis. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Erros, armazenamento e recuperação

Se não for possível obter a URL ou o conteúdo da prévia, use **Tentar novamente** no visualizador. O leitor completo mostra **Não foi possível abrir o livro** e oferece **Fechar** e **Abrir detalhes do arquivo**, quando essa função de ação estiver disponível. Confira a versão do arquivo e tente novamente com uma conexão estável antes de baixar outra cópia.

O cache de PDF melhora a próxima abertura sem alterar o objeto na nuvem. Compartilhar ou salvar cria uma cópia no dispositivo, sob controle do celular e do app destinatário. Excluir o arquivo do dosya depois não remove essa cópia. Os marcadores e a posição são dados locais de leitura, não anotações incorporadas ao PDF.

## Resultado esperado

O indicador de página corresponde ao documento. O modo **Ler** retoma a posição salva e os marcadores levam às páginas salvas. Ver a prévia e ler não alteram o PDF na nuvem.

## Guias relacionados

- [Usar prévias de mídia](/files/media-preview-controls)
- [Baixar no celular](/files/mobile-download-file)
