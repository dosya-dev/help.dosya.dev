---
{
  "articleId": "hc-desktop-system-tray",
  "locale": "pt-br",
  "revision": 1,
  "title": "Use o dosya pela bandeja do sistema",
  "summary": "Confira cada vinculação de sincronização na bandeja do dosya. Pause, retome, sincronize, abra pastas, envie arquivos ou exiba a janela e confirme o resultado no app.",
  "category": "desktop",
  "articleSlug": "desktop-system-tray",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-15: apps/desktop/src/main/tray.ts, apps/desktop/src/main/sync-status-summary.ts e seus testes. As ações da bandeja não foram verificadas novamente em versões de produção.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "computador bandeja do sistema",
    "ciclo de uso do app para computador",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "87524cc9f0a510a2cd0330c764ae97f591cb83a1a290fe5bad7e01393fea5921"
}
---
O ícone do dosya na bandeja ou na barra de menus resume todas as vinculações de sincronização configuradas. Oferece controles rápidos para o mecanismo inteiro e pastas individuais. Não seleciona um espaço de trabalho ativo nem uma sessão no computador.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" alt="Mapa em quatro etapas da bandeja do dosya: leia o resumo global, associe nome e status de uma vinculação, execute um controle de sincronização e confirme o estado no app." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use o resumo e os nomes das vinculações na bandeja para executar o controle de sincronização desejado. Depois, confirme o mesmo estado na página Sync. <a class="workflow-map-full" href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Encontre o ícone do dosya na área de notificações do Windows, na barra de menus do macOS ou na bandeja oferecida pelo ambiente Linux. Um clique abre a janela principal. O Windows também aceita clique duplo.

## Etapas

1. Abra o menu da bandeja e leia a linha desativada **Sincronização: {summary}** antes de agir.
2. Confira cada entrada **workspaceName/remoteFolderName - {status}** para identificar a vinculação que precisa de atenção.
3. Escolha **Pausar sincronização** ou **Retomar sincronização** para o mecanismo inteiro, ou selecione **Sincronizar tudo agora** para pedir uma execução imediata.
4. Use **Abrir pasta de sincronização** para abrir um caminho local vinculado, ou escolha **Enviar arquivo…** para abrir a página **Enviar** e selecionar um arquivo lá.
5. Selecione **Abrir dosya** ou clique no ícone da bandeja para trazer a janela principal à frente.
6. Abra **Sincronização** no app e confirme o mesmo status da vinculação, a contagem de arquivos com falha ou a atividade retomada.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Referência de “Usar a bandeja do sistema do dosya”: app para computador do dosya com o espaço de trabalho ativo e a navegação no computador." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Referência de “Usar a bandeja do sistema do dosya”: app para computador do dosya com o espaço de trabalho ativo e a navegação no computador. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Os estados das vinculações incluem **Em dia**, **Sincronizando…**, **Pausado**, **Erro**, **Aguardando**, **Offline**, **Precisa de atenção** e **Precisa de permissão**. O resumo global pode informar pausa para manutenção, erros, vinculações offline, pastas que precisam de atenção, arquivos em sincronização, arquivos não sincronizados, vinculações pausadas ou **Tudo em dia**. A dica de ferramenta usa `dosya - {summary}`.

O menu é reconstruído no máximo uma vez por segundo. Por isso, uma contagem que muda rápido pode ficar brevemente desatualizada em relação à página Sincronização. **Sair do dosya** encerra o cliente. Fechar ou ocultar a janela é outra ação.

## Resultado esperado

A ação solicitada na bandeja afeta a vinculação desejada ou o mecanismo global. Após a atualização, a página Sincronização confirma o mesmo estado.

Se a contagem da bandeja diferir brevemente da exibida em Sincronização, aguarde pelo menos um segundo e reabra o menu. Mudanças de status geram no máximo uma reconstrução por segundo, e a reconstrução agendada usa o estado mais recente.

## Guias relacionados

- [Instale o app para computador](/desktop/install-and-sign-in)
- [Diagnostique a sincronização no computador](/desktop/sync-issues)
