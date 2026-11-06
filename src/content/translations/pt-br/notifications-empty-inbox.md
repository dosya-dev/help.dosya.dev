---
{
  "articleId": "hc-notifications-empty-inbox",
  "locale": "pt-br",
  "revision": 1,
  "title": "Descubra por que a caixa de notificações está vazia",
  "summary": "Confira conta, entrega no app, dispensa de mensagens, validade, paginação e conexão para explicar uma caixa de notificações vazia antes de testar de novo.",
  "category": "account",
  "articleSlug": "notifications-empty-inbox",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com apps/mobile/app/notifications.tsx, apps/api/src/pages/api/notifications/index.ts, apps/api/src/lib/notifications/query.ts, apps/mobile/src/notifications/inbox.ts e testes da caixa de entrada e consultas. Nenhum registro de notificação em produção foi inspecionado ou dispensado.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "caixa de notificações vazia",
    "caixa de entrada de notificações",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e8609a37a140670ff37a7079b87e223f0b3af6b71db8e04941198ae362ee16f"
}
---
Uma caixa vazia pode indicar ausência de mensagens visíveis, todas as linhas dispensadas, canal **No app** desativado ou nenhuma notificação elegível para a conta atual. Isso não comprova que todos os espaços de trabalho estejam sem atividade.

<figure class="help-screenshot"><a href="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp" alt="Diagnóstico da caixa vazia: conta conectada, canal no app, escolhas de grupos, dispensa de mensagens, validade e atualização." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Um resultado vazio depende da visibilidade e do estado de entrega, não só da escolha do espaço de trabalho. <a href="/screenshots/notifications-empty-inbox-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Confirme o e-mail no cartão de Ajustes do celular ou no perfil da web. O histórico de notificações vale para toda a conta e nunca passa de uma conta a outra.
2. No celular, toque no sino. **Você está em dia.** aparece quando a lista combinada não retorna linhas. A página completa da web usa **Ainda não há nada aqui.**
3. Abra as configurações de notificação e confira **No app**. Quando desativado, as consultas da caixa excluem entradas pessoais e avisos gerais. O registro salvo ainda pode existir. A entrega por e-mail ou push também pode ocorrer se esses canais estiverem ativos.
4. Confira os grupos de eventos. Avisos gerais silenciados são omitidos. Eventos pessoais opcionais podem nem ter sido registrados.
5. Restabeleça a conexão e reabra a caixa. O celular pede as 30 linhas mais recentes e carrega páginas antigas perto do fim da lista. Na web, use **Carregar mais**.
6. Use uma segunda conta ou peça a outro membro para gerar um evento inofensivo e elegível. Depois atualize o cliente ou volte a colocá-lo em foco.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Perfil do dosya como referência para confirmar a qual conta pertence uma caixa de entrada vazia." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Confira primeiro o e-mail da conta quando faltarem notificações esperadas. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O servidor exclui avisos pessoais com validade vencida e qualquer linha com data e hora de dispensa. Avisos gerais ativos também são filtrados pela escolha de desativar o grupo e pelo estado de dispensa da conta. Marcar como lida não remove a linha. Usar o controle de fechar ou dispensar remove.

## Resultado esperado

A caixa recebe o evento controlado ou as verificações identificam por que ela continua vazia: conta, canal, grupo, validade, dispensa ou conexão.

## Solução de problemas

**O sino mostra zero, mas há linhas.** Linhas lidas continuam visíveis sem entrar na contagem de não lidas. **Marcar todas lidas** muda a contagem, não a retenção.

**Trocar de espaço de trabalho não mudou nada.** A caixa pertence ao usuário, não ao espaço ativo. Navegar até o recurso ainda pode exigir trocar de contexto após abrir o aviso.

**Um evento de teste só chega por e-mail.** E-mails obrigatórios podem ignorar a preferência de E-mail, enquanto No app ou push ficam desativados. Use um evento opcional para testar o comportamento comum dos canais.

## Guias relacionados

- [Restaure as preferências que geram entradas na caixa](/account/notification-preferences)
- [Investigue por que a lista de notificações está vazia](/troubleshooting/notifications)
