---
{
  "articleId": "hc-security-notifications",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira as notificações de segurança",
  "summary": "Entenda os alertas obrigatórios de segurança do dosya, compare dispositivo e localização e responda a mudanças de senha, sessão, verificação em duas etapas ou códigos de recuperação.",
  "category": "account",
  "articleSlug": "security-notifications",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/api/src/lib/auth-login.ts, apps/api/src/lib/notifications/failed-attempts.ts, apps/api/src/lib/notifications/catalog.ts, apps/api/src/lib/notifications/security-login.ts e apps/api/src/lib/notifications/notify.ts. Nenhum evento de segurança em produção foi gerado.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "notificações de segurança",
    "privacidade e acesso à conta",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe5546a51a4a2bed968b76031e10b1f9bfcbcb945e142b7b3cc892094f0e336d"
}
---
Os avisos de segurança cobrem logins em novos dispositivos, tentativas recusadas que atingem limites de bloqueio, mudanças de senha, e-mail e verificação em duas etapas, regeneração de códigos de recuperação e revogação de sessões. A maioria é obrigatória: o e-mail é enviado mesmo com preferências de notificação desativadas. Revogar uma só sessão é a exceção: usa entrega no app e push, sem e-mail.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/security-notifications-workflow-map-2026-10-14.webp" alt="Mapa de alertas em quatro passos: Notifications e Profile até Security, comparação de indícios, atividade reconhecida ou suspeita e atualizar ou reabrir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Os cartões comparam dispositivo, horário e local antes de separar atividades reconhecidas e suspeitas e conferir o resultado salvo. <a class="workflow-map-full" href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra a notificação e compare o título exato e o horário com uma ação que você fez. O e-mail de novo dispositivo inclui cidade, país, IP, navegador, sistema operacional e data e hora absolutas.
2. Use a localização como contexto, não como prova. VPNs, operadoras de celular, gateways corporativos e bancos de IP podem fazer um login legítimo parecer ter ocorrido em outra localização.
3. Em **New sign-in from …**, use **Review sessions**. Se não reconhecer o acesso, use **Change password** e confira a lista de sessões restantes.
4. Um alerta de tentativas recusadas é emitido ao atingir um limite de bloqueio de login. O primeiro nível para tentativas de senha exige 5 falhas para a mesma conta e IP enquanto o registro do contador de uma hora estiver válido. Esse nível bloqueia o par por 15 minutos. O aviso informa o intervalo de falhas medido no histórico de auditoria. O aviso só usa **15 minutes** se a consulta não fornecer o horário inicial. O texto diz que ninguém obteve acesso. Ative a verificação em duas etapas se não foi você que fez as tentativas.
5. Avisos de mudança de senha informam que todas as outras sessões conectadas foram encerradas. Avisos de mudança de e-mail distinguem o pedido da conclusão. O alerta de conclusão diz que o endereço antigo não serve mais para entrar.
6. Se não esperava a ativação ou desativação da verificação em duas etapas, regeneração de códigos de recuperação ou revogação de sessão, proteja a senha e a sessão atual e contate o suporte.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Página Profile Identity com Password and 2FA, Sessions e Notifications na barra lateral, ao lado dos dados da conta conectada." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A captura mostra os destinos de segurança na navegação à esquerda, junto ao nome da conta, e-mail verificado e dados de participação. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Um aviso obrigatório também pode aparecer no app e por push, conforme os canais previstos no catálogo. Esses meios de entrega não são garantidos. O e-mail de segurança é o canal que as preferências não podem desativar.

## Resultado esperado

Quando você reconhece a ação, o dispositivo, o horário e a mudança na conta correspondem aos dados do alerta. Se não reconhecer o evento, altere a senha, revogue outras credenciais, confira a verificação em duas etapas e entre em contato com o suporte, se necessário. E-mails obrigatórios de segurança não têm opção de cancelamento e explicam por que foram enviados. A revogação comum de uma única sessão continua visível nos canais ativados, exceto por e-mail.

## Guias relacionados

- [Altere dados do perfil e configurações da conta](/account/profile-settings)
- [Confira as sessões ativas](/account/sessions)
