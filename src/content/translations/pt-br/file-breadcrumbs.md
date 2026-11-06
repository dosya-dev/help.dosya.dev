---
{
  "articleId": "hc-file-breadcrumbs",
  "locale": "pt-br",
  "revision": 1,
  "title": "Usar o caminho de navegação para confirmar o local do arquivo",
  "summary": "Navegue pelo caminho de pastas de um arquivo em vários níveis, volte à raiz com segurança, mantenha o filtro atual e resolva caminhos ausentes ou bloqueados.",
  "category": "files",
  "articleSlug": "file-breadcrumbs",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/pages/files.tsx, apps/web/src/lib/files-params.ts e apps/web/src/pages/files.test.tsx em 2026-10-14. A navegação em produção não foi executada.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "caminho de navegação de arquivos",
    "detalhes e cópia de arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "52b7e066aa3bfe0d8fbdb48dc589d12d5188aac3c8940db50c3939966b7ef6ef"
}
---
O caminho de navegação mostra as pastas ancestrais do local atual em Arquivos. Cada segmento é um controle de navegação, e o ícone de início volta à raiz do espaço de trabalho.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" alt="Mapa claro e escuro em quatro etapas: abrir Files, seguir cada nível do caminho de navegação, conferir o caminho completo da pasta pai e atualizar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa adaptado ao tema mostra como o caminho de navegação define a hierarquia atual de pastas. <a class="workflow-map-full" href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Onde o caminho de navegação aparece.** O navegador comum de pastas exibe o controle de início e as pastas ancestrais de `listing.breadcrumbs`. Visualizações de biblioteca, como Fotos, Vídeos e Documentos, usam o título da biblioteca e abrangem todas as pastas, em vez de exibir o mesmo caminho.

## Etapas

1. Abra **Arquivos** no espaço de trabalho desejado e entre na pasta mais profunda de que precisa.
2. Leia o caminho de navegação da esquerda para a direita. Rótulos longos podem aparecer cortados, e os botões não têm dica de ferramenta. Se dois níveis parecerem semelhantes, abra um segmento e confira o título do navegador e o conteúdo da pasta.
3. Escolha um segmento ancestral para ir direto àquela pasta. O dosya limpa as linhas selecionadas e atualiza a pasta e a página na URL.
4. Escolha o ícone de início para voltar à raiz. O filtro atual continua aplicado durante a navegação entre pastas. Por isso, uma pasta pai que parece vazia ainda pode estar filtrada.
5. Use o título do navegador e o conteúdo visível da pasta para confirmar que o segmento escolhido passou a ser o local atual.

**Acesso e bloqueios.** O servidor retorna caminhos de navegação apenas para caminhos visíveis ao membro conectado. O acesso restrito a uma pasta pode tornar uma pasta ancestral superior indisponível. Uma pasta com bloqueio completo pode exigir o fluxo normal de desbloqueio antes de carregar a listagem. Uma pasta oculta ou excluída também pode fazer uma URL salva deixar de funcionar.

**Se o caminho parecer errado.** Limpe o filtro de arquivos ativo, volte ao início e siga novamente os nomes conhecidos das pastas. Mover um arquivo muda sua referência de pasta. Um caminho anotado antes pode estar desatualizado, mesmo que o arquivo ainda exista em outro local. O caminho de navegação identifica o local. Ele não registra o histórico de movimentações.

**O que a navegação muda.** Abrir um segmento do caminho de navegação muda a listagem atual e limpa a seleção de linhas. Isso não move, copia, renomeia nem exclui nenhum item, nem altera o armazenamento do espaço de trabalho.

## Resultado esperado

A página Arquivos mostra a pasta ancestral escolhida ou a raiz. A URL reflete essa pasta, e o caminho de navegação corresponde à hierarquia visível. Nenhum dado de arquivo muda durante a navegação.

## Guias relacionados

- [Abrir um arquivo após seguir seu caminho de pastas](/files/preview-files)
- [Gerenciar pastas a partir do local encontrado](/files/organize-files)
