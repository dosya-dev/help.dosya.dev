---
{
  "articleId": "hc-notifications-narrow-event-groups",
  "locale": "pt-br",
  "revision": 1,
  "title": "Limite os grupos de eventos de notificações opcionais",
  "summary": "Limite os 14 grupos de notificações e dois alertas de arquivos que exigem ativação explícita. Preserve mensagens obrigatórias e entenda os padrões de entrega por canal.",
  "category": "account",
  "articleSlug": "notifications-narrow-event-groups",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 com apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/prefs.ts, apps/mobile/app/notification-settings.tsx e testes de preferências de grupos. As preferências em produção não mudaram.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "limitar grupos de eventos de notificações",
    "diagnóstico de entrega de notificações",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "94634b7e5f161ee4a9608607819a090fa57ef1d6ab8c18984c29b7a5cf2f90dc"
}
---
O servidor do dosya define **14** grupos de eventos para celular, web e computador mostrarem as mesmas escolhas: Security and sign-in, Account, Team and permissions, Billing and storage, File activity, Share links, File requests, Comments, Sync and backup, Imports and transfers, Integrations and API, Support and legal, Product updates e System.

<figure class="help-screenshot"><a href="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho dos grupos: 14 assuntos definidos pelo servidor, exceções obrigatórias e duas opções internas de File activity." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Os grupos principais silenciam os eventos opcionais internos. As entradas obrigatórias do catálogo continuam indicadas. <a href="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra as configurações de notificação e role até **Notificações sobre**.
2. Desative o grupo amplo que gera mensagens opcionais indesejadas. Desativar o grupo silencia todos os seus controles opcionais internos.
3. Em **File activity**, configure as opções mais específicas **Uploads to your workspace** e **Daily activity summary**, se aparecerem. As duas vêm desativadas e exigem ativação separada.
4. Leia as notas de envio obrigatório antes de concluir que o grupo está silenciado. Entradas obrigatórias ignoram o controle do grupo.
5. Reabra as configurações para confirmar o valor efetivo do servidor e teste um evento do grupo alterado.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Notificações no perfil do dosya: grupos de eventos definidos pelo servidor e alertas de arquivos que exigem adesão." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Leia as descrições dos grupos e as notas de envio obrigatório antes de silenciar assuntos opcionais. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Uploads to your workspace** gera um resumo por pasta a cada hora quando outras pessoas adicionam arquivos. **Daily activity summary** conta pela manhã as renomeações e movimentações de ontem. Desativar File activity bloqueia esses avisos mesmo com o controle interno ativo. Reativar o grupo não ativa as opções automaticamente.

Escolhas de grupos salvas substituem os padrões por canal dos tipos comuns. Os controles gerais dos canais ainda decidem se um evento permitido usa o app, e-mail ou push. O e-mail obrigatório continua sendo a exceção informada.

## Resultado esperado

Só os eventos opcionais do grupo silenciado param. Os outros grupos mantêm seus valores. Os estados das opções internas de arquivos são exibidos corretamente, e os avisos obrigatórios continuam identificados pela nota do servidor.

## Solução de problemas

**Um controle interno está indisponível.** O grupo principal está desativado. Ative o grupo antes de mudar a opção mais específica.

**Envios não avisam mesmo com File activity ativo.** Ative **Uploads to your workspace**. Ativar o grupo não ativa esse tipo de notificação, que vem desativado por padrão.

**Um aviso obrigatório ainda chegou.** Isso é esperado para uma entrada obrigatória do catálogo. Use a nota do grupo e o guia de canais de entrega para entender qual meio pode ser desativado.

## Guias relacionados

- [Ajuste os assuntos individuais das notificações](/account/notification-preferences)
- [Confira a entrega de grupos silenciados](/troubleshooting/notifications)
