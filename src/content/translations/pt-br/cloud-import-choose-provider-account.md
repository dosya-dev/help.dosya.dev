---
{
  "articleId": "hc-cloud-import-choose-provider-account",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolher a conta correta do provedor de nuvem",
  "summary": "Identifique pelo e-mail a conta exata do provedor conectado, troque de conta sem manter dados desatualizados e confirme a origem desejada antes de importar.",
  "category": "integrations",
  "articleSlug": "cloud-import-choose-provider-account",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/api/cloud-import.ts, apps/api/src/pages/api/cloud/accounts/index.ts. O comportamento de “Escolher a conta correta do provedor de nuvem” em produção não foi testado. Esta revisão aguarda publicação. Rótulos de importação reconferidos em 2026-10-22 em apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx e apps/web/src/components/cloud-import/connected-accounts-card.tsx: páginas de provedores usam rótulos específicos. Linhas de contas usam Importar. A data lastReviewed do artigo completo não mudou.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "escolher conta do provedor para importar da nuvem",
    "controles dos provedores de importação da nuvem",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "c85a235d2f45d78181b51de580f78fa9146a2bbe942fbdcfbb9fc248f68ff8ce"
}
---
O dosya guarda cada identidade vinculada do Google Drive, OneDrive ou Dropbox como uma conta separada. O seletor só mostra a escolha de e-mail quando há mais de uma conta conectada desse provedor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" alt="Fluxo em quatro etapas para escolher a conta do provedor: conferir Connected accounts e o e-mail desejado, escolher o mesmo e-mail no seletor, confirmar a volta a Home sem as seleções anteriores, iniciar a importação e conferir o e-mail na confirmação." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Confira Connected accounts e o e-mail desejado do provedor” e termina com “Inicie a importação e confira o e-mail na confirmação”. <a class="workflow-map-full" href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Abra a página de configuração do provedor e confira **Contas conectadas**. Cada linha mostra o e-mail no provedor e há quanto tempo a conta foi conectada.
2. Se disponível, use **Importar** na linha desejada. O ID dessa conta fica pré-selecionado no seletor.
3. Se usou o botão geral da página do provedor em vez de **Importar** na linha de uma conta, escolha o e-mail correspondente no seletor de contas.
4. Após trocar, confira se o caminho de navegação voltou a **Início**, a lista recarregou e a contagem de itens selecionados foi zerada, sem manter IDs de pastas de outra conta.
5. Na conta do provedor com o e-mail escolhido, procure uma pasta ou um arquivo que a identifique. Depois, selecione só as raízes que precisa importar.
6. Escolha **Importar** e confira se o aviso **Importação iniciada** mostra **De** seguido do mesmo e-mail conferido.

O nome da conta informado pelo provedor é armazenado, mas a tela de seleção usa `account_email`. Use esse e-mail para confirmar qual é a conta. As contas pertencem ao usuário, sem vínculo restrito a um espaço de trabalho. A importação grava no espaço de trabalho ativo no dosya. Trocar de conta descarta intencionalmente o caminho de navegação e as marcações anteriores.

## Resultado esperado

O e-mail de origem no aviso de início e no cartão de progresso corresponde à conta selecionada na página de integração. Os nomes remotos vêm dessa identidade, e nenhuma seleção de outra conta vinculada permanece após a troca.

## Guias relacionados

- [Conectar uma conta da nuvem](/integrations/connect-cloud-account)
- [Navegar nos arquivos do provedor](/integrations/cloud-import-browse-provider)
