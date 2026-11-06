---
{
  "articleId": "hc-archive-preview-troubleshoot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas de prévia de um arquivo compactado",
  "summary": "Diagnostique arquivos compactados inválidos, grandes demais, incompatíveis ou alterados. Relacione o erro exato do dosya aos limites de formato, listagem e entradas.",
  "category": "files",
  "articleSlug": "archive-preview-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/lib/container/refusals.ts, apps/api/src/pages/api/files/[id]/archive/index.ts e apps/api/src/pages/api/files/[id]/archive/entry.ts. Os erros em produção não foram reproduzidos.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "resolver problemas de prévia de arquivo compactado",
    "ferramentas de arquivos compactados",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "911f956164cdc5337ea7e98934073061cfd139b623449437c63178878127a00f"
}
---
A prévia de um arquivo compactado pode falhar quando o dosya lê o diretório ou busca uma entrada indexada, ou quando o navegador decodifica essa entrada. A mensagem exibida indica qual camada testar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho para diagnosticar a prévia de arquivo compactado: anote o erro exato, separe falhas de listagem e de entradas, compare com um ZIP pequeno já validado e escolha a recuperação adequada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para diagnosticar a prévia de arquivo compactado: anote o erro exato, separe falhas de listagem e de entradas, compare com um ZIP pequeno já validado e escolha a recuperação adequada. <a class="workflow-map-full" href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

### Antes de começar

- Mantenha o arquivo compactado original disponível. Compactar de novo ou enviar um substituto cria bytes diferentes e pode criar uma nova versão no dosya.
- Teste na mesma conta, espaço de trabalho e caminho de pastas para poder comparar as regras de bloqueio e visibilidade das pastas ancestrais.
- Use como controle um ZIP pequeno, já validado, com uma imagem compactada por Deflate.

## Etapas

1. Reabra o contêiner armazenado e anote o título exato. **Este arquivo não é válido como zip** ou **Este arquivo não é válido como Imagem de disco** indica que a análise retornou 422.
2. Se o título for **O arquivo compactado é grande demais para listar.**, baixe o arquivo inteiro. A resposta 413 indica que o diretório excedeu o limite de 16 MiB ou outro limite de listagem. Tentar com os mesmos bytes não o reduz.
3. Se aparecer **Não foi possível abrir o arquivo compactado.**, confira o acesso ao arquivo compactado e às pastas ancestrais, renove a sessão de rede e tente uma vez. O detalhe alternativo pode mostrar **Erro de rede. Tente novamente.**
4. Se a árvore carregar, mas uma linha não, confira seu indicador. Entradas criptografadas são recusadas com **Esta entrada está protegida por senha**. A prévia ZIP não aceita métodos diferentes de Store e Deflate.
5. Abra o mesmo arquivo compactado já validado que contém uma imagem. Se a imagem aparecer, a causa está no contêiner ou na entrada original. Se também falhar, tente em outro navegador compatível e confira o acesso ao espaço de trabalho.


### Escolha a recuperação adequada à falha

Para um diretório válido, mas grande demais, use **Baixar o arquivo** e inspecione-o localmente. Para criptografia ou compressão incompatível, extraia com um app local confiável e envie só o resultado conferido, se precisar de uma cópia na nuvem. Se a entrada for grande demais para a prévia no app, use **Baixar este arquivo** em vez de modificar o arquivo compactado.

Índices de arquivos compactados podem ficar em cache privado por até 3.600 segundos, mas as requisições incluem a versão selecionada. Feche o visualizador e reabra a versão desejada após substituir o arquivo. Não presuma que a árvore de uma versão descreva outra.

## Resultado esperado

A falha do arquivo compactado fica classificada como acesso ou rede, arquivo malformado, limite de diretório, criptografia ou compressão da entrada, ou limitação do visualizador. Só diagnosticar não regrava, exclui nem extrai o objeto armazenado.

## Guias relacionados

- [Inspecione um arquivo compactado antes de extrair arquivos](/files/archive-preview)
- [Veja prévias de arquivos no dosya](/files/preview-files)
