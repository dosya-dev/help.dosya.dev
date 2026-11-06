---
{
  "articleId": "hc-archive-preview-supported-entry",
  "locale": "pt-br",
  "revision": 1,
  "title": "Veja a prévia de uma entrada compatível de um arquivo compactado",
  "summary": "Veja a prévia de uma entrada compatível. Confira caminho, compressão, tamanho e limites de exibição sem alterar o arquivo compactado original na nuvem.",
  "category": "files",
  "articleSlug": "archive-preview-supported-entry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/pages/api/files/[id]/archive/entry.ts e apps/api/src/lib/container/refusals.ts. O comportamento da prévia em produção não foi testado novamente.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "prévia de entrada compatível de arquivo compactado",
    "detalhes de inspeção e extração de arquivos compactados",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "2bf3ca65facb40a37c757b6aad703d9b609017c57d4fd0161af6fac37a55a994"
}
---
O dosya exibe prévias de entradas selecionadas direto de um ZIP ou imagem de disco compatível. A prévia lê uma entrada e não extrai o arquivo compactado para o armazenamento na nuvem.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho da prévia de entrada: selecionar um arquivo Store ou Deflate compatível, conferir caminho e tamanho, abrir a prévia correspondente e manter o contêiner original intacto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho da prévia de entrada: selecione um arquivo Store ou Deflate compatível, confira caminho e tamanho, abra a prévia correspondente e mantenha o contêiner original intacto. <a class="workflow-map-full" href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

### Antes de começar

- Escolha um arquivo sem criptografia. Entradas ZIP devem usar Store (0) ou Deflate (8). Outros métodos de compressão continuam visíveis, mas indisponíveis.
- A requisição da entrada herda as regras de visualização do arquivo compactado, incluindo bloqueios em pastas ancestrais e caminhos ocultos.
- As prévias aceitam imagem, PDF, vídeo, áudio e texto reconhecido. Para mídia, a disponibilidade também depende da decodificação pelo navegador.

## Etapas

1. Abra o arquivo compactado em **Arquivos** e expanda **Conteúdo do arquivo** até a pasta correta.
2. Selecione a linha do arquivo final cujo caminho e tamanho descompactado correspondam ao item que pretende conferir.
3. Confira se a linha não tem cadeado nem indicador de compressão incompatível. Se tiver, baixe o contêiner inteiro e use uma ferramenta local confiável.
4. Aguarde a área à direita. Uma resposta de imagem, PDF, áudio ou vídeo abre a prévia correspondente. Um nome reconhecido como texto abre a prévia de texto.
5. Compare a prévia com a linha selecionada antes de usar **Baixar** ou **Salvar no dosya**.


### Limites da prévia e recuperação

A prévia só busca textos de até 2 MiB. Mesmo dentro desse limite, a tela mostra no máximo 200.000 caracteres e informa **Mostrando os primeiros 200.000 caracteres. Baixe o arquivo para ver o restante.** O reconhecimento usa o nome ou a extensão, pois a prévia do arquivo compactado não fornece tipo MIME.

Uma entrada compatível acima do limite mostra **Este item é grande demais para a prévia no app (size).** com **Baixar este arquivo**. Conteúdo incompatível também recebe o cartão de download. **Não foi possível abrir esta entrada.** indica que a busca da entrada selecionada falhou. Reabra o contêiner para atualizar o índice e confirme que não trocou de versão do arquivo.

Proteção por senha gera recusa 409. Compressão incompatível gera resposta 415 com o nome do método. Um contêiner malformado ou alterado pode gerar 422 mesmo que o arquivo que o contém ainda exista.

## Resultado esperado

A prévia mostra a entrada selecionada pelo índice numérico e a identifica pelo nome normalizado e tamanho. O arquivo compactado permanece idêntico, byte a byte. Não existe um arquivo separado no dosya, a menos que você escolha **Salvar no dosya** depois.

## Guias relacionados

- [Confira um arquivo compactado antes de extrair arquivos](/files/archive-preview)
- [Salve uma entrada de um arquivo compactado](/files/archive-save-entry)
