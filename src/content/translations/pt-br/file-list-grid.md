---
{
  "articleId": "hc-file-list-grid",
  "locale": "pt-br",
  "revision": 1,
  "title": "Alternar entre as visualizações em grade e lista",
  "summary": "Alterne Arquivos entre grade e lista, entenda as diferenças nas colunas e na exibição de Live Photo e confira se a pasta, os filtros, a seleção e os dados continuam intactos.",
  "category": "files",
  "articleSlug": "file-list-grid",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/pages/files.tsx, apps/web/src/lib/file-columns.tsx e apps/web/src/pages/files.test.tsx em 2026-10-14. O armazenamento do navegador em produção não foi alterado.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "lista e grade de arquivos",
    "busca, ordenação e visualizações",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "482652cb325758104d7f60fc9d745f5483bbdb3e9c78ccb6d01330398ba050af"
}
---
Grade e lista mudam a apresentação do resultado atual de Arquivos. A escolha fica salva neste navegador em `dosya_files_view`. Ela não muda o espaço de trabalho nem a preferência de outro dispositivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" alt="Mapa claro e escuro em quatro etapas: abrir Files, alternar visualizações, comparar nomes e ações e conferir se só a apresentação mudou." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa adaptado ao tema mostra a troca de modo visual e a conferência de que o conjunto de arquivos não mudou. <a class="workflow-map-full" href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Diferenças entre visualizações.** A grade separa **Pastas** e **Arquivos** em cartões e reúne a foto de uma Live Photo com seu vídeo pareado. A lista usa uma tabela e pode mostrar esse vídeo em uma linha separada. As colunas padrão são **Nome**, **Tamanho**, **Criado em** e **Origem**. O seletor de colunas permite adicionar outros metadados, mas a coluna **Nome** continua obrigatória.

## Etapas

1. Abra **Arquivos** no espaço de trabalho e na pasta desejados, com os filtros pretendidos. Anote alguns nomes de arquivo e a contagem de resultados.
2. Use os dois botões de visualização na barra de ferramentas para escolher grade ou lista. Na visualização comum de pastas, esses botões de ícone ainda não têm rótulo de texto nem dica de ferramenta. Identifique-os pelos símbolos de grade de cartões e lista de linhas.
3. Na lista, abra o seletor de colunas se precisar de mais metadados. A ordenação e a paginação continuam valendo para a mesma consulta atual.
4. Volte ao modo anterior e confira se a pasta, os filtros, os itens selecionados, a ordenação e o resultado da API continuam inalterados. Uma Live Photo pode parecer um único item na grade, mas ocupar mais de uma linha na lista por causa da apresentação do par.
5. Recarregue a página. O último modo escolhido deve voltar no mesmo perfil do navegador.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Resultados da busca em Files numa tabela com caixa de seleção, nome, tamanho, data de criação, origem, botões de visualização e controle Columns." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>A captura de referência mostra a lista mais compacta e os controles da barra de ferramentas usados para comparar metadados de arquivos. <a href="/screenshots/search-files-results-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**O que pode redefinir a preferência.** Limpar os dados do site, usar uma janela anônima ou mudar de navegador ou perfil remove ou isola a configuração local. O espaço de trabalho não sincroniza essa preferência entre pessoas.

**Se os conjuntos parecerem diferentes.** Limpe a busca e os filtros, compare a URL da pasta atual e leve em conta o pareamento de Live Photo antes de relatar dados ausentes. Alternar visualizações não envia, copia, move, renomeia nem exclui nada. Um item que realmente falta também deve continuar ausente após atualizar a mesma pasta nos dois modos.

## Resultado esperado

O layout escolhido fica salvo localmente. A consulta da pasta atual e os arquivos armazenados permanecem inalterados. A grade destaca cartões visuais. A lista mostra linhas mais compactas e metadados configuráveis.

## Guias relacionados

- [Buscar na visualização ativa de Arquivos](/files/search-files)
- [Organizar itens após escolher um layout](/files/organize-files)
