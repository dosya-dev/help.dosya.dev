---
{
  "articleId": "hc-mobile-open-same-name-result",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra com segurança um resultado com nome igual no celular",
  "summary": "Distinga resultados com nomes iguais usando o espaço de trabalho, o tamanho, a data, a prévia e os detalhes. Considere que o celular não mostra o campo de caminho da pasta.",
  "category": "files",
  "articleSlug": "mobile-open-same-name-result",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 com apps/mobile/app/search.tsx, apps/mobile/src/files/search-view.ts, apps/mobile/src/files/FileRow.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx e apps/mobile/src/viewer/viewerModel.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "abrir resultado com nome igual no celular",
    "detalhes de navegação e busca no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "f5e9699c6c3619e1373b0df48a7db897b15114ae4dd5c22ce60343ff2f2399ed"
}
---
A busca no celular se limita ao espaço de trabalho ativo. As linhas de arquivos mostram nome, tamanho, data de adição e indicadores de bloqueio e compartilhamento, mas não o caminho da pasta que contém o arquivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de busca de nomes iguais: confirmar espaço de trabalho, filtrar por Files, ordenar, comparar tamanho e data, inspecionar prévias e expandir detalhes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de busca de nomes iguais: confirme o espaço de trabalho, filtre por **Files**, ordene os candidatos, compare tamanho e data, inspecione prévias e detalhes e confira antes de agir. <a class="workflow-map-full" href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

A ordenação se aplica à página de busca retornada, dentro do app. As opções são **Nome A-Z**, **Nome Z-A**, **Mais recentes** e **Antigos primeiro**. Na aba **Tudo**, as pastas continuam antes dos arquivos.

## Etapas

1. Confirme o espaço de trabalho no cabeçalho antes de abrir **Busca**.
2. Digite um trecho específico do nome para reduzir os resultados e escolha a aba **Arquivos**.
3. Use **Mais recentes** ou **Antigos primeiro** se a data de adição for a melhor forma de distinguir os arquivos.
4. Compare tamanho, data, cadeado e ícone de link ativo de cada linha com nome igual.
5. Abra um candidato, confira a prévia e expanda **Detalhes** para ver tipo, datas e horas, autor do envio, região, versão, links e extensão, quando disponíveis.
6. Volte à **Busca** e repita até o conteúdo corresponder. Só então salve, compartilhe, renomeie, mova ou envie à lixeira.

### O que o resultado no celular não informa

As linhas de busca e os detalhes expandidos não mostram o caminho da pasta superior. **Em** é a cidade da região de armazenamento, não um diretório. Se a posição nas pastas for decisiva, navegue pela hierarquia conhecida ou use outro app do dosya que mostre esse contexto.

Abrir um resultado de busca diretamente também não fornece a lista de arquivos vizinhos do visualizador de pastas. Deslizar entre arquivos próximos da pasta não é uma comparação confiável nesse caso.

### Erros e pistas desatualizadas

Um ícone de link de compartilhamento ativo não identifica o conteúdo. Só indica que o arquivo tem um ou mais links. O número da versão só aparece acima de 1, e **Alterado em** só aparece se diferir de **Incluso**. Uma falha na prévia oferece **Tentar novamente**. Isso não deve ser tratado como prova de que o arquivo com nome igual é o errado.

## Resultado esperado

O arquivo escolhido para a ação corresponde ao conteúdo desejado e aos metadados disponíveis no espaço de trabalho confirmado. Se os candidatos continuarem indistinguíveis pela ausência de caminhos de pastas no celular, pare e confira pela hierarquia de pastas.

## Guias relacionados

- [Navegue pelos arquivos no celular](/files/mobile-browse-files)
- [Mude de conta no celular](/account/mobile-switch-account)
