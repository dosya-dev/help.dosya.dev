---
{
  "articleId": "hc-notifications-enable-browser-push",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ative as notificações push do navegador",
  "summary": "Dê permissão no navegador, crie um registro de push web seguro, ajuste os canais do dosya e diagnostique com segurança estados de permissão negada ou falta de compatibilidade.",
  "category": "account",
  "articleSlug": "notifications-enable-browser-push",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-14 com apps/web/src/pages/profile/notifications.tsx, apps/web/src/lib/web-push.ts, apps/web/public/sw.js, apps/api/src/pages/api/notifications/push/subscribe.ts, apps/api/src/lib/notifications/push.ts e apps/api/src/lib/notifications/logic.ts. Não foi pedida permissão ao navegador nem criado registro de push ou entrega em produção.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "ativar notificações push do navegador",
    "configurações de entrega de notificações",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "10d114bf7b91ece70fa4aee9f0aca4787bc9cea11f977077a8c3d4a3b5616030"
}
---
Push no navegador exige duas aprovações independentes: o navegador concede permissão de notificação e o dosya registra esse navegador na conta conectada. A entrega exige o controle geral **Notificações push do navegador** ativo, um grupo de eventos elegível e uma entrada do catálogo compatível com push.

<figure class="help-screenshot"><a href="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp" alt="Configuração de push no navegador: compatibilidade, permissão, registro no dosya e entrega do evento." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Só a permissão não basta. O registro e os filtros de entrega do dosya também precisam continuar ativos. <a href="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Requisitos

Use o app web conectado em um navegador com service worker e **PushManager**. Em funcionamento normal, service workers exigem um contexto seguro. O plano da conta e sua função no espaço de trabalho não afetam o registro.

Se o navegador já bloqueou notificações do dosya, o pedido de permissão pode não reaparecer. Primeiro mude a permissão do site nas configurações do navegador. Depois volte ao app web.

## Passos

1. Abra **Perfil → Notificações** no navegador e na conta que devem receber alertas.
2. Em **Canais de notificação**, ative **Notificações push do navegador**. Esse controle define a entrega, mas não cria um registro de push no navegador.
3. Selecione **Ativar notificações do navegador**.
4. No pedido do navegador, escolha **Allow**.
5. Aguarde o dosya obter sua chave de aplicação, criar um registro de push com notificações visíveis ao usuário e registrar o endpoint na sua conta.
6. Confirme o aviso de sucesso **Notificações do navegador ativadas**.
7. Mantenha o grupo de eventos necessário ativo e gere um evento inofensivo cuja entrada no catálogo seja compatível com push.

O registro salva o endpoint, as chaves de criptografia e até os primeiros 80 caracteres da identificação do cliente (user-agent) do navegador como nome do aparelho. Registrar o mesmo endpoint de novo na mesma conta atualiza as chaves e remove a revogação anterior. Um endpoint de outra conta é recusado, sem mudar de dono.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identidade da conta do dosya como referência para registrar o endpoint de push do navegador no usuário desejado." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Endpoints de push pertencem ao usuário. Saia da conta errada antes de conceder a permissão. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Falhas de permissão e entrega

- **Permissão negada** com “É preciso ativar notificações nas configurações do navegador.” indica que o resultado da permissão não foi `granted`.
- **Sem suporte** com “Este navegador não aceita notificações push.” indica falta de compatibilidade com service worker ou PushManager.
- Um servidor sem chave pública de push configurada retorna **Push not configured**. O registro também pode falhar por campos ausentes, host de endpoint incompatível ou endpoint vinculado a outra conta.

O dosya envia mensagens push web com validade de 60 segundos. A entrega é tentada, mas não garantida. É possível receber notificações com o app fechado, mas o serviço de push ou um aparelho sem internet pode perder esse prazo curto. Respostas 404 ou 410 de um provedor de push revogam automaticamente o registro salvo. Ativar de novo cria ou atualiza o registro válido.

Selecionar uma notificação do sistema a fecha, traz a primeira janela existente do dosya para o primeiro plano e navega até o caminho do evento, ou abre uma nova janela. Sem caminho informado, abre `/notifications`.

Desativar **Notificações push do navegador** interrompe a entrega elegível sem revogar a permissão do navegador nem cancelar o registro do endpoint. Para remover a permissão do site, use as configurações do navegador. Você pode concedê-la de novo para reverter a ação.

## Resultado esperado

O navegador permite notificações, o dosya confirma o registro e um evento controlado elegível para push gera uma notificação do sistema para esta conta. Selecioná-la abre o destino salvo ou, como alternativa, a caixa de notificações.

## Guias relacionados

- [Configure as preferências de notificação](/account/notification-preferences)
- [Escolha quais grupos de eventos enviam notificações](/account/notifications-event-groups)
- [Confira as notificações de segurança](/account/security-notifications)
