---
{
  "articleId": "hc-web-command-search",
  "locale": "pt-br",
  "revision": 1,
  "title": "Pesquise no dosya com Command-K ou Ctrl-K",
  "summary": "Abra a pesquisa global pelo teclado, encontre arquivos, configurações, integrações e ajuda e escolha o grupo de resultados correto sem perder o contexto do espaço de trabalho.",
  "category": "files",
  "articleSlug": "search-with-command-k",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado em apps/web/src/components/layout/global-search.tsx e nos testes atuais do componente em 2026-10-15: atalhos, requisições de arquivos com dois caracteres, limites de resultados, teclado, redefinição ao trocar de espaço de trabalho, recentes e links da central de ajuda. Nenhuma pesquisa enviada à produção.",
  "related": [
    "hc-search-files",
    "hc-search-exact-file-name",
    "hc-navigate-web-app",
    "hc-image-editor"
  ],
  "keywords": [
    "pesquisa Command K",
    "pesquisa Ctrl K",
    "pesquisa global do dosya",
    "pesquisar arquivos na nuvem",
    "encontrar configurações",
    "pesquisa na central de ajuda"
  ],
  "sourceRevision": 1,
  "sourceHash": "8cb89d908cbeefd66c66894c07d8836be8d74c1e4b2ea5a1912e7511718ce973"
}
---
O campo grande no cabeçalho com rótulo **Buscar arquivos, configurações, integrações, ajuda** é a pesquisa global do dosya. Pressione **Command-K** no macOS ou **Ctrl-K** no Windows e Linux para focá-lo. Pressione `/` quando o cursor estiver fora de outro campo para abrir o mesmo campo.

A pesquisa global reúne destinos, integrações, artigos de ajuda e arquivos ou pastas do espaço de trabalho ativo. É diferente do controle menor **Pesquisar arquivos...** na página de arquivos, que filtra a visualização atual de arquivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-light-href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/web-command-search-workflow-map-2026-10-15.webp" alt="Fluxo de pesquisa global pelo teclado mostrando atalho, consulta, resultados agrupados e verificação do destino final." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abra a pesquisa do cabeçalho pelo teclado, distinga o grupo de resultados e confira o espaço de trabalho ativo antes de abrir um arquivo. <a class="workflow-map-full" href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-light-href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas: pesquise pelo teclado

1. Confira o espaço de trabalho ativo se você procura um arquivo ou uma pasta. Os resultados de arquivos vêm desse espaço de trabalho.
2. Pressione **Command-K** ou **Ctrl-K**. Use `/` só quando o foco não estiver num campo ou editor de texto rico.
3. Digite ao menos **dois caracteres** para iniciar a requisição de arquivos e pastas após a pausa. O dosya espera 250 milissegundos depois que você para de digitar.
4. Leia os títulos dos resultados: **Arquivos e pastas**, **Ir para**, **Integrações** e **Ajuda**. Um destino com correspondência forte pode aparecer primeiro como resultado já selecionado.
5. Use Seta para baixo ou Seta para cima e pressione Enter, ou escolha uma linha com o ponteiro. Escolha **Ver tudo** ao lado de Arquivos ou Ajuda quando a lista curta não bastar.
6. Confira destino, espaço de trabalho, pasta ou endereço da central de ajuda após navegar. Pressione **Escape** para fechar a lista sem abrir um resultado.

## Comportamento dos resultados

A lista compacta mostra até cinco arquivos e três pastas correspondentes. **Ver tudo** ao lado de Arquivos abre a página de pesquisa completa com a mesma consulta. Resultados de Ajuda abrem help.dosya.dev em outra aba do navegador. **Ver tudo** ao lado de Ajuda abre a lista completa de resultados na central de ajuda.

Com a consulta vazia, o campo mostra destinos recentes que não são de ajuda, para o usuário conectado e o espaço de trabalho ativo. Ao escolher um arquivo, uma pasta, uma configuração ou uma integração, você registra esse destino como recente. Artigos de ajuda não entram nessa lista.

Sem linha selecionada, Enter abre `/search` com a consulta. Se uma correspondência forte estiver pré-selecionada, Enter abre esse resultado. As setas passam da última linha à primeira e vice-versa.

Trocar de espaço de trabalho limpa a consulta, fecha o menu, remove resultados antigos de arquivos e invalida requisições em andamento. Isso impede que uma resposta atrasada do espaço de trabalho anterior apareça no novo.

## Resultado esperado

O atalho foca a pesquisa global, a lista separa resultados por finalidade e o resultado escolhido abre no espaço de trabalho correto ou na aba externa da central de ajuda.

## Solução de problemas

**Não aparecem arquivos com um caractere.** Continue até a consulta ter dois caracteres. Destinos estáticos podem aparecer antes, mas a API de arquivos não é chamada abaixo desse limite.

**O atalho não abre a pesquisa ao editar texto.** Command-K e Ctrl-K são usados pelo editor de texto rico para inserir links. Clique fora do editor ou selecione o campo do cabeçalho diretamente.

**A mensagem diz “Não foi possível buscar arquivos”**. Configurações, integrações e ajuda carregada localmente ainda podem aparecer. Confira a conexão e tente de novo. Use a pesquisa completa de arquivos se a requisição do espaço de trabalho continuar falhando.

**Um arquivo conhecido está ausente.** Confirme primeiro o espaço de trabalho. Os resultados globais de arquivos respeitam regras de participação e visibilidade e não reúnem conteúdo privado de todos os espaços de trabalho.

**Enter abriu uma página em vez da pesquisa completa.** Um resultado forte já estava selecionado. Pressione Seta para baixo para outra linha, clique em **Ver tudo** ou refine a consulta.

## Guias relacionados

- [Pesquise arquivos no espaço de trabalho correto](/files/search-files)
- [Pesquise o nome exato de um arquivo](/files/search-exact-file-name)
- [Oriente-se no app web](/account/navigate-web-app)
- [Edite uma imagem no app web](/files/edit-image)
