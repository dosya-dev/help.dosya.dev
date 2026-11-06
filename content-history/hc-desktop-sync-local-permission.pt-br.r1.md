---
{
  "articleId": "hc-desktop-sync-local-permission",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrija um erro de permissão local na sincronização",
  "summary": "Distinga uma autorização de acesso à pasta perdida no macOS de um arquivo ilegível, restaure o acesso necessário e confira se o caminho corrigido no computador volta a sincronizar.",
  "category": "desktop",
  "articleSlug": "desktop-sync-local-permission",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código verificado localmente em 2026-10-15 em apps/desktop/src/main/sync/bookmarks.ts, apps/desktop/src/main/sync/index.ts e apps/desktop/src/renderer/pages/SyncPage.tsx. A recuperação de permissão do macOS não foi testada novamente em produção.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "computador sincronização permissão local",
    "computador detalhes de falha de sincronização",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "e2f5c538ac8bd670a9bf1017e560d3b55c4ec4304c25602e116cc3260c6e2bc8"
}
---
Um problema de autorização de acesso à pasta do macOS tem recuperação diferente de um arquivo bloqueado ou ilegível. Leia o status da vinculação e a mensagem do item com falha antes de mudar permissões do sistema operacional.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para recuperar acesso local: distinguir permissão do par de falhas por arquivo, refazer seleção para renovar a autorização perdida, usar Retry do par após corrigir e conferir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Siga o status exato, corrija todas as causas listadas e use **Repetir** no par. Confira o arquivo no destino. <a class="workflow-map-full" href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Uma instalação com isolamento de segurança no macOS pode mostrar **Precisa de permissão** com **O macOS precisa de acesso a esta pasta novamente.** A ação é **Reescolher pasta**. Falhas comuns de acesso aparecem em **N arquivos não sincronizados**, com caminho local, erro e estado de nova tentativa na linha.

Feche editores, apps de mídia, ferramentas de backup ou verificadores de segurança que possam estar mantendo o item aberto. Não conceda acesso amplo ao disco antes de identificar o caminho específico e a recusa do sistema operacional.

## Etapas

1. Abra **Sincronização** e veja se a vinculação mostra **Precisa de permissão** ou se um único arquivo aparece na lista de arquivos com falha.
2. Para **Precisa de permissão**, selecione **Reescolher pasta** e autorize a pasta original ou seu novo local, caso tenha sido movida ou renomeada.
3. Para um item de sincronização ilegível, feche o processo que o mantém aberto e restaure o acesso de leitura ou gravação do app para o usuário conectado ao sistema operacional.
4. Reabra a vinculação e confirme que a raiz local exibida é o caminho desejado antes de deixar as transferências continuarem.
5. Leia o estado **nova tentativa** ou **Não tentará** de cada linha, corrija todas as causas listadas e selecione o único controle **Repetir** da vinculação para reiniciar e tentar todos os erros listados novamente.
6. Confira se a vinculação sai de **Precisa de permissão** ou se a linha com falha desaparece. Depois, confira o arquivo no destino.

Fora do fluxo do marcador de acesso à pasta do macOS, uma raiz inacessível pode aparecer como **Pasta de sincronização não encontrada: <path>**. Confirme que a unidade está montada e a pasta existe antes de recriar uma vinculação.

## Resultado esperado

O processo do app para computador volta a ler ou gravar no caminho selecionado. A sincronização retoma com a vinculação original, e o item antes bloqueado chega ao destino desejado.

Os caminhos de transferência não classificam toda falha de acesso da mesma forma. Os fluxos de arquivos grandes e de monitoramento em tempo real podem marcar mensagens com `permission` ou `EPERM` como permanentes. Outros usam um classificador mais restrito de erros de envio. Vale o rótulo **nova tentativa** ou **Não tentará** da linha. Após corrigir, **Repetir** na vinculação reinicia até as linhas permanentes listadas.

## Guias relacionados

- [Diagnostique problemas de sincronização](/desktop/sync-issues)
- [Resolva conflitos](/desktop/sync-conflicts)
