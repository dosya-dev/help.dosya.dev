---
{
  "articleId": "hc-mobile-enable-notifications-deliberately",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ative as notificações no celular com cuidado",
  "summary": "Ative o push para a conta e o aparelho físico corretos, alinhe as configurações do dosya e do sistema e teste a entrega sem alterar outros canais.",
  "category": "account",
  "articleSlug": "mobile-enable-notifications-deliberately",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código conferido localmente em 2026-10-14 com apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/src/notifications/remote.ts, apps/mobile/app/_layout.tsx e testes de push. Nenhuma solicitação de permissão do sistema nem push em produção foi acionado.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "ativar notificações no celular com cuidado",
    "configuração e permissões no celular",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "31753e553f3c0853ec8c3ea2d22829b356ec3c8f7604abb5a00b4de051eb6ef1"
}
---
As notificações no celular exigem duas escolhas independentes: o canal **Notificações push** do dosya para a conta e a permissão de notificações do iOS ou Android para o app instalado.

<figure class="help-screenshot"><a href="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp" alt="Configuração de notificações no celular: canal da conta, permissão do sistema operacional e teste controlado de entrega." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O push só funciona quando a preferência da conta, o registro do aparelho e a política de alertas do sistema estão alinhados. <a href="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Em **Ajustes**, confira o e-mail da conta. Escolha **Notificações** em **Preferências**.
2. Aguarde a página **Notificações** carregar. Em **Entrega**, observe o aviso atual: **Com as notificações no app desativadas, nenhuma notificação é entregue, inclusive por e-mail ou push.** Na prática, o servidor avalia e-mail e push separadamente. Esse controle oculta os itens da caixa de entrada e desativa apenas a entrega no app.
3. Ative **Notificações push**. O dosya salva primeiro o canal da conta, depois pede permissão ao sistema e registra o token Expo deste aparelho físico na conta atual.
4. Permita notificações na solicitação do sistema. Configure faixas, som, tela bloqueada ou modo de foco nas configurações do sistema. O dosya não pode substituir essas escolhas.
5. Mantenha só os grupos de eventos desejados em **Notificações sobre**. Se possível, use um evento inofensivo de outro membro de teste. Observe o sino e o alerta no aparelho.

A configuração não depende do plano nem da função no espaço de trabalho. Ela vale para toda a conta. O arquivo ou a página da equipe vinculados à notificação ainda exigem participação no espaço. Simuladores não recebem push e retornam **Push exige um aparelho físico.** Uma versão sem a identificação do projeto EAS retorna **Push não configurado nesta build (sem ID de projeto EAS).**

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referência de disponibilidade do dosya para celular para permissão de push e registro do aparelho." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O push remoto no celular exige uma instalação compatível em um aparelho físico. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Com o dosya em primeiro plano, o push do servidor pede ao sistema que mostre uma faixa e um item na lista de notificações com som, sem definir um indicador no ícone do app. O Android usa o canal **Notificações** com importância alta. Modos de foco, configurações de som por app, controles de bateria ou permissão negada no sistema ainda podem impedir a exibição.

## Resultado esperado

O controle de push continua ativado após recarregar as configurações. O aparelho físico está registrado na conta atual, e um evento elegível pode aparecer tanto na caixa de entrada quanto como notificação do sistema.

## Solução de problemas

**O app diz “Ative as notificações do dosya.dev nas configurações.”** A preferência da conta pode já ter sido salva, mas o sistema negou a permissão. Abra as configurações do aparelho, permita notificações do dosya, volte ao app e desative e reative **Notificações push** para registrar de novo.

**Nenhuma solicitação aparece.** A solicitação vale por instalação. Se o sistema não permitir perguntar de novo, altere a permissão nas configurações do aparelho. O registro automático no login só solicita permissão uma vez e não interromperá você repetidamente.

**Outra conta recebe o push deste celular.** Ao entrar, um token existente passa a apontar para a conta atual. Ao sair explicitamente, o app tenta cancelar o registro antes de limpar os tokens. Saia, conecte-se de novo e confira o cartão da conta se o direcionamento parecer desatualizado.

## Guias relacionados

- [Escolha a distribuição compatível do app](/account/mobile-install)
- [Controle a permissão de notificações do celular](/account/mobile-permissions)
