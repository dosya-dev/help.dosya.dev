---
{
  "articleId": "hc-notification-preferences",
  "locale": "pt-br",
  "revision": 1,
  "title": "Configure as preferências de notificação",
  "summary": "Controle grupos e canais de notificação da conta, entenda os avisos sempre ativos e confirme que cada controle salva sua escolha para toda a conta.",
  "category": "account",
  "articleSlug": "notification-preferences",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado em 2026-10-14 com apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/logic.ts e apps/api/src/lib/notifications/query.ts. A revisão usou evidências do repositório local. Nenhuma preferência em produção foi alterada e nenhuma notificação foi enviada.",
  "related": [
    "hc-email-notifications",
    "hc-contact-support"
  ],
  "keywords": [
    "configurações de notificação",
    "alertas",
    "notificações da conta",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "28b37716399e7179e9785f49dcef277857abc5876f0337a4f329685d3e0738ba"
}
---
As configurações de notificação pertencem à sua conta do dosya e cobrem eventos de todos os seus espaços de trabalho. Não exigem plano pago nem função no espaço de trabalho. Três controles de canais definem os meios de entrega. Catorze grupos de eventos decidem quais eventos compatíveis podem passar por eles.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho das notificações da conta com controles de canais, grupos de eventos e evento de teste salvo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha o meio de entrega na linha de canais e limite os alertas da conta pelos grupos de eventos abaixo. <a class="workflow-map-full" href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de mudar algo

Abra `/profile/notifications` conectado à conta que quer atualizar. Aguarde a lista de grupos carregar antes de usar um controle. A página não tem botão **Salvar**: cada controle salva sua própria preferência da conta imediatamente.

Os controles de **Canais de notificação** têm estes efeitos:

- **No app** controla se entradas pessoais e avisos gerais elegíveis aparecem no sino e na caixa de notificações.
- **E-mail** é o controle geral de e-mail da conta. E-mails obrigatórios ainda podem ser enviados, pois o serviço de entrega considera esses avisos sempre necessários.
- **Notificações push do navegador** controla a entrega a navegadores web registrados. Desativá-lo não exclui o registro de push existente no navegador.

O evento também precisa ser permitido por sua entrada no catálogo e seu grupo. **Sempre ativo** indica que o grupo inteiro não pode ser desativado. A nota “Some messages in this group are always sent and cannot be switched off.” indica que eventos comuns seguem o controle, mas os obrigatórios ignoram a escolha do grupo. As regras de canal ainda valem para mensagens obrigatórias no app e por push. O e-mail obrigatório é a exceção documentada.

## Passos

1. Acesse **Perfil → Notificações** e confira a identidade da conta na área de perfil.
2. Em **Canais de notificação**, deixe cada meio ativado só se quiser receber ali os eventos elegíveis.
3. Confira os grupos de eventos. Desative um grupo se não quiser seus eventos opcionais.
4. Se **File activity** estiver ativo, configure separadamente suas opções **Uploads to your workspace** e **Daily activity summary**. Elas vêm desativadas até você optar por ativá-las.
5. Após cada clique, aguarde a requisição terminar. Se for salva, a escolha permanece como você a deixou.
6. Recarregue a página e confirme que os estados escolhidos voltam do servidor.
7. Crie um evento inofensivo de um grupo ativo, como um comentário de teste em arquivo sem dados sensíveis. Confira só os canais compatíveis com esse evento.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Painel de perfil do dosya para verificar a qual conta pertencem as escolhas de notificação." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confirme a conta conectada antes de editar preferências que a acompanham por todos os seus espaços de trabalho. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Se um controle voltar ao estado anterior

A interface mostra a mudança antes da confirmação do servidor. Se ele se recusar a salvar um grupo, o controle volta ao valor anterior e mostra **Erro ao salvar** com o erro do servidor ou “Não foi possível salvar sua preferência de notificação.” Uma falha ao mudar o canal usa o mesmo título com “Não foi possível salvar sua preferência de canal.” Restabeleça a conexão, tente esse controle de novo e recarregue para confirmar o valor no servidor.

Mudar essas configurações não exclui o histórico da caixa de entrada nem revoga a permissão do navegador. Você pode reverter cada escolha na mesma página.

## Resultado esperado

Recarregar **Perfil → Notificações** mostra os estados salvos dos canais e grupos. Um evento controlado e elegível é entregue apenas pelos meios permitidos e ativos. A página continua identificando as mensagens obrigatórias que não podem ser silenciadas pelo grupo.

## Guias relacionados

- [Gerencie as notificações por e-mail](/account/email-notifications)
- [Ative as notificações push do navegador](/account/notifications-enable-browser-push)
- [Contate o suporte](/troubleshooting/contact-support)
