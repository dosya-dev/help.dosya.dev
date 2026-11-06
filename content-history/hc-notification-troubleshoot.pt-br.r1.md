---
{
  "articleId": "hc-notification-troubleshoot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Investigue notificações do dosya que não chegaram",
  "summary": "Investigue o alerta: confira se o evento gera notificação para você, as configurações de grupo e canal, a permissão do navegador, a entrega de e-mail e a caixa do app.",
  "category": "troubleshooting",
  "articleSlug": "notifications",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14 com base em apps/web/src/pages/profile/notifications.tsx; apps/web/src/lib/web-push.ts; apps/web/src/pages/notifications.tsx; apps/api/src/pages/api/me/notifications.ts; apps/api/src/pages/api/notifications/index.ts; apps/api/src/lib/notifications/groups.ts; apps/api/src/lib/notifications/group-info.ts; apps/api/src/lib/notifications/logic.ts; apps/api/src/lib/notifications/query.ts. Nenhum e-mail ou push foi entregue ao vivo. Só evidências do repositório local, sem requisição em produção.",
  "related": [
    "hc-notification-preferences",
    "hc-email-notifications",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "notificação do dosya não chegou",
    "push do navegador não funciona",
    "alerta por e-mail não recebido",
    "caixa de notificações vazia"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5d18c3dac643b26cb2618d6b441c5843c23fdb16a92556810f09e5381872225"
}
---
Uma notificação pode parar em quatro pontos: o dosya pode não gerar o evento para sua conta, o grupo pode estar silenciado, o canal pode estar desligado ou o navegador/provedor de e-mail pode bloquear a entrega final. Investigue um evento esperado e um canal por vez para outra mudança não esconder a causa original.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/notifications-workflow-map-2026-10-14.webp" alt="Diagnóstico de um alerta ausente do dosya: confirmar evento, conferir grupo e canal, verificar a caixa do app e testar a entrega no navegador ou por e-mail." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Siga o alerta ausente da regra do evento até o canal de entrega escolhido. A causa de uma mensagem ausente da caixa do app é diferente da causa de uma mensagem que está lá, mas não chegou por e-mail ou push. <a class="workflow-map-full" href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notifications-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

Anote o evento, o espaço de trabalho afetado, o horário aproximado e o canal desejado. Confira se entrou na conta que deve receber o alerta. As notificações do espaço seguem as regras de destinatários do evento. Ver uma ação não torna necessariamente todos os membros destinatários.

Abra **Notificações** no app e procure perto do horário do evento. A primeira página tem até 30 itens. **Carregar mais** acrescenta páginas antigas, com máximo de 50 itens por requisição no servidor. Se o item está nessa caixa, o dosya o criou e o problema restante é de e-mail ou push. Se não está, confira grupo e configurações no app antes de mudar permissões do navegador.

## Confira os controles salvos do dosya

1. Abra **Perfil → Notificações**.
2. Em **Canais de notificação**, confira o controle principal necessário: **No app**, **E-mail** ou **Notificações push do navegador**.
3. Encontre o grupo do evento, como **Security and sign-in**, **File activity**, **Sync and backup** ou **Integrations and API**. Ative só o grupo em teste.
4. Se houver opção dentro do grupo, confira separadamente. **Uploads to your workspace** e **Daily activity summary** vêm desligados, mesmo com **File activity** ligado.
5. Saia da página, reabra **Perfil → Notificações** e confira se o controle manteve o valor.

A página salva cada opção na hora. Se a gravação for recusada, o controle volta ao valor anterior e aparece **Erro ao salvar** com **Não foi possível salvar sua preferência de notificação.** ou **Não foi possível salvar sua preferência de canal.** Restabeleça a conexão, mude só essa opção de novo e reabra a página. Clicar repetidamente não faz uma preferência não salva persistir.

Alguns grupos mostram **Sempre ativo** ou a nota **Some messages in this group are always sent and cannot be switched off.** Mensagens obrigatórias ignoram a preferência do grupo. O e-mail obrigatório também ignora o canal E-mail. Mensagens obrigatórias no app e por push ainda respeitam seus canais. Não use um aviso de segurança como teste inofensivo de entrega.

## Quando falta o push do navegador

O push exige todas estas condições: o evento permitir push, a preferência efetiva estar ligada, o canal **Notificações push do navegador** estar ativado, a permissão do navegador ter sido concedida e o navegador atual ter um registro de push.

Selecione **Ativar notificações do navegador**. O sucesso esperado é **Notificações do navegador ativadas**. Use o resultado exibido para escolher a próxima ação:

- **Permissão negada — É preciso ativar notificações nas configurações do navegador.** indica permissão bloqueada para o site. Permita notificações para a origem do app do dosya no navegador, recarregue e selecione o botão de novo.
- **Sem suporte — Este navegador não aceita notificações push.** indica que esse contexto não tem service worker ou PushManager exigidos pelo dosya. Teste um perfil de navegador compatível, sem modo privado.
- O registro bem-sucedido vale para esse perfil. Outro navegador ou dispositivo precisa de permissão e registro próprios.

Um modo de foco ou uma política do sistema operacional ainda pode ocultar o aviso push após a aceitação pelo navegador. Confira primeiro a permissão do navegador. Depois, a lista de notificações e as configurações de foco do sistema.

## Quando falta o e-mail

Confira o e-mail da conta em **Perfil → Identidade** e se é a caixa que está consultando. Procure a mensagem pelo horário do evento e pelo remetente dosya em todas as mensagens, no spam e na quarentena, e confira os filtros da organização. Encaminhamento e gateways corporativos podem atrasar ou recusar a mensagem após o dosya enviá-la.

Se o evento aparece no app, mas não há e-mail, não repita a ação que o gerou. Guarde o horário e o título da notificação. Para e-mail opcional, confira o grupo e o canal **E-mail**. Para e-mail obrigatório, mudanças de preferência não explicam a ausência. Investigue o endereço de destino e os filtros.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Página Profile Identity do dosya para conferir qual e-mail da conta deve receber as notificações." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confira a identidade conectada antes de procurar em outra caixa ou mudar notificações da conta. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Use um evento seguro do mesmo tipo quando surgir naturalmente. Anote o horário e confira se aparece só nos canais atualmente ligados para ele. Reabra as preferências após o teste para não confundir uma mudança só visual com uma configuração confirmada pelo servidor.

Se o alerta ainda não chegar, abra um chamado privado com nome do evento, espaço de trabalho, e-mail da conta, horário local e fuso, canal esperado, versão do navegador/app e se o item aparece na caixa do app. Não inclua senhas, códigos de verificação em duas etapas, chaves de API, links privados nem conteúdo confidencial de arquivos.

## Guias relacionados

- [Defina preferências de notificação](/account/notification-preferences)
- [Gerencie notificações por e-mail](/account/email-notifications)
- [Gerencie permissões no celular](/account/mobile-permissions)
