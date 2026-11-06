---
{
  "articleId": "hc-notifications-delivery-channels",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolha os canais de entrega das notificações",
  "summary": "Configure separadamente a entrega no app, por e-mail e por push. Entenda o que vale para a conta e o aparelho e evite desativar todos os meios de notificação.",
  "category": "account",
  "articleSlug": "notifications-delivery-channels",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código verificado localmente em 2026-10-14 com apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/groups.ts, apps/mobile/src/notifications/push.ts, apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts e testes do filtro de entrega. A entrega em produção não foi testada.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "canais de entrega de notificações",
    "configurações de entrega de notificações",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "c349c355d196b572c4d862da583ed06119bbf9e2fa0c200b09f81c2faf3bbda7"
}
---
O dosya oferece três canais de entrega da conta: **No app**, **E-mail** e **Notificações push** no celular (**Notificações push do navegador** na web). Cada meio tem um controle geral próprio.

<figure class="help-screenshot"><a href="/screenshots/notifications-delivery-channels-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-delivery-channels-help-workflow-2026-10-14.webp" alt="Mapa de entrega no app, por e-mail, push no celular e no navegador, com suas camadas separadas de permissão." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Configure primeiro os meios de entrega da conta e depois obtenha a permissão de push no aparelho ou navegador. <a href="/screenshots/notifications-delivery-channels-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra as configurações de notificação e aguarde os valores atuais do servidor carregarem.
2. Use **No app** para controlar a visibilidade da caixa de entrada. A tela do celular avisa **Com as notificações no app desativadas, nenhuma notificação é entregue, inclusive por e-mail ou push.** O código faz menos do que o aviso diz: E-mail e push são planejados separadamente e ainda podem chegar se seus controles e o grupo permitirem.
3. Configure **E-mail** para mensagens ao endereço da conta. E-mails obrigatórios ainda podem ignorar esse controle.
4. Configure **Notificações push** no celular. O valor da conta vale para toda a lógica de entrega. Ativar também registra este aparelho após a permissão do sistema. Na web, use **Notificações push do navegador** e **Ativar notificações do navegador** para o registro de push desse navegador.
5. Recarregue a página ou tela e confirme que os controles mantêm os valores do servidor antes de testar um evento.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Perfil do dosya como referência para preferências dos canais no app, e-mail e push." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Os controles gerais de entrega são configurações da conta, mesmo quando a permissão de push pertence a um aparelho ou navegador. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Canais vêm ativados se você nunca salvou uma escolha. Os grupos de eventos definem padrões por canal: todos vêm ativos no app, mas só alguns por e-mail ou push. Uma escolha salva do grupo substitui seus padrões, com exceção das entradas obrigatórias e das duas opções de arquivos que exigem ativação explícita.

Configurações de push não substituem a permissão do sistema ou navegador. Desativar push no celular tenta cancelar o registro deste aparelho. Outro aparelho registrado ainda pode receber push da conta quando o canal voltar a ficar ativo.

## Resultado esperado

Novas notificações opcionais usam só a combinação de meios ativos permitida por seu grupo de eventos. A caixa de entrada, o e-mail e o alerta no aparelho ou navegador podem ser diferentes sem indicar arquivos duplicados ou perdidos na nuvem.

## Solução de problemas

**A caixa de entrada parou, mas e-mail ou push continuaram.** Isso corresponde ao comportamento do servidor, embora o aviso no celular diga o contrário. Reative No app para voltar a ver as entradas elegíveis.

**A permissão do navegador foi negada.** Na web, aparecem **Permissão negada** e **É preciso ativar notificações nas configurações do navegador.** Navegadores incompatíveis mostram **Sem suporte** e **Este navegador não aceita notificações push.**

**Push está ativo no celular, mas não avisa.** Confira a permissão do sistema e o registro em aparelho físico. Só salvar o canal da conta não cria um token da plataforma.

## Guias relacionados

- [Escolha os meios de entrega da conta](/account/notification-preferences)
- [Confira as notificações de segurança](/account/security-notifications)
