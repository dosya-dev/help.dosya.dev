---
{
  "articleId": "hc-lightroom-client-selection-collections",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira coleções de seleções por cliente no Lightroom",
  "summary": "Confira a coleção exata de cada cliente criada pela sincronização do dosya, suas fotos e metadados. Entenda como sincronizações posteriores removem escolhas desatualizadas.",
  "category": "integrations",
  "articleSlug": "lightroom-client-selection-collections",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom coleções de seleções por cliente",
    "seleções dos clientes no Lightroom",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "d3287a52e3232aa8f5571fc1d63da1175d1aa1bbef1eaa7bb4fbecabd881e248"
}
---
A sincronização de seleções cria o conjunto de coleções **dosya client selections**. Nele, a extensão mantém uma coleção comum do Lightroom para cada par galeria/cliente, com nome formado pelo título da galeria e pelo nome do cliente. Cada coleção retrata exatamente as escolhas atuais: a próxima sincronização adiciona novos favoritos e remove fotos desmarcadas pelo cliente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro etapas para conferir uma coleção por cliente no Lightroom: selecione uma galeria do dosya, confira as contagens da sincronização, compare a coleção do cliente e interprete os metadados agregados das fotos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa limitando a sincronização a uma coleção publicada do dosya e termina lendo os metadados agregados separadamente da coleção por cliente. <a class="workflow-map-full" href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. No painel Publish Services, selecione a coleção publicada do dosya cujos clientes quer conferir. Isso limita a sincronização àquela galeria. Sem uma coleção ativa do dosya, o comando percorre todas as coleções publicadas do dosya no catálogo.
2. Escolha **Library → Plug-in Extras → Sync client selections from dosya**. Se o Lightroom mostrar `Connect your dosya account in File > Plug-in Manager.`, reconecte antes de tentar novamente.
3. Aguarde **Client selections synced**. Leia as contagens de galerias, clientes, fotos marcadas e marcações removidas. O resumo também lista falhas de leitura de galerias e notas dos clientes.
4. Em Collections, expanda **dosya client selections** e abra `<gallery title> - <client name>`. Nomes duplicados criados na mesma execução recebem `(2)`, `(3)` e sufixos seguintes.
5. Compare as fotos com as escolhas atuais daquele cliente na galeria. A extensão usa primeiro os IDs de arquivos remotos publicados. Como alternativa, usa o UUID da foto original do Lightroom, quando disponível.
6. Confira **Selected by (dosya)**, **Selection status (dosya)** e **dosya gallery**. São campos agregados por foto: o status é `submitted` se qualquer cliente que a selecionou enviou a seleção, e `in progress` somente se nenhum enviou. Use a coleção por cliente quando precisar interpretar separadamente seleções de vários clientes.

**Comportamento do catálogo.** A extensão atualiza metadados e coleções em uma única gravação no catálogo, com tempo limite de 10 segundos. Se mostrar `Lightroom's catalog is busy, so the client selections were not written. Try again in a moment.`, encerre outra tarefa que grave no catálogo e execute o comando de novo. Não confie em uma atualização parcial da coleção.

**Marcações opcionais.** **Set the Pick flag** e **Set color label** são opções do serviço de publicação. Podem adicionar uma marcação Pick e um rótulo de cor Red, Yellow, Green, Blue ou Purple durante a sincronização. Desativá-las depois não desfaz as marcações já gravadas.

## Resultado esperado

A coleção do cliente selecionado contém exatamente as fotos retornadas atualmente para aquele par galeria/cliente, sem favoritos desatualizados. Cada foto selecionada lista os clientes que a escolheram e suas galerias, com um status de envio agregado.

## Guias relacionados

- [Ative favoritos dos clientes](/integrations/lightroom-enable-client-favourites)
- [Publique uma galeria do Lightroom](/integrations/lightroom-publish-gallery)
