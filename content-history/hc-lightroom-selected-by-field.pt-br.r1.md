---
{
  "articleId": "hc-lightroom-selected-by-field",
  "locale": "pt-br",
  "revision": 1,
  "title": "Identifique quem selecionou uma foto no Lightroom",
  "summary": "Sincronize seleções da galeria, filtre por Selected by (dosya), leia os vários nomes e o status de envio. Confirme que escolhas removidas desaparecem após uma nova sincronização.",
  "category": "integrations",
  "articleSlug": "lightroom-selected-by-field",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas localmente em 2026-10-14: apps/lightroom/dosya.lrdevplugin/DosyaMetadata.lua, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua e apps/lightroom/tests/selections_test.lua. O filtro Library do Lightroom não foi testado em um catálogo de produção. Verificação pontual do código em 2026-10-23: apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua agrega nomes e status de envio dos clientes que ainda selecionam a foto e só limpa seus metadados quando nenhum resta. Corrigida apenas a etapa de verificação ao desmarcar. Nenhum catálogo ou galeria de produção foi alterado.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom campo de quem selecionou",
    "seleções dos clientes no Lightroom",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "871ee4f863d3f2042a5cbe15b96a67bc526cc0d1ae61f82d082a45ed766734c5"
}
---
**Selected by (dosya)** é um metadado de somente leitura da extensão, gravado por **Sync client selections from dosya**. Permite busca e navegação no módulo Library do Lightroom e pode conter vários nomes de clientes ordenados e separados por vírgulas.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho em quatro etapas: sincronize uma escolha conhecida, filtre Selected by (dosya), leia o status agregado com a identificação da coleção por cliente e confirme a remoção após desmarcar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho em quatro etapas: sincronize uma escolha conhecida, filtre Selected by (dosya), leia o status agregado com a identificação da coleção por cliente e confirme a remoção após desmarcar. <a class="workflow-map-full" href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Publique a coleção com favoritos ativados, deixe o cliente selecionar fotos e escolha **Library → Plug-in Extras → Sync client selections from dosya**.
2. Aguarde **Client selections synced** e confirme que o resumo inclui as contagens esperadas de galerias e clientes.
3. No módulo **Library** do Lightroom Classic, exiba os metadados da extensão e escolha **Selected by (dosya)** no filtro de metadados ou na lista de campos pesquisáveis.
4. Selecione um valor de cliente. Uma foto escolhida por Anna e Ben é registrada como `Anna, Ben`. Use o nome exato exibido para restringir o resultado.
5. Leia **Selection status (dosya)** como um valor agregado da foto: `submitted` indica que ao menos um cliente que a selecionou enviou a seleção, e `in progress`, que nenhum enviou. Não atribua `submitted` a todos os nomes exibidos. Veja em quais coleções **dosya client selections → _gallery_ - _client_** a foto está para identificar quem a selecionou. Depois, verifique seu valor em **dosya gallery**.
6. Após um cliente desmarcar uma foto, sincronize de novo e confira se ela saiu da coleção dele. Os nomes e o status agregados da foto refletem os clientes que ainda a selecionam. Só ficam vazios quando nenhum resta.

A extensão associa os IDs de arquivos remotos às fotos publicadas. Como alternativa, usa o UUID da foto do Lightroom salvo em `source_ref`. Os nomes são os informados pelos visitantes, não identidades autenticadas de contas do dosya. As coleções por cliente preservam as escolhas individuais, embora **Selection status (dosya)** reúna todos os clientes que selecionaram a foto em um único valor agregado.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referência de “Identificar quem selecionou uma foto no Lightroom”: cartão da integração com o Lightroom Classic ilustrado com uma abertura de câmera." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Identificar quem selecionou uma foto no Lightroom”: cartão da integração com o Lightroom Classic ilustrado com uma abertura de câmera. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O filtro Library retorna as fotos que o cliente indicado seleciona atualmente. As coleções por cliente identificam cada pessoa. O status da foto indica envio se algum dos clientes que a selecionaram tiver enviado a seleção. Uma sincronização posterior remove metadados de seleções que já não existem.

Se o campo estiver vazio após uma sincronização bem-sucedida, confirme que a foto pertence à coleção publicada sincronizada. Falhas de leitura de galerias aparecem no resumo. **Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.** indica que nada foi alterado.

## Guias relacionados

- [Ative favoritos dos clientes](/integrations/lightroom-enable-client-favourites)
- [Publique uma galeria do Lightroom](/integrations/lightroom-publish-gallery)
