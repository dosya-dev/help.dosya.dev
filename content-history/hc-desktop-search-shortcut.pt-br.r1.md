---
{
  "articleId": "hc-desktop-search-shortcut",
  "locale": "pt-br",
  "revision": 1,
  "title": "Use a busca no computador pelo teclado",
  "summary": "Abra a busca do espaço de trabalho com Command-K ou Control-K, aguarde a consulta após 250 ms de pausa ao digitar, filtre tipos de resultados e acesse com segurança o item correto.",
  "category": "desktop",
  "articleSlug": "desktop-search-shortcut",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/desktop/src/renderer/components/layout/AppShell.tsx, apps/desktop/src/renderer/pages/SearchPage.tsx, apps/desktop/src/main/menu-template.ts e apps/desktop/tests/e2e/search-shortcut.spec.ts. Não foram consultados dados de busca em produção.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "computador atalho de busca",
    "computador navegação e notificações",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "3e10f8db5d41f6b151f0f4c7e925d171367a7c4fd27c3eb8a5b83d4e9e24e7ff"
}
---
Com sessão iniciada, o app para computador reserva `⌘K` no macOS e `Ctrl+K` nos demais sistemas para a busca do dosya. Os resultados vêm do espaço de trabalho ativo, separados em arquivos, pastas, compartilhamentos e solicitações de arquivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram Command-K ou Control-K, o campo Search files em foco, a espera de 250 milissegundos da consulta e o acesso à pasta após conferir o resultado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abra a busca do espaço de trabalho, envie uma consulta específica e confira o tipo do resultado antes de seguir a linha de um arquivo até sua pasta. <a class="workflow-map-full" href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de começar**

- Coloque a janela principal do dosya em foco e confirme o espaço de trabalho desejado na barra lateral.
- O atalho global funciona dentro da interface com sessão iniciada. Não funciona na tela sem sessão.

## Etapas

1. Pressione `⌘K` no macOS ou `Ctrl+K` no Windows e no Linux. A mesma ação está disponível como **Buscar no dosya…** no menu do aplicativo.
2. Confira se `/search` abre e o campo **Pesquisar arquivos, pastas e links...** recebe foco. A barra lateral também mostra o atalho da plataforma ao lado de **Pesquisar…**.
3. Digite um nome completo ou parcial que ajude a distinguir o item. O campo atualiza a URL e consulta o espaço de trabalho após uma pausa de 250 ms. Enter também envia a consulta imediatamente.
4. Confira a contagem de resultados e filtre por **Tudo**, **Arquivos**, **Pastas**, **Compartilhado** ou **Solicitações**. Cada indicador mostra a contagem correspondente àquele grupo.
5. Selecione a linha correspondente só após conferir o tipo e os metadados que identificam o item. Um resultado de arquivo leva à pasta que o contém, sem prometer abrir o visualizador diretamente.
6. Se o resultado não aparecer, limpe o campo com `X`, confira o espaço de trabalho ativo e tente um termo menos restritivo. Uma consulta vazia não envia requisição de busca.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Visão geral do dosya no computador, de onde se pode abrir a busca pelo atalho global Command-K ou Control-K." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O atalho funciona no painel e nas páginas internas com sessão iniciada quando a janela do dosya está com o foco do teclado. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A busca retorna resultados do espaço de trabalho em arquivos, pastas, links compartilhados e solicitações de arquivos. O resultado selecionado leva ao local correspondente no app para computador para continuar a verificação.

Se `Cmd/Ctrl+K` não fizer nada, volte o foco à janela do dosya com sessão iniciada e use **Buscar no dosya…**. Atalhos do sistema operacional ou outro aplicativo em primeiro plano podem receber as teclas antes do dosya.

## Guias relacionados

- [Use a bandeja do sistema no computador](/desktop/desktop-system-tray)
- [Verifique atualizações do app para computador](/desktop/desktop-check-updates)
