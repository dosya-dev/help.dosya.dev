---
{
  "articleId": "hc-lightroom-connection-code-expired",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrija um código de conexão do Lightroom expirado",
  "summary": "Substitua a requisição de aprovação do Lightroom expirada por um novo código válido por dez minutos, aprove uma vez e confira a nova conexão com o espaço de trabalho.",
  "category": "integrations",
  "articleSlug": "lightroom-connection-code-expired",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/api/src/lib/lightroom/connect.ts, apps/api/src/pages/api/lightroom/connect/poll.ts e apps/web/src/pages/connect/lightroom.tsx em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "código de conexão do Lightroom expirado",
    "resolver problemas de conexão e publicação no Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "2a1d888e83da4c5690a8d44eab3a99736dd346805f908f6cbd30ff8dc4d3e128"
}
---
Cada requisição de conexão do Lightroom expira após 600 segundos. Uma requisição expirada, negada ou já consumida fica encerrada. A extensão não pode prorrogá-la, e o navegador orienta você a recomeçar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para corrigir um código de conexão do Lightroom expirado: feche a requisição expirada, pois o código antigo não pode mais ser usado. Compare o código novo do navegador e ignore abas de aprovação anteriores. Aguarde Connected to dosya e não reutilize requisições consumidas. Execute Check connection após aprovar e confirme a nova credencial do espaço de trabalho." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Feche a requisição expirada, pois seu código antigo não pode mais ser usado.” e termina com “Execute Check connection após aprovar e confirme a nova credencial do espaço de trabalho.” <a class="workflow-map-full" href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Feche a janela de progresso com falha quando o Lightroom informar `The connection request expired. Start again.` Uma aba antiga do navegador pode mostrar **Esta solicitação expirou.**
2. Volte a **File → Plug-in Manager → dosya.dev** e escolha **Connect...** para criar outro token de requisição e um código de oito caracteres.
3. Aguarde a nova aba do navegador e confira se o código corresponde ao da nova janela do Lightroom. Não aprove na aba anterior, mesmo que ainda esteja aberta.
4. Escolha o valor pretendido em **Publicar galerias no espaço de trabalho** e selecione **Permitir** antes de terminar o novo prazo de 10 minutos.
5. Mantenha a consulta periódica do Lightroom até aparecer **Connected to dosya**. `This connection request was already used. Start again.` significa que outra consulta já consumiu essa requisição.
6. Execute **Check connection** e confira o usuário e o espaço de trabalho. Se a aprovação falhar pelo limite de chaves de API, revogue uma chave sem uso em **Settings > API keys** e crie outra requisição.

**Outras mensagens de encerramento.** `The connection was declined in the browser.` aparece após **Negar**. `Canceled.` significa que a janela de progresso do Lightroom foi cancelada. Nenhum desses resultados salva uma chave utilizável.

**Falhas temporárias.** Um erro de rede ou servidor durante a consulta periódica não descarta a requisição imediatamente. As consultas continuam até o prazo final. Clicar repetidamente em **Connect...** cria mais requisições ativas e facilita a aprovação do código errado.

## Resultado esperado

Só a nova requisição é aprovada e consumida, o Lightroom salva a chave emitida, e **Check connection** informa o espaço de trabalho escolhido sem erro de validade.

## Guias relacionados

- [Conecte o Lightroom](/integrations/lightroom-connect-catalog)
- [Publique uma galeria do Lightroom](/integrations/lightroom-publish-gallery)
