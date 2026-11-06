---
{
  "articleId": "hc-cloud-import-connect",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conectar uma conta da nuvem para importar",
  "summary": "Conecte Google Drive, OneDrive ou Dropbox pelo fluxo OAuth disponível, confira a identidade retornada e resolva os erros específicos do retorno de autenticação.",
  "category": "integrations",
  "articleSlug": "connect-cloud-account",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/cloud-connect-notice.tsx, apps/api/src/pages/api/cloud/connect/[provider].ts, apps/api/src/pages/api/cloud/callback/[provider].ts, apps/api/src/pages/api/cloud/providers.ts. O comportamento de “Conectar uma conta da nuvem para importar” em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-import-google-drive",
    "hc-import-onedrive",
    "hc-import-dropbox",
    "hc-cloud-import-disconnect"
  ],
  "keywords": [
    "conectar conta da nuvem",
    "conexão com Google Drive",
    "conexão com OneDrive",
    "conexão com Dropbox",
    "importação OAuth",
    "contas conectadas",
    "transferência de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "e79c134b45df8f4ccaa4195a007bda1f9bdb028a93b89367ea66e6dc0eff2a19"
}
---
Conecte a conta pela página de integração do dosya para o servidor criar uma requisição OAuth assinada e vinculada à sessão. O provedor concede acesso de leitura para importar. O dosya nunca pede que você cole a senha ou o token de acesso do provedor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" alt="Mapa em quatro etapas para conectar uma conta da nuvem: escolher Connect account no provedor desejado, conferir o e-mail e o acesso de leitura antes de aprovar, encontrar o mesmo e-mail em Connected accounts como confirmação salva e abrir Import nessa conta para conferir se o seletor lista um item conhecido." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Escolha Connect account para o provedor de nuvem desejado” e termina com “Abra Import nessa conta e confira se o seletor lista um item conhecido”. <a class="workflow-map-full" href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Entre no dosya pelo navegador, abra **Integrações** e escolha **Conectar conta** em um provedor configurado.
2. Na tela de consentimento do Google Drive, OneDrive ou Dropbox, confira o e-mail conectado e o acesso de leitura solicitado antes de aprovar o dosya.
3. Volte à página de configuração do provedor e encontre esse e-mail em **Contas conectadas**. A linha da conta confirma o sucesso.
4. Se a página mostrar **Connection cancelled**, **sign-in attempt expired**, **provider did not accept the sign-in** ou **failed while saving**, inicie uma nova conexão pelo dosya.
5. Escolha **Importar** ao lado da nova conta, procure um arquivo ou uma pasta sem risco para o teste e confira se o seletor consegue listar esse item.
6. Feche o seletor sem importar se era só um teste de conexão. Caso contrário, selecione o conteúdo conferido e siga o guia de importação.

Só aparecem os provedores configurados na API em uso. Os registrados são Google Drive, OneDrive e Dropbox. O estado OAuth é de uso único e vinculado à sessão conectada. A conexão pertence ao usuário do dosya e pode ser usada depois para importar para um espaço de trabalho onde ele tenha a permissão `upload_files`.

## Resultado esperado

A página do provedor tem uma linha em **Contas conectadas** com o e-mail aprovado e o tempo decorrido desde a conexão. A ação **Importar** abre a raiz remota. Os parâmetros de consulta do retorno de autenticação são removidos depois de processados pela página, para que atualizar a página não repita um aviso antigo.

## Guias relacionados

- [Importar do Google Drive](/integrations/google-drive)
- [Importar do OneDrive](/integrations/onedrive)
- [Importar do Dropbox](/integrations/dropbox)
- [Desconectar uma conta de importação da nuvem](/integrations/disconnect-cloud-account)
