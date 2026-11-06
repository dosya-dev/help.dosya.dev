---
{
  "articleId": "hc-mobile-browse",
  "locale": "pt-br",
  "revision": 1,
  "title": "Navegue pelos arquivos do backup no celular",
  "summary": "Mude para o espaço de trabalho certo, navegue ou busque nas pastas da nuvem, carregue mais resultados e abra um item do backup sem confundi-lo com o original no celular.",
  "category": "files",
  "articleSlug": "mobile-browse-files",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado nas implementações locais em apps/mobile/src/files/FileBrowser.tsx, WorkspaceHeader.tsx, api.ts, hooks.ts e apps/mobile/app/search.tsx, com seus testes. O conteúdo em produção não foi conferido, pois esta revisão aguarda lançamento.",
  "related": [
    "hc-search-files",
    "hc-preview-files",
    "hc-switch-workspaces",
    "hc-mobile-rename-file",
    "hc-mobile-move-file"
  ],
  "keywords": [
    "navegar pelos arquivos no celular",
    "prévia de arquivo no celular",
    "fotos com backup",
    "armazenamento na nuvem",
    "backup de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "1be2e36dc837713f527bb2341c81f6e3aad1a17fead4be642198b8fc2d73ba42"
}
---
No celular, Arquivos lista o conteúdo do espaço de trabalho ativo e respeita sua participação, restrição a uma pasta, regras de visibilidade, pasta atual e filtro selecionado. Um arquivo na nuvem é independente de qualquer original ainda na fototeca do celular.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" alt="Fluxo de navegação na nuvem pelo celular: seleção do espaço de trabalho, filtros de pastas, busca, paginação e prévia." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirme o alcance do espaço de trabalho antes de filtrar, buscar ou abrir um arquivo da listagem na nuvem. <a class="workflow-map-full" href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Abra a aba **Arquivos**. Use o nome do espaço de trabalho no topo para mudar de espaço de trabalho, se o backup esperado estiver em outro.
2. Na raiz, entre em **Mobile Backup**, no nome do dispositivo, em **Camera Roll**, no ano da captura e no mês com dois dígitos. O mecanismo de backup organiza a mídia pelo mês local da captura no celular.
3. Escolha **Tudo**, **Docs**, **Imagens**, **Vídeos** ou **Oculto**. Os resultados ocultos ainda dependem das suas regras de visualização. Um filtro não revela itens que sua conta não pode ver.
4. Em **Tudo**, escolha **Mais novo**, **Mais antigo**, **Nome A-Z**, **Nome Z-A**, **Maior** ou **Menor**. Alterne entre lista e grade conforme necessário. Os filtros de mídia e documentos mantêm sua própria apresentação e não oferecem todos os controles de ordenação da lista da raiz.
5. Em **Arquivos**, puxe para baixo para atualizar após a conclusão de um envio. Rolar perto do fim carrega automaticamente a próxima página da API. A primeira página visível pode não ser a pasta inteira.
6. Toque em um arquivo para abrir o visualizador compatível. A sequência de próximo e anterior inclui os arquivos já carregados desta listagem. Carregue mais páginas antes de abrir se espera um item posterior nessa sequência.
7. Se não souber o local, pressione **Pesquisar** no cabeçalho do espaço de trabalho. Digite um nome em **Busca arquivos e pastas**, escolha **Tudo**, **Arquivos** ou **Pastas** e ordene por **Nome A-Z**, **Nome Z-A**, **Mais recentes** ou **Antigos primeiro**.

A busca e a navegação por pastas ficam no espaço de trabalho ativo. Um membro restrito a uma pasta começa na pasta de acesso restrito permitida e não pode sair dela pela navegação do celular. As permissões da função também controlam ações como **Nova pasta**, renomear, mover e enviar. Abrir um arquivo não significa ter permissão para alterá-lo.

Para Live Photos, a grade pode reunir a imagem estática e o componente de movimento em um único item visual. A lista pode mostrar o arquivo pareado abaixo dele. Essa diferença de exibição não cria nem remove objetos armazenados.

Quando uma requisição de listagem falha, Arquivos mostra **Arquivos não carregados** e **Repetir**. **Esta pasta está vazia** indica que a pasta e o filtro atuais não retornaram filhos visíveis. A busca usa **Sem retorno** quando uma consulta não vazia não encontra arquivo ou pasta visível correspondente. Confira espaço de trabalho, pasta, grafia, filtro e alcance da função antes de presumir que o backup perdeu o item.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartões de download dos apps para celular com a aba Files, o cabeçalho do espaço de trabalho, busca e visualizadores de arquivos." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Instale o app nativo adequado para navegar pelos objetos na nuvem e usar os visualizadores da sua plataforma. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Ao atualizar o espaço de trabalho e a pasta corretos, você vê o objeto do backup na nuvem, no caminho do mês da captura. Abri-lo usa o visualizador do celular sem alterar o original na fototeca nem os bytes armazenados na nuvem.

Para conferir um backup recente, compare o nome do arquivo e o destino com o status da aba **Backup**. Excluir um original do celular não remove a cópia na nuvem. Excluir ou alterar um arquivo na nuvem é outra ação, regida pelas permissões do espaço de trabalho.

## Guias relacionados

- [Busque arquivos](/files/search-files)
- [Veja prévias de arquivos](/files/preview-files)
- [Mude de espaço de trabalho](/account/switch-workspaces)
- [Renomeie um arquivo na nuvem pelo celular](/files/mobile-rename-file)
- [Mova um arquivo armazenado pelo celular](/files/mobile-move-file)
