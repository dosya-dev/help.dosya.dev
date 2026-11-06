---
{
  "articleId": "hc-cloud-import-reconnect-expired",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reconectar uma conta expirada de importação da nuvem",
  "summary": "Recupere uma conexão com o provedor recusada pelo serviço remoto, conclua um novo processo OAuth de ida e volta e confira se a mesma identidade consegue navegar de novo.",
  "category": "integrations",
  "articleSlug": "cloud-import-reconnect-expired",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/browse.ts, apps/api/src/lib/cloud-import/tokens.ts, apps/api/src/pages/api/cloud/callback/[provider].ts. O comportamento de “Reconectar uma conta expirada de importação da nuvem” em produção não foi testado. Esta revisão aguarda publicação. Rótulos dos controles de importação reconferidos pontualmente em 2026-10-22 em apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx e apps/web/src/pages/integrations/dropbox.tsx: páginas de provedores usam rótulos específicos de importação. A data lastReviewed do artigo completo não mudou.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "reconectar conta expirada da importação da nuvem",
    "operações de importação da nuvem",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "fd35f3d0f0d9c53b7f27e612cfa9e2f6ae891c4defe892f47873d7f62ae3b3d0"
}
---
O dosya só mostra o estado de reconexão quando a requisição de navegação recebe 401 com `RECONNECT_REQUIRED`. A limitação comum de requisições pelo provedor mostra uma nova tentativa automática após um prazo. Um erro temporário na listagem oferece **Repetir**. Não inicie OAuth em nenhum desses dois casos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas para reconectar uma conta expirada de importação da nuvem: confirmar This account needs to be reconnected before you can import, escolher Reconnect e iniciar nova autorização no provedor, conferir o mesmo e-mail uma única vez em Connected accounts, consultar um item conhecido e comprovar que o token atualizado funciona de ponta a ponta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Confirme This account needs to be reconnected before you can import” e termina com “Consulte um item conhecido e comprove que o token atualizado funciona de ponta a ponta”. <a class="workflow-map-full" href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Abra o seletor de importação pelo botão específico do provedor na página dele e confirme a mensagem exata **Reconecte esta conta antes de importar.**
2. Escolha **Reconectar** para iniciar o mesmo fluxo OAuth assinado usado em uma nova conexão.
3. No provedor de nuvem, selecione o e-mail da linha desatualizada no dosya e aprove o acesso de leitura.
4. Volte à página do provedor e confira se **Contas conectadas** mostra esse e-mail uma única vez. Não presuma sucesso só pelo retorno de autenticação.
5. Escolha **Importar** nessa linha e aguarde a listagem de **Início** carregar sem o aviso de reconexão.
6. Consulte um item remoto conhecido. Depois, cancele o seletor ou faça uma pequena importação para confirmar que o token atualizado funciona de ponta a ponta.

Os dados da conta são inseridos ou atualizados pela identidade estável do provedor, incluindo os tokens de acesso e de atualização renovados. Assim, reconectar a mesma conta atualiza intencionalmente a linha existente, em vez de criar uma duplicata. Outra identidade no provedor cria uma linha separada de conta conectada.

## Resultado esperado

O seletor volta a listar a raiz da conta autorizada e não mostra mais **Reconectar**. O e-mail conectado continua sendo a identidade desejada, e a consulta ou importação de teste funciona.

## Guias relacionados

- [Conectar uma conta da nuvem](/integrations/connect-cloud-account)
- [Acompanhar uma importação](/integrations/import-progress)
