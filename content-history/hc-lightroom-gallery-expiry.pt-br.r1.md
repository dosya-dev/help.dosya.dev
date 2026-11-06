---
{
  "articleId": "hc-lightroom-gallery-expiry",
  "locale": "pt-br",
  "revision": 1,
  "title": "Defina a validade do link de uma galeria do Lightroom",
  "summary": "Defina a validade do link de uma galeria do Lightroom de zero a 365 dias, considere os limites do espaço de trabalho e confira a data efetiva no servidor após salvar.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-expiry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/expiry.ts e apps/api/src/lib/share/settings.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "validade de galeria do Lightroom",
    "opções de galeria do Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "70a5102f6c214d8c2fbe38e18575ab3d83ed67bc80d2610d05e1268618e9a70c"
}
---
**Link expires after** aceita um inteiro de 0 a 365. Zero pede um link que nunca expira, mas um limite do espaço de trabalho ou do plano pode substituir esse pedido por uma data anterior no servidor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para definir a validade do link de uma galeria do Lightroom: abra Edit Gallery da coleção e anote a URL de compartilhamento atual antes de alterar. Salve o valor de validade no Lightroom e atualize só se a configuração mudou. Anote a data reduzida pela política como prazo real. Confira a validade efetiva no dosya e substitua qualquer URL recriada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Abra Edit Gallery da coleção e anote a URL de compartilhamento atual antes de alterar.” e termina com “Confira a validade efetiva no dosya e substitua qualquer URL recriada.” <a class="workflow-map-full" href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Abra **Edit Gallery** da coleção do dosya pretendida e anote o link atual antes de mudar sua duração.
2. Digite um número inteiro de 1 a 365 para a duração em dias, ou 0 para pedir que o link **nunca** expire. O Lightroom limita o valor da coleção a esse intervalo.
3. Salve. Para uma galeria existente, a extensão envia o novo número relativo de dias só se ele for diferente da última configuração aplicada.
4. Leia os avisos: `dosya set the link to expire on YYYY-MM-DD instead of never (your plan's limit).` significa que o servidor substituiu o pedido de zero dias.
5. Para um prazo finito reduzido, anote a data `YYYY-MM-DD` informada em `sooner than the N days asked for (your plan's limit)` como prazo efetivo.
6. Abra ou inspecione o link no dosya e confira essa data efetiva. Após o fim da validade, a URL antiga deve parar de funcionar. Uma publicação posterior pode criar e informar um novo link.

**Contagem do prazo.** O servidor calcula a validade relativa a partir da aceitação da atualização. Salvar o mesmo número já aplicado não prorroga o link continuamente a cada alteração não relacionada na coleção.

**Recriar o link muda o endereço.** Quando um compartilhamento está ausente, revogado ou expirado, publicar pode criar outro, com a mensagem `The gallery's old link was revoked or had expired, so it has a new link: <url>`. Atualize as mensagens aos destinatários com o novo endereço.

## Resultado esperado

A galeria informa a validade efetiva permitida pela política, o link atual funciona até esse prazo e qualquer data reduzida pelo servidor é anotada a partir do aviso do Lightroom.

## Guias relacionados

- [Publique uma galeria do Lightroom](/integrations/lightroom-publish-gallery)
- [Proteja um compartilhamento com senha](/sharing/password-link)
