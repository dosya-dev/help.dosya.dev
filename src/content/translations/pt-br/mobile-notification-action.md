---
{
  "articleId": "hc-mobile-notification-action",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra um item por uma notificação no celular",
  "summary": "Use uma ação compatível de uma notificação no celular. Entenda quais destinos web têm rotas no app e o que fazer quando uma ação não está disponível.",
  "category": "account",
  "articleSlug": "mobile-notification-action",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado no código local em 2026-10-14: apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/mobile/src/notifications/inbox.ts, apps/mobile/src/notifications/remote.ts e testes de caminhos de ações. Nenhuma ação de notificação em produção foi executada.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "ação de notificação no celular",
    "atividades e notificações no celular",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "150f0fb7094998f5dc14414f5e5ec7ce94b768cfa21413fbb624cac15720955c"
}
---
Uma notificação no celular pode conter até duas ações definidas no catálogo. O dosya só mostra uma ação se o processamento e o destino dela tiverem implementação segura no app para celular.

<figure class="help-screenshot"><a href="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de ações de notificação no celular com navegação compatível, estado de leitura, dispensa e retorno à caixa de entrada." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Só aparecem ações com uma rota implementada no app para celular. <a href="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Toque no sino no cabeçalho do espaço de trabalho e encontre a notificação. A caixa de entrada pertence à conta conectada, mesmo que o cabeçalho também mostre um espaço ativo.
2. Leia título, texto, autor da ação e tempo decorrido antes de usar uma ação. Hoje, as ações permitem navegar ou dispensar. Elas não alteram arquivos, prorrogam links nem revogam sessões diretamente.
3. Escolha a ação pelo texto exibido. Uma ação de navegação marca a notificação como lida e abre o destino correspondente no app. Uma ação de dispensar remove a linha da caixa de entrada desta conta.
4. Confira o destino e sua participação no espaço de trabalho antes de alterar o recurso vinculado.

O app aceita destinos exatos para um único item `/files/:id`, Arquivos, Shares, Equipes, Meus espaços, Perfil, Notificações e a raiz do Vault. Não abre páginas arbitrárias exclusivas da web, destinos HTTPS, Espaços internos do Vault ou rotas sem correspondência. Ações de navegação incompatíveis ficam ocultas, sem abrir uma tela vazia.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referência de disponibilidade do dosya para celular para ações da caixa de entrada implementadas no app nativo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Ações web incompatíveis não aparecem na linha da notificação no celular. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Tocar na própria linha também marca a notificação como lida. Se o link não tiver uma rota no app, a tela permanece na caixa de entrada. Ao tocar em um push do sistema sem destino compatível no celular ou sem destino definido, abre-se **Notificações** para que a mensagem continue legível.

## Resultado esperado

Uma ação compatível abre a tela correspondente no celular uma vez, e o ponto que indica uma notificação não lida desaparece. Dispensar só tira o registro da notificação de vista. Isso não desfaz o evento nem exclui o arquivo, link, solicitação ou participação associados.

## Solução de problemas

**Falta um botão de ação.** A rota do servidor pode não ter equivalente no celular. Abra o app web para destinos de cobrança, manutenção ou configurações detalhadas exclusivos da web.

**Não é possível abrir o recurso.** A notificação pode continuar existindo após o fim do acesso. O arquivo pode estar na lixeira, o compartilhamento revogado ou sua participação no espaço de trabalho alterada. Confira a conta e as permissões do recurso em vez de tocar repetidamente na linha.

**Um push só abriu a caixa de entrada.** Esse é o comportamento previsto para valores de `link_path` incompatíveis. Leia o aviso e use a tela apropriada no app web ou no app para computador se não houver rota no celular.

## Guias relacionados

- [Confira o acesso das ações de notificação no celular](/account/mobile-permissions)
- [Corrija uma ação ou alerta de notificação](/troubleshooting/notifications)
