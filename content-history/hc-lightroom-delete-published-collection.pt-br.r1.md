---
{
  "articleId": "hc-lightroom-delete-published-collection",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entenda a exclusão de uma coleção publicada no Lightroom",
  "summary": "Exclua uma coleção publicada no Lightroom com um registro claro do que fica online. Depois, revogue ou remova os recursos do dosya separadamente, se necessário.",
  "category": "integrations",
  "articleSlug": "lightroom-delete-published-collection",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/README.md, apps/web/src/pages/shared.tsx e apps/api/src/pages/api/shares/[id]/revoke.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "excluir coleção publicada no Lightroom",
    "ciclo de vida de uma galeria do Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "96485e37cac7e9f6b8f6ad472e2c313c089afa9207d70a14e39e7231f3458bc4"
}
---
Excluir uma coleção publicada remove só o vínculo local de publicação no Lightroom. A extensão mantém intencionalmente a galeria do dosya, a pasta, os arquivos e o link de compartilhamento online para que um engano no catálogo não destrua a entrega aos clientes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para excluir uma coleção publicada no Lightroom: anote o link, confirme que a galeria fica online, revogue o link salvo em Shared by me e remova os arquivos mantidos separadamente, se necessário." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa separa a exclusão da coleção no Lightroom da revogação do link salvo em <strong>Shared → By me</strong> e da exclusão dos arquivos mantidos na nuvem. <a class="workflow-map-full" href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Antes de excluir, selecione a coleção e use **Library → Plug-in Extras → Copy gallery link**. Anote a URL, o nome da coleção e a pasta do dosya para identificar os recursos mantidos.
2. Confirme se quer apenas remover a coleção do Lightroom. Isso não revoga o acesso dos destinatários nem libera armazenamento na nuvem.
3. Exclua a coleção publicada no Lightroom. Leia **The dosya gallery stays online**, que informa que a galeria, as fotos e o link não mudaram.
4. Abra a URL salva num navegador no modo privado. Ela deve continuar disponível, sujeita à senha, à validade ou à verificação de destinatário existentes.
5. Se o acesso precisar terminar, abra **Compartilhado → Meus** no dosya, identifique a URL ou o nome da galeria salva, escolha **Revogar** e confirme a revogação irreversível. A página de integração do Lightroom só informa o status das galerias, sem a opção de revogação.
6. Se também precisar liberar armazenamento, revise e exclua ou envie à lixeira os arquivos mantidos no dosya separadamente. Revogar só o link deixa os dados da pasta no armazenamento da nuvem.

**Limite irreversível.** A exclusão no Lightroom desfaz o vínculo remoto da coleção salvo no catálogo. Recriar uma coleção de nome parecido gera um objeto local novo. Não presuma que ela adotará a galeria antiga.

**Remover fotos é diferente.** Remover uma foto de uma coleção publicada ativa faz essa foto deixar de aparecer na galeria. A configuração do serviço decide se o arquivo na nuvem fica na pasta ou vai para a lixeira recuperável do dosya. A extensão nunca o exclui permanentemente.

## Resultado esperado

A coleção do Lightroom foi removida, mas a URL do dosya anotada e os arquivos continuam disponíveis até você revogar explicitamente o link ou remover o conteúdo na nuvem pelo dosya.

## Guias relacionados

- [Publique uma galeria](/integrations/lightroom-publish-gallery)
- [Edite opções da galeria](/integrations/lightroom-edit-gallery-options)
