---
{
  "articleId": "hc-mobile-search-correct-scope",
  "locale": "pt-br",
  "revision": 1,
  "title": "Busque no espaço de trabalho certo pelo celular",
  "summary": "Busque no espaço de trabalho ativo, separe arquivos de pastas e aplique uma das quatro opções de ordenação no próprio celular. Não presuma que a busca se limita à pasta.",
  "category": "files",
  "articleSlug": "mobile-search-correct-scope",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 com apps/mobile/app/search.tsx, apps/mobile/src/files/search-view.ts, apps/mobile/src/files/api.ts e apps/api/src/lib/listing/file-search-core.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "alcance correto da busca no celular",
    "detalhes de navegação e busca no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "ac9d29a50e13e4fb0d1ae993a55abf95d3ca5266d0b1d3ae8e155e61734987d0"
}
---
No celular, **Busca** consulta o espaço de trabalho ativo. Não se limita à pasta aberta antes da busca. Escolher o espaço de trabalho certo é o passo que define o alcance.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho do alcance da busca no celular: confirme o espaço de trabalho, digite o nome do arquivo ou da pasta, filtre por All, Files ou Folders e só abra o resultado após conferir os detalhes da linha." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho do alcance da busca no celular: confirme o espaço de trabalho, digite o nome do arquivo ou da pasta, filtre por All, Files ou Folders e só abra o resultado após conferir os detalhes da linha. <a class="workflow-map-full" href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

A tela oferece **Tudo**, **Arquivos** e **Pastas**. O painel de ordenação tem **Nome A-Z**, **Nome Z-A**, **Mais recentes** e **Antigos primeiro**. A ordem se aplica à página retornada, mantendo pastas acima de arquivos. A API encontra trechos dos nomes e aplica as regras de participação, acesso a arquivos, itens ocultos, pastas ancestrais bloqueadas e restrição a pastas.

## Etapas

1. Volte a uma aba principal do app e confira o nome do espaço de trabalho no cabeçalho antes de abrir **Busca**.
2. Digite uma parte característica do nome do arquivo ou da pasta em **Busca arquivos e pastas**.
3. Escolha **Arquivos** ou **Pastas** se a lista mista de **Tudo** for ambígua.
4. Abra **Ordenar** e aplique uma das quatro ordens exibidas à página atual de resultados.
5. Leia o nome e os metadados da linha antes de abrir. Os resultados no celular não mostram um caminho de navegação completo da pasta.
6. Se o item não aparecer, mude para o espaço de trabalho ao qual ele pertence e busque de novo. Mudar de aba ou alterar a ordem não amplia o alcance da busca para além do espaço de trabalho.

Um membro restrito a uma pasta vê só a subárvore permitida, embora a busca abranja todo o espaço de trabalho. Descendentes ocultos e itens sob uma pasta ancestral bloqueada ficam de fora, a menos que o usuário atual possa vê-los. A busca no celular não oferece um filtro separado para limitar o alcance a uma pasta.

## Resultado esperado

O resultado vem do espaço de trabalho indicado no cabeçalho e respeita a subárvore acessível ao membro. Abas e ordenação ajudam a organizar a página retornada, sem indicar que a consulta buscou em outro espaço de trabalho ou só na pasta aberta antes.

## Guias relacionados

- [Navegue pelos arquivos no celular](/files/mobile-browse-files)
- [Mude de conta no celular](/account/mobile-switch-account)
