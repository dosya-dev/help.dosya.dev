---
{
  "articleId": "hc-lightroom-create-published-collection",
  "locale": "pt-br",
  "revision": 1,
  "title": "Crie uma coleção publicada no Lightroom",
  "summary": "Crie uma coleção publicada do dosya com as configurações de galeria escolhidas, adicione fotos compatíveis e confirme que o Lightroom as coloca na fila da primeira publicação.",
  "category": "integrations",
  "articleSlug": "lightroom-create-published-collection",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua e apps/lightroom/README.md em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "criar coleção publicada no Lightroom",
    "publicar galerias do Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "d0e1454dc3c64e106ffee8e0aa1569e2d44dcae9c8341343db1b796fc87bb487"
}
---
Na primeira publicação, uma coleção publicada do dosya vira uma pasta na nuvem, uma galeria de clientes e um link de compartilhamento. Criar a coleção no Lightroom é uma preparação local. A galeria online só existe após executar **Publish** com sucesso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para criar uma coleção publicada no Lightroom: crie uma nova Gallery publicada a partir do padrão Client gallery. Escolha as configurações de acesso antes de publicar e defina validade de 0 a 365. Revise New Photos to Publish, a ordem e a capa pretendida. Pare antes de Publish e confira o caminho da pasta e o acesso dos clientes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Crie uma nova Gallery publicada a partir do padrão Client gallery.” e termina com “Pare antes de Publish e confira o caminho da pasta e o acesso dos clientes.” <a class="workflow-map-full" href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. No serviço **dosya.dev** configurado em Publish Services, crie uma nova **Gallery**. O nome padrão da coleção no Lightroom é **Client gallery**.
2. Dê à coleção um nome interno claro. Defina **Gallery title** só se o título para os clientes precisar ser diferente. Se ficar em branco, o título segue o nome da coleção.
3. Escolha **Let clients pick favourites**, um modo de **Downloads**, **Link expires after** de 0 a 365 dias, a remoção de metadados e uma senha, se quiser, antes da primeira publicação.
4. Adicione as fotos pretendidas do catálogo. O serviço gera apenas JPEG, usa sRGB e não publica vídeo. Itens incompatíveis não se tornam imagens válidas da galeria.
5. Confira **New Photos to Publish** e revise a ordem. A ordenação personalizada é compatível, e o primeiro item disponível se torna a capa se ainda não houver uma.
6. Pare antes de clicar em **Publish** se o caminho da pasta ou as configurações de acesso estiverem errados. Criar a coleção é reversível localmente. A próxima ação cria arquivos remotos e um link de compartilhamento.

**Correspondência de pastas.** O destino começa com **Folder in dosya**, cujo padrão é `Lightroom`, seguido pelos nomes dos conjuntos de coleções e da coleção. Caracteres inseguros do caminho são normalizados. Se a pasta pretendida já estiver associada a outra galeria, a extensão tenta sufixos baseados em identificadores.

**Diferença na exclusão.** Excluir esta coleção nova antes da primeira publicação é uma ação local. Após publicar, excluir a coleção no Lightroom deixa intencionalmente sua galeria, seus arquivos e seu link online no dosya.

## Resultado esperado

A nova Gallery aparece no serviço de publicação do dosya, com as opções escolhidas salvas e todas as fotos compatíveis adicionadas aguardando em **New Photos to Publish**, ainda sem link online.

## Guias relacionados

- [Conecte um catálogo do Lightroom](/integrations/lightroom-connect-catalog)
- [Crie um link de compartilhamento](/sharing/create-link)
