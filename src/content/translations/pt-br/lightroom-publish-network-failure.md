---
{
  "articleId": "hc-lightroom-publish-network-failure",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva falhas de rede na publicação do Lightroom",
  "summary": "Recupere a publicação do Lightroom após uma interrupção causada por três falhas de rede seguidas, preserve os envios concluídos e tente de novo só as fotos na fila, com segurança.",
  "category": "integrations",
  "articleSlug": "lightroom-publish-network-failure",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua e apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "falha de rede na publicação do Lightroom",
    "resolver problemas de conexão e publicação no Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "9282ff9b5d4aef1bf67d4e0010647f193be3c8ecb82c614ddbfdfbee0bf76478"
}
---
O processo de publicação conta falhas consecutivas classificadas como erros de rede. Um envio bem-sucedido zera a contagem. Três falhas de rede seguidas interrompem o lote para evitar que cada foto restante repita as mesmas tentativas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-publish-network-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-network-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-network-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-publish-network-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-publish-network-failure-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para resolver falhas de rede na publicação do Lightroom: anote contagens de publicadas, com falha e sem tentativa e os motivos exatos. Mantenha fotos concluídas publicadas, sem remover e adicionar de novo. Inspecione as duas filas e identifique fotos com falha e sem tentativa. Publique após a recuperação e reduza envios simultâneos se a instabilidade continuar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Anote contagens de publicadas, com falha e sem tentativa e os motivos exatos.” e termina com “Publique após a recuperação e reduza envios simultâneos se a instabilidade continuar.” <a class="workflow-map-full" href="/screenshots/lightroom-publish-network-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-network-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-network-failure-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Leia a janela final e anote `Published N, failed N, not attempted N.` e os motivos de falha agrupados antes de fechar a janela.
2. Procure `dosya could not be reached for 3 photos in a row, so the rest were not attempted. Check your connection, then publish again.` Essa mensagem identifica a interrupção intencional do lote.
3. Mantenha as fotos concluídas na coleção publicada. Não remova e adicione de novo. As imagens concluídas já têm IDs de arquivos remotos e continuam publicadas.
4. Restabeleça o acesso à internet, DNS, TLS ou ao proxy e use **File → Plug-in Manager → dosya.dev → Check connection** para conferir se a chave salva ainda funciona.
5. Reabra a coleção e confira **Modified Photos to Re-Publish** e **New Photos to Publish**. Essas filas guardam fotos com falha ou sem tentativa da execução parcial.
6. Clique em **Publish** de novo e confira as novas contagens. Se a instabilidade continuar, reduza **Uploads at once** para um valor mais próximo de 1 nas configurações do serviço antes de tentar outra vez.

**Outros tipos de interrupção.** Falhas de autenticação ou conexão, problemas de cota e certas condições de limite de requisições ou servidor podem interromper o lote imediatamente, sem esperar três falhas de rede. Use o texto exato da mensagem agrupada. Reconectar não corrige uma recusa de cota.

**Intenção idempotente.** O envio usa IDs remotos estáveis e chaves de idempotência. Tentar novamente os itens na fila do Lightroom é mais seguro que enviar manualmente arquivos gerados, pois o vínculo de publicação pode criar uma versão do arquivo correto e restaurar o registro na galeria.

## Resultado esperado

Após a conexão voltar ao normal, as fotos concluídas continuam publicadas e só o trabalho na fila é retomado. A execução final explica todos os itens com falha ou sem tentativa.

## Guias relacionados

- [Conecte o Lightroom](/integrations/lightroom-connect-catalog)
- [Publique uma galeria do Lightroom](/integrations/lightroom-publish-gallery)
