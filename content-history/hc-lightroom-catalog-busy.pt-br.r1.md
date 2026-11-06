---
{
  "articleId": "hc-lightroom-catalog-busy",
  "locale": "pt-br",
  "revision": 1,
  "title": "Tente de novo quando o catálogo do Lightroom estiver ocupado",
  "summary": "Retome a gravação no catálogo do Lightroom quando ele deixar de estar ocupado, sem repetir envios concluídos nem perder as atualizações locais adiadas pela extensão.",
  "category": "integrations",
  "articleSlug": "lightroom-catalog-busy",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código-fonte em 2026-10-14 em apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua e apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua. O comportamento em produção de “Tente de novo quando o catálogo do Lightroom estiver ocupado” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "catálogo do Lightroom ocupado",
    "resolver problemas de conexão e publicação no Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "e81253f8bc85dde325561b6272e54ae8e21c4b7007ee938a58dd54491d61020c"
}
---
“Catálogo ocupado” significa que o Lightroom Classic recusou um bloco de acesso de gravação com tempo limite. Isso pode afetar a sincronização de seleções dos clientes ou a marcação de fotos já enviadas para republicação. Não significa necessariamente que o envio pela rede falhou.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para tentar de novo com o catálogo do Lightroom ocupado: leia a mensagem completa e identifique a operação adiada. Termine a tarefa do Lightroom que mantém o acesso de gravação. Repita a sincronização das seleções e busque as escolhas atuais da galeria. Confira as marcações ou o registro na galeria e confirme que a fila esvazia." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Leia a mensagem completa de catálogo ocupado e identifique a operação adiada.” e termina com “Confira as marcações ou o registro na galeria e confirme que a fila esvazia.” <a class="workflow-map-full" href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Leia toda a mensagem de catálogo ocupado do Lightroom. Veja se as seleções dos clientes não foram gravadas ou se as fotos enviadas não foram marcadas para republicação.
2. Termine outra operação do Lightroom que possa manter o acesso de gravação no catálogo, como salvar metadados, importar, publicar ou executar outra extensão.
3. Aguarde um momento sem fechar o catálogo e selecione a mesma coleção do dosya ou o contexto de comando da operação que falhou.
4. Para sincronizar seleções, execute **Sync client selections from dosya** de novo. A extensão busca novamente as seleções da galeria antes de uma nova gravação no catálogo.
5. Para um aviso de publicação, confira **Modified Photos to Re-Publish** e **New Photos to Publish** e escolha **Publish** mais uma vez, conforme a mensagem.
6. Confira a atualização adiada no catálogo: as marcações dos clientes aparecem ou as fotos enviadas são registradas na galeria e saem da fila de republicação.

O erro exato da sincronização é **Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.** A publicação pode avisar que arquivos enviados não foram marcados para republicação. Esses dados podem já existir no dosya, então excluir ou reenviar manualmente pode causar confusão. Repita o comando do Lightroom indicado.

## Resultado esperado

A gravação adiada no catálogo termina quando o conflito de acesso termina. Os campos e as coleções com as seleções sincronizadas dos clientes refletem o servidor, ou a próxima publicação registra as fotos já enviadas e limpa o estado de republicação.

## Guias relacionados

- [Conecte o Lightroom](/integrations/lightroom-connect-catalog)
- [Publique uma galeria do Lightroom](/integrations/lightroom-publish-gallery)
