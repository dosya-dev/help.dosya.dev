---
{
  "articleId": "hc-notifications-verify-email-delivery",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira a entrega de notificações por e-mail",
  "summary": "Confira o canal E-mail do dosya, regras de eventos, destino das mensagens e avisos obrigatórios para distinguir desativação, falha na entrega e atraso do provedor.",
  "category": "account",
  "articleSlug": "notifications-verify-email-delivery",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/web/src/pages/profile/notifications.tsx, apps/api/src/lib/notifications/notify.ts e apps/api/src/lib/email/notification-template.ts. Nenhum e-mail em produção foi enviado.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "conferir entrega de notificações por e-mail",
    "diagnóstico de entrega de notificações",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "383f2f94a1ed2a1722643bf1d61edab4f6893594bf3c3998dec5fb9cb0808ceb"
}
---
O dosya não tem um controle **Send test email**. Só envia e-mail quando o catálogo do evento inclui esse canal e a conta o permite. Alguns avisos de segurança e da conta são obrigatórios: chegam por e-mail mesmo com o canal **E-mail** ou o grupo desativado. O rodapé informa que não é possível cancelar o recebimento desse aviso.

<figure class="help-screenshot"><a href="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp" alt="Conferência da entrega: canal Email, controles de grupos de eventos, caixa do dosya e busca na caixa de e-mail do destinatário." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A conferência combina Delivery channels e a elegibilidade do grupo com um evento seguro, sua linha no app e a caixa de e-mail da conta atual. <a href="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Perfil → Notificações → Canais de notificação** e confira se **E-mail** está ativado para mensagens comuns.
2. Encontre o grupo do evento abaixo dos canais e ative-o. Uma opção interna só vale enquanto o grupo principal estiver ativado. Grupos com **Sempre ativo** não podem ser desativados. Uma nota identifica os grupos que contêm alguns eventos obrigatórios.
3. Gere um evento seguro cujos canais documentados incluam e-mail. Não teste e-mail com um evento que só use push do navegador ou entrega no app.
4. Confira a caixa de e-mail do endereço em **Perfil → Identidade**. Examine também spam, lixo eletrônico, promoções, quarentena e regras de e-mail da organização. As mensagens do catálogo usam o assunto específico do evento e o modelo de notificação do dosya.
5. Compare o aviso no app com o e-mail. Cada meio faz sua tentativa de entrega de forma independente. Uma linha na caixa pode existir mesmo se o provedor de e-mail rejeitar ou atrasar a mensagem.
6. Se um aviso obrigatório de segurança aparecer no dosya, mas não por e-mail, anote o horário do evento, o endereço da conta e o título da notificação antes de contatar o suporte.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Página Identity do dosya com o e-mail da conta que deve receber uma notificação ativada." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Use o e-mail em Identity ao buscar o assunto do evento na caixa de entrada, spam, quarentena e regras da organização. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

As alterações nos controles são salvas na hora. Se houver falha, voltam à posição anterior e aparece **Erro ao salvar**, com o erro do servidor ou **Não foi possível salvar sua preferência de canal.**

## Resultado esperado

Um evento com envio por e-mail chega ao endereço da conta atual quando o canal e o grupo para mensagens comuns estão ativados. Avisos obrigatórios de segurança e da conta podem chegar independentemente dessas preferências e não têm link para cancelar o recebimento. O dosya não mostra confirmação de entrega ao destinatário. As verificações práticas são comparar com a caixa do app e buscar a mensagem no provedor de e-mail.

## Guias relacionados

- [Defina as preferências de notificação](/account/notification-preferences)
- [Resolva problemas com notificações](/troubleshooting/notifications)
