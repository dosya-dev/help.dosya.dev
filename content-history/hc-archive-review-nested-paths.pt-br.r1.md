---
{
  "articleId": "hc-archive-review-nested-paths",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira caminhos inseguros ou aninhados de arquivos compactados",
  "summary": "Confira caminhos normalizados em arquivos compactados, pastas deduzidas, nomes repetidos e entradas aninhadas inseguras antes de ver a prévia ou copiar qualquer entrada para fora do contêiner.",
  "category": "files",
  "articleSlug": "archive-review-nested-paths",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/lib/archive-tree.ts, apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/pages/api/files/[id]/archive/save.ts e apps/web/src/lib/archive-save.ts. A extração em produção não foi testada.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "conferir caminhos aninhados de arquivos compactados",
    "detalhes de inspeção e extração de arquivos compactados",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "436304cea2b560918599183a7f2a25ef10fa4ab3a4c97526177cd2b733854e8c"
}
---
Nomes em arquivos compactados podem conter hierarquias profundas, nomes finais repetidos, barras invertidas, códigos de controle ou trechos que parecem sair da pasta. O dosya normaliza a árvore exibida e identifica ações pelo índice no diretório.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de revisão de arquivo compactado aninhado: comparar toda a hierarquia normalizada, selecionar pelo índice do servidor, ver a prévia de conteúdo seguro e isolar os bytes baixados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de revisão de arquivo compactado aninhado: compare toda a hierarquia normalizada, selecione pelo índice do servidor, veja a prévia de conteúdo seguro e isole os bytes baixados. <a class="workflow-map-full" href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

### Antes de começar

- Peça ao remetente a estrutura esperada do pacote, se possível.
- Use uma pasta local isolada para baixar conteúdo não confiável. Não abra executáveis desconhecidos só porque apareceram na prévia do arquivo compactado.
- Lembre-se: **Salvar no dosya** cria um novo objeto na nuvem. **Baixar** cria uma cópia local.

## Etapas

1. Abra o arquivo compactado e expanda as pastas com calma. Compare a hierarquia completa, não só o nome final do arquivo.
2. Procure itens inesperados no mesmo nível, nomes repetidos, arquivos compactados internos, extensões executáveis ou grande diferença entre os tamanhos compactado e descompactado.
3. Entenda a exibição normalizada: `\` vira `/`. Trechos vazios, `.` e `..` desaparecem. Caracteres de controle e de formatação bidirecional são removidos. Pastas superiores sem registro próprio podem ser deduzidas.
4. Selecione só a linha cujo caminho normalizado e tamanho correspondam à entrada esperada. O dosya envia seu índice numérico no diretório ao endpoint da entrada, em vez de um caminho de extração controlado pelo cliente.
5. Veja primeiro a prévia de conteúdo compatível. Se a alternativa oferecer **Baixar este arquivo**, salve o arquivo na pasta isolada e faça uma varredura ou examine-o com uma ferramenta local adequada antes de movê-lo para outro lugar.


### O que o tratamento de caminhos do dosya faz e não faz

O índice numérico impede a escolha de uma entrada no servidor ou de um destino por um nome de caminho manipulado, como `../../report.pdf`. Ao salvar no dosya, a pasta de destino escolhida é informada separadamente e o servidor valida o nome final do arquivo. Esses controles impedem a navegação indevida por caminhos pela prévia. Não comprovam que os bytes sejam inofensivos.

A extração de pastas preserva a hierarquia conferida dos arquivos compatíveis, ignora entradas criptografadas e métodos ZIP incompatíveis e nunca desfaz silenciosamente o salvamento dos arquivos já gravados antes de um cancelamento ou erro posterior. Salvar uma pasta inteira tem limite de 500 arquivos compatíveis. Para pacotes desconhecidos, prefira uma entrada conferida por vez.

## Resultado esperado

Você consegue dizer qual linha normalizada da árvore corresponde à entrada desejada e por que é aceitável ver sua prévia, baixar ou salvar. A inspeção não altera o arquivo compactado original nem os arquivos locais confiáveis.

## Guias relacionados

- [Confira a árvore de pastas de um arquivo compactado](/files/archive-inspect-folder-tree)
- [Salve uma entrada de arquivo compactado no dosya](/files/archive-save-entry)
