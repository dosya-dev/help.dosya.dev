---
{
  "articleId": "hc-mobile-file-details",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira os detalhes e as ações de arquivos no celular",
  "summary": "Abra o registro do arquivo no celular, diferencie os metadados visíveis na prévia dos detalhes expandidos e entenda quais linhas só aparecem quando há dados.",
  "category": "files",
  "articleSlug": "mobile-file-details",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 com apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/ViewerSheet.tsx, apps/mobile/src/viewer/ViewerDetails.tsx, apps/mobile/src/viewer/ViewerMoreSheet.tsx e apps/mobile/src/viewer/viewerModel.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação. Conferência específica do rótulo do rodapé em 2026-10-23: apps/mobile/src/viewer/ViewerActions.tsx:61 usa ringLabel de apps/mobile/src/files/downloadModel.ts:171. A ação ociosa é Download, diferente da alternativa Save na prévia de vídeo. Comportamento inalterado.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "detalhes de arquivos no celular",
    "ferramentas de arquivos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "29d24947a90640bc8117d114d828f327288b0854d6c63f5c0b3718acae4bb40a"
}
---
O visualizador no celular separa uma linha curta de metadados do registro expandido **Detalhes**. Campos desconhecidos são omitidos, em vez de aparecerem como **N/D**. Por isso, dois arquivos podem mostrar linhas diferentes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de detalhes no celular: painel do visualizador, linha de metadados, ação File details, linhas expandidas e arquivos vizinhos da mesma pasta, quando disponíveis." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de detalhes no celular: abra o arquivo, leia o resumo e o indicador de bloqueio, expanda **File details**, confira as linhas disponíveis e o nome selecionado antes de agir. <a class="workflow-map-full" href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

O resumo do visualizador começa com tamanho e um tipo legível, como **Imagem JPEG**, **PDF**, **Markdown** ou **Documento do Word**. Depois, inclui dados específicos do tipo, quando medidos, e a data de adição.

## Etapas

1. Abra o arquivo em **Arquivos** e confirme seu nome na parte inferior do visualizador.
2. Leia o indicador ao lado do nome. **Bloqueado** exige senha. **Só leitura** permite visualizar, mas desativa o salvamento.
3. Confira tamanho, tipo e data de adição no resumo. O resumo pode incluir dimensões de imagens, duração de mídia, páginas ou linhas de documentos, contagem de contatos e progresso de leitura de livros.
4. Arraste o painel inferior para cima ou escolha **Mais** → **Detalhes** com o painel recolhido.
5. Confira as linhas presentes: **Tipo**, **Tamanho**, **Incluso** e, opcionalmente, **Alterado em**, **Por**, **Em**, **Versão**, **Links** e **Extensão**.
6. Confira de novo o nome e a prévia antes de escolher **Baixar**, **Link**, **Versões**, **Mais** ou uma ação destrutiva.

### Regras dos detalhes

**Alterado em** só aparece se diferir de **Incluso**. **Em** informa a cidade da região de armazenamento, não um caminho de pasta. **Versão** só aparece acima da versão 1, e **Links** só aparece se houver ao menos um link de compartilhamento ativo.

Se você abriu o visualizador pela lista de uma pasta, expandir **Detalhes** também pode mostrar miniaturas em **Nesta pasta**. Selecionar uma muda o arquivo atual sem adicionar outra rota ao histórico de navegação. Um link direto ou resultado de busca pode não ter esse contexto de arquivos vizinhos.

### Ações em Mais

O menu pode incluir **Renomear**, **Mover para pasta**, **Criar cópia**, **Compartilhar…**, **Restaurar no celular** para VCF, **Detalhes**, **Editar documento** para formatos Office, **Comentários** e **Mover à lixeira**. A disponibilidade depende do tipo de arquivo, modo de bloqueio, estado expandido e permissões. Ao mover a imagem estática de uma Live Photo para a lixeira, o app pergunta se o vídeo pareado também deve ser excluído.

## Resultado esperado

O registro expandido identifica o arquivo selecionado com todos os valores de metadados fornecidos pela API. Valores ausentes ficam ocultos. Qualquer ação se aplica ao arquivo cujo nome aparece no visualizador e no painel **Mais**.

## Guias relacionados

- [Navegue pelos arquivos no celular](/files/mobile-browse-files)
- [Confira arquivos duplicados](/files/review-duplicates)
