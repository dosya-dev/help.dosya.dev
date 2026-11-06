---
{
  "articleId": "hc-notifications-recover-browser-permission",
  "locale": "pt-br",
  "revision": 1,
  "title": "Restaure o push do navegador após negar a permissão",
  "summary": "Restaure o push do dosya no navegador: mude a permissão do site, registre o navegador de novo e confira os dois controles de entrega com segurança.",
  "category": "account",
  "articleSlug": "notifications-recover-browser-permission",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/web/src/lib/web-push.ts, apps/web/src/pages/profile/notifications.tsx e apps/api/src/pages/api/notifications/push/subscribe.ts. A entrega em produção não foi testada.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "recuperar permissão de notificações do navegador",
    "diagnóstico de entrega de notificações",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "eb67d7cbed329742ea875b1d6c88b65edf359a9bf5542d1c1b1ab44732f7bc26"
}
---
O push do navegador exige três coisas ao mesmo tempo: suporte a service workers e PushManager, permissão para o site do dosya e o canal **Notificações push do navegador** ativo no dosya. Uma recusa anterior bloqueia o pedido de permissão antes que o dosya consiga criar um registro de push.

<figure class="help-screenshot"><a href="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp" alt="Mapa de restauração do push: permissão Notifications de app.dosya.dev em Allow até Browser notifications enabled." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A sequência confere a regra Notifications por site, o canal Browser push, o botão Enable browser notifications e a confirmação de ativação. <a href="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Nas configurações do navegador para o site app.dosya.dev, mude **Notifications** de **Block** para **Allow**. Os nomes variam por navegador. Use a permissão por site, não uma configuração do sistema para todos os sites.
2. Recarregue o dosya. Abra **Perfil → Notificações** e mantenha **Notificações push do navegador** ativado em **Canais de notificação**.
3. Selecione **Ativar notificações do navegador**. Se o registro funcionar, aparece **Notificações do navegador ativadas**.
4. Se o dosya mostrar **Permissão negada — É preciso ativar notificações nas configurações do navegador.**, confira a regra do site e recarregue. **Sem suporte — Este navegador não aceita notificações push.** indica que faltam as APIs necessárias. Use e-mail ou entrega no app.
5. Gere um evento inofensivo que o catálogo de notificações envie por push. Durante o teste, mantenha disponíveis a aba e as configurações de notificação do sistema operacional.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Navegação Profile do dosya com o destino Notifications após alterar a permissão do site no navegador." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Abra Notifications na área Profile da conta conectada. Recarregue o site e registre o navegador de novo. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Mudar o canal no dosya não corrige uma recusa do navegador. Permitir o site também não ativa um canal do dosya que você desativou. Ativar de novo cria ou atualiza o registro de push do navegador para a conta conectada. Um endpoint que já pertence a outra conta é rejeitado.

## Resultado esperado

A permissão do site mostra **Allow**, **Notificações push do navegador** permanece ativado e a ação **Ativar notificações do navegador** é concluída sem erro. Um evento posterior elegível para push pode chegar ao navegador. A entrega por push não é garantida. Se o sistema operacional suprimir o aviso na tela, confirme o mesmo evento na caixa de notificações do dosya.

## Guias relacionados

- [Defina as preferências de notificação](/account/notification-preferences)
- [Resolva problemas com notificações](/troubleshooting/notifications)
