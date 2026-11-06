---
{
  "articleId": "hc-desktop-sync-offline",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entenda o status Offline da sincronização no computador",
  "summary": "Entenda o estado Offline, a verificação de recuperação de 30 segundos e o registro de atividade que comprova a retomada de uma vinculação de pastas existente após reconectar.",
  "category": "desktop",
  "articleSlug": "desktop-sync-offline",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código verificado localmente em 2026-10-15 em apps/desktop/src/main/sync/network-errors.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/tray.ts e apps/desktop/src/main/sync-status-summary.ts. Nenhuma interrupção em produção foi provocada.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "computador sincronização Offline",
    "sincronização avançada no computador",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "a5fdeed2190ea38e44997286902711a47e64fb85632089d84a9689a82ea04949"
}
---
**Offline** significa que o mecanismo de sincronização no computador não consegue acessar o dosya agora. A vinculação de pastas é mantida, os arquivos locais ficam onde estão e o app verifica novamente se há uma sessão utilizável, sem exigir outra configuração.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" alt="Mapa de quatro etapas da sincronização Offline no computador: confirmar status e mensagem de atividade, restaurar conexão, esperar a verificação de recuperação e conferir o trabalho retomado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Reconecte o par de sincronização existente e use a atividade e o resultado do arquivo para confirmar a recuperação automática, sem recriar o par. <a class="workflow-map-full" href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Abra **Sincronização** e localize a vinculação pelo espaço de trabalho, pela pasta na nuvem e pela raiz local. A mensagem pode ser **Não foi possível conectar ao dosya.dev agora. A sincronização será retomada automaticamente quando a conexão voltar.** O resumo na bandeja mostra **Offline** quando todas as vinculações estão desconectados ou **N offline** quando só alguns são afetados.

## Etapas

1. Anote o nome da vinculação, o status atual **Offline** e a última entrada em **Atividade**.
2. Confirme que o aparelho tem acesso à internet e que firewall, VPN, portal de autenticação da rede ou proxy não bloqueiam o dosya.
3. Restaure a conexão do app para computador sem remover a vinculação, mudar suas pastas ou duplicar o mesmo trabalho local.
4. Reconecte o dosya ou tire o aparelho do repouso para solicitar uma verificação imediata da sincronização. Caso contrário, espere até 30 segundos pela verificação periódica de recuperação.
5. Aguarde até que a verificação bem-sucedida da região do espaço de trabalho devolva a sincronização ao ciclo normal de varredura e consultas.
6. Confira se uma alteração conhecida pendente chegou ao outro lado e se o status atual da vinculação voltou ao normal. A entrada anterior de perda de conexão fica em **Atividade** como histórico.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Referência de “Entender o status Offline da sincronização no computador”: visão verificada de Sync Activity do dosya no computador com estado de transferência e conexão." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Referência de “Entender o status Offline da sincronização no computador”: visão verificada de Sync Activity do dosya no computador com estado de transferência e conexão. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O registro de atividade dessa transição é **Lost the connection to dosya.dev - sync will resume by itself when it is back**. A recuperação pode passar por um estado ocioso ou de sincronização antes de **Em dia**. O rótulo não precisa mudar diretamente de **Offline** para **Em dia**.

## Resultado esperado

A vinculação existente se reconecta e retoma o trabalho na fila ou recém-detectado. Nenhuma vinculação de pastas é recriada. Uma alteração conhecida pendente fornece a comprovação final.

Uma vinculação pausada pelo usuário, limitada na frequência de requisições, bloqueada por permissão ou aguardando confirmação mantém essa condição, sem ser substituída por **Offline**. Resolva o estado exibido se a conexão já estiver normal.

## Guias relacionados

- [Diagnostique a sincronização](/desktop/sync-issues)
- [Modos de sincronização](/desktop/sync-modes)
