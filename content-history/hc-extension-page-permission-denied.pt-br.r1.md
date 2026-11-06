---
{
  "articleId": "hc-extension-page-permission-denied",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva uma permissão de página negada",
  "summary": "Diferencie uma página incompatível de hosts de imagem bloqueados. Confira cada origem no aviso de permissão e repita com segurança a tentativa nas linhas correspondentes com falha.",
  "category": "extension",
  "articleSlug": "extension-page-permission-denied",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/extension/src/lib/permissions.ts, apps/extension/src/lib/capture/capture.ts, apps/extension/src/entrypoints/page.content.ts, apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx, apps/extension/src/entrypoints/background.ts, apps/extension/wxt.config.ts. O comportamento de “Resolva uma permissão de página negada” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "extensão permissão de página negada",
    "soluções de problemas da extensão do navegador",
    "ajuda do dosya",
    "envio de arquivo pelo navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "04326dc9061845992692949a72280339dd169a5510dbbe2bad4d57259afeb918"
}
---
Uma falha na captura da página e o acesso bloqueado à imagem são situações diferentes. Só o fluxo de imagem HTTP ou HTTPS bloqueada oferece uma solicitação de permissão da origem.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" alt="Quatro painéis: ler a falha, conferir cada host bloqueado no aviso, permitir essa lista completa de hosts e verificar as imagens tentadas de novo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Diferencie páginas incompatíveis de imagens bloqueadas. Confira a lista completa de hosts antes de o popup solicitar juntas todas as origens HTTP exibidas. <a class="workflow-map-full" href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Leia a linha com falha ou a notificação. **This page cannot be captured** indica que o navegador ou a página interna atual não pode fornecer conteúdo à extensão.
2. Para essa mensagem de página restrita, vá a uma página HTTP ou HTTPS comum, se adequado. Mudar o acesso geral a sites não permite capturar páginas internas do navegador.
3. Se salvar uma imagem pelo botão direito for bloqueado, reabra o popup e encontre **A site blocked saving an image. Allow dosya to read images from `<hosts>`?** O aviso pode listar vários hosts armazenados separados por vírgula.
4. Confirme que cada host exibido pertence a uma imagem que pretendia salvar. **Allow** solicita todas as origens indicadas no aviso em uma única operação de permissão do navegador. **Not now** dispensa a lista completa armazenada e mantém as linhas com falha.
5. Após conceder a permissão, deixe a extensão tentar de novo as linhas bloqueadas cujas origens de imagem correspondam à lista aprovada. Não recarregue a página nem libere todos os sites manualmente, a menos que o navegador exija isso expressamente para recuperar o acesso.
6. Abra a linha concluída resultante e confira a imagem esperada. Uma URL `data:`, `blob:` ou de extensão não recebe essa solicitação de permissão de origem HTTP.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Tela de autorização da extensão dosya com recursos de salvamento e ações da conta excluídas." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>A autorização da conta é separada da permissão opcional da origem do site, solicitada após uma busca de imagem bloqueada. <a href="/screenshots/extension-consent-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A permissão para as origens HTTP(S) exibidas só é solicitada após você selecionar **Allow**. A tentativa pode ser repetida nas linhas correspondentes. Uma página incompatível do navegador continua identificada por **This page cannot be captured**.

A extensão instalada já tem `activeTab`, scripting e acesso aos hosts da API e do app do dosya. O acesso opcional a todos os sites não é solicitado na instalação.

## Guias relacionados

- [Reconecte a extensão do navegador](/extension/extension-reconnect)
- [Confira as permissões da extensão](/extension/extension-permissions)
