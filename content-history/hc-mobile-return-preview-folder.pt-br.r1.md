---
{
  "articleId": "hc-mobile-return-preview-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Volte da prévia no celular para a mesma pasta",
  "summary": "Use Voltar para sair da prévia no celular, confira o título da pasta ou a tela Busca e retome a navegação com segurança se não houver uma pasta no histórico.",
  "category": "files",
  "articleSlug": "mobile-return-preview-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/mobile/src/viewer/ViewerChrome.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/FileBrowser.tsx, apps/mobile/app/search.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "celular voltar prévia pasta",
    "Detalhes de navegação e busca no celular",
    "Ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "3a16da1c53949830eb75299cf5657db5f439709e727254076aebb292981c0c8b"
}
---
O controle **Voltar**, no canto superior esquerdo da prévia no celular, usa o histórico de navegação. Ele só volta à pasta se o arquivo foi aberto por ela. Se foi aberto pela **Busca**, volta à busca.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para voltar da prévia no celular: anotar o título da pasta ou a tela Search, abrir um arquivo, usar Back e conferir a rota e o espaço de trabalho restaurados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O fluxo de trabalho usa o título da pasta atual e o histórico de Back porque a lista Files no celular não exibe um caminho de navegação. <a class="workflow-map-full" href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Os controles podem sumir durante a exibição imersiva. Toque uma vez na prévia para mostrá-los e use a seta **Voltar**. Deslizar entre arquivos muda a prévia ativa, mas não cria uma nova entrada no histórico para cada arquivo.

## Etapas

1. Antes de abrir o arquivo, anote o nome do espaço de trabalho ativo e o título da pasta atual ou confirme que a tela visível é **Busca**.
2. Abra o arquivo nessa lista e, se necessário, deslize até o arquivo vizinho que deseja examinar.
3. Se os controles superiores estiverem ocultos, toque uma vez na prévia e pressione a seta **Voltar**, no canto superior esquerdo.
4. Confirme que a prévia aberta pela pasta volta a ela e a aberta pela busca volta aos resultados.
5. Ao voltar, confira o nome do espaço de trabalho antes de alterar um arquivo. A ação de voltar não serve para trocar de espaço de trabalho.
6. Se o destino estiver errado, reabra **Arquivos**, selecione o espaço de trabalho desejado e entre na pasta novamente, seguindo as pastas a partir da raiz atual de Arquivos.

A ação Voltar do Android segue o mesmo histórico de navegação. Após a lista ser atualizada, não há garantia de voltar à mesma posição de rolagem. Um link direto pode não ter uma página de pasta anterior. O FileBrowser do celular recebe dados do caminho internamente para outros recursos, mas não o exibe. Para se orientar, use o título visível da pasta e o histórico nativo de Voltar.

## Resultado esperado

Voltar fecha a prévia e mostra a rota que a abriu. O título visível da pasta ou o cabeçalho Busca confirma o destino. Um link direto segue seu histórico nativo real, sem criar uma rota de pasta.

## Guias relacionados

- [Navegar pelos arquivos no celular](/files/mobile-browse-files)
- [Trocar de conta no celular](/account/mobile-switch-account)
