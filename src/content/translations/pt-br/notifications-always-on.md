---
{
  "articleId": "hc-notifications-always-on",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entenda as notificações sempre ativas do dosya",
  "summary": "Identifique os tipos de notificação obrigatórios, saiba quais controles de grupos e canais eles ignoram e confira por que e-mails obrigatórios ainda chegam.",
  "category": "account",
  "articleSlug": "notifications-always-on",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com apps/api/src/lib/notifications/logic.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/catalog.ts, apps/api/src/lib/notifications/prefs.ts, apps/mobile/app/notification-settings.tsx e testes da lógica de notificações. Nenhuma preferência em produção foi alterada.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "notificações sempre ativas",
    "configurações de entrega de notificações",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "96f5f29d01ed8af2699ecef4816e287318df2b3f818d6d8981b193f29acf340c"
}
---
Algumas entradas do catálogo de notificações são obrigatórias: o dosya precisa preservar evidências do envio de informações essenciais de conta, segurança, cobrança ou moderação. A API de configurações identifica os grupos com essas entradas.

<figure class="help-screenshot"><a href="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho das configurações de notificação para reconhecer grupos total ou parcialmente obrigatórios e o efeito nos canais." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>As notas de envio obrigatório identificam mensagens que podem ignorar o silenciamento do grupo, inclusive e-mails obrigatórios. <a href="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Ajustes → Notificações** no celular ou **Perfil → Notificações** na web.
2. Leia a nota de cada grupo. Um grupo só de entradas obrigatórias mostra **Sempre ativo** em vez de um controle. Um grupo misto diz **Some messages in this group are always sent and cannot be switched off.**
3. Ajuste grupos ou canais opcionais separadamente. Uma entrada obrigatória ignora o controle do grupo.
4. Mantenha um e-mail válido na conta para os avisos obrigatórios. E-mails obrigatórios ignoram o controle do canal E-mail e cobrem casos como mudança de senha, falha de pagamento, exclusão agendada da conta ou remoção de conteúdo.
5. Para entrega por push e no app, os controles de canais ainda valem para entradas obrigatórias. Desativá-los pode impedir a cópia nesses meios, enquanto o e-mail obrigatório continua apto à entrega.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Perfil da conta do dosya como referência para configurações de notificação e controles de mensagens obrigatórias." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O estado de envio obrigatório vem do catálogo do servidor para a conta conectada. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

A regra de envio obrigatório vale para tipos de notificação, não para toda mensagem de um grupo. Equipe, compartilhamento e integrações podem ter itens obrigatórios e opcionais juntos. Por isso, um grupo desativado ainda pode gerar só suas entradas obrigatórias. O servidor informa essa composição dinamicamente. Os clientes não mantêm listas fixas próprias.

## Resultado esperado

As configurações distinguem grupos totalmente obrigatórios, parcialmente obrigatórios e opcionais. Mensagens opcionais seguem suas escolhas de grupos e canais. E-mails obrigatórios podem chegar mesmo com o controle geral de E-mail desativado.

## Solução de problemas

**Chegou uma mensagem de um grupo silenciado.** Confira o assunto e a nota do grupo. Pode ser um tipo obrigatório que ignora o filtro do grupo de propósito.

**O push obrigatório não chegou.** Mesmo obrigatório, o push depende do canal ativado, da permissão do sistema e do aparelho registrado. Leia a caixa de entrada ou o e-mail e corrija o registro do aparelho separadamente.

**Não há controle ao lado do grupo.** **Sempre ativo** indica um grupo só de entradas obrigatórias. Não é uma falha de carregamento.

## Guias relacionados

- [Configure assuntos opcionais junto aos avisos obrigatórios](/account/notification-preferences)
- [Confira as notificações de segurança](/account/security-notifications)
