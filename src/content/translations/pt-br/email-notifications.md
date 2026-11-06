---
{
  "articleId": "hc-email-notifications",
  "locale": "pt-br",
  "revision": 1,
  "title": "Gerenciar notificações por e-mail",
  "summary": "Configure o canal E-mail e os grupos de eventos, saiba quais avisos continuam obrigatórios e investigue a entrega sem expor detalhes de arquivos ou segredos.",
  "category": "account",
  "articleSlug": "email-notifications",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-14 com apps/web/src/pages/profile/notifications.tsx, apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/logic.ts, apps/api/src/lib/notifications/notify.ts e apps/api/src/lib/email/notification-template.ts. Nenhum e-mail real foi gerado, nenhuma configuração da conta foi editada e nenhum serviço de produção foi contatado.",
  "related": [
    "hc-notification-preferences",
    "hc-profile-settings"
  ],
  "keywords": [
    "notificações por e-mail",
    "e-mail de notificação",
    "alerta não recebido",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "1a42760394571bcb8c0b345504e682404402cd244484b1aad00be651d3b1d537"
}
---
As notificações por e-mail do dosya usam o endereço da conta conectada. A entrega depende dos canais disponíveis para o evento, da preferência do grupo e do controle geral **E-mail**. A entrega por e-mail não é garantida. A caixa de entrada do app é a referência para conferir atividades e acessos atuais da conta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/email-notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/email-notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/email-notifications-workflow-map-2026-10-14.webp" alt="Configuração de alertas por e-mail: endereço da conta, canais e eventos elegíveis e verificação da caixa de entrada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira primeiro o endereço da conta. Depois, ajuste o canal Email e o grupo de eventos antes de testar a entrega. <a class="workflow-map-full" href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/email-notifications-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que pode ser enviado por e-mail

Em uma conta nova sem preferências salvas, o e-mail vem ativado para **Security and sign-in**, **Account**, **Team and permissions**, **Billing and storage**, **File requests**, **Sync and backup**, **Support and legal** e **System**. Vem desativado para **File activity**, **Share links**, **Comments**, **Imports and transfers**, **Integrations and API** e **Product updates**. O catálogo de eventos ainda impõe o limite: ativar um grupo não cria uma versão por e-mail para um evento que não a oferece.

Na página de configurações, cada controle é salvo separadamente. Não há botão de envio de teste. Ao alterar um grupo, você salva uma preferência da conta. A linha **E-mail** continua sendo um controle geral separado.

Algumas mensagens de segurança, conta, cobrança, assuntos legais e serviço são obrigatórias. Elas ignoram a preferência do grupo e o controle geral E-mail. O rodapé informa que foram enviadas independentemente das configurações e não inclui link para cancelar o recebimento. Notificações comuns incluem um link de configurações do dosya quando há um destino para cancelar o recebimento.

## Passos

1. Abra **Perfil** e confira o e-mail da conta. Se estiver errado, corrija a identidade da conta antes de testar alertas.
2. Acesse **Perfil → Notificações** e ative **E-mail** em **Canais de notificação**.
3. Ative o grupo do evento desejado. Leia qualquer aviso de envio obrigatório ao lado dele.
4. Acione uma vez um evento compatível e de baixo risco. Evite nomes de arquivo confidenciais ou dados pessoais em comentários ou solicitações de teste.
5. Confira a caixa de entrada principal, spam ou lixo eletrônico, regras, quarentenas e destinos de encaminhamento do endereço da conta.
6. Confira se o assunto e a ação correspondem ao evento no dosya. Abra o app web diretamente para mensagens sobre permissões, cobrança ou arquivos compartilhados.
7. Recarregue as configurações para confirmar que o canal e os grupos continuam com os valores salvos.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Dados de identidade do perfil para confirmar o endereço de destino dos e-mails da conta dosya." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O endereço no perfil identifica a caixa de e-mail usada pelas notificações da conta definidas no catálogo. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Quando o e-mail não chega

Se o controle E-mail voltar imediatamente ao estado anterior, o dosya mostra **Erro ao salvar** e “Não foi possível salvar sua preferência de canal.” Tente de novo após restabelecer a conexão. Se a configuração persistir, mas o e-mail não chegar, confira se o evento oferece e-mail, se o grupo está ativo e se os filtros da caixa não o desviaram. O registro bem-sucedido de uma atividade no app não comprova que o envio separado por e-mail também deu certo.

Não encaminhe uma notificação sensível em vez de compartilhar pelo dosya. O estado atual do arquivo, da função, do link ou da cobrança pode mudar após o envio da mensagem.

## Resultado esperado

Os controles de E-mail e dos grupos mantêm os valores ao recarregar. A notificação de um evento controlado compatível chega à caixa da conta com conteúdo e ação correspondentes à atividade no dosya. Avisos obrigatórios continuam podendo ser entregues mesmo com e-mails opcionais silenciados.

## Guias relacionados

- [Definir preferências de notificação](/account/notification-preferences)
- [Abrir a caixa de notificações do dosya](/account/notifications-open-inbox)
- [Atualizar as configurações do perfil](/account/profile-settings)
