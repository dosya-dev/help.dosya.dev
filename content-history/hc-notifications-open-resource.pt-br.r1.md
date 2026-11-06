---
{
  "articleId": "hc-notifications-open-resource",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra o recurso indicado em uma notificação",
  "summary": "Abra destinos compatíveis de notificações no celular, entenda a marcação de leitura e as ações ocultas e saiba o que fazer com recursos removidos ou inacessíveis.",
  "category": "account",
  "articleSlug": "notifications-open-resource",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em 2026-10-14 com apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/mobile/src/notifications/remote.ts, apps/api/src/lib/notifications/logic.ts e testes de ações de notificação. Nenhum link ou recurso em produção foi acessado.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "abrir recurso de notificação",
    "caixa de entrada de notificações",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "2c6c1bd3e4117cfa76153ab71bebe81a7575bb3b07495d8a99d3d6818be99825"
}
---
Um link de notificação indica um destino, mas não concede acesso. O app para celular valida a rota, e o destino verifica novamente a autorização atual da conta e do espaço de trabalho.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp" alt="Tratamento de links de notificações no celular: leitura, rotas seguras, autorização e alternativa para destinos sem suporte." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Abrir um aviso nunca concede um acesso que a API do recurso negaria. <a href="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Notificações** e leia o autor da ação, o texto e a data e hora da linha desejada.
2. Toque na linha. O dosya atualiza imediatamente o estado local de leitura e envia a atualização de leitura em segundo plano.
3. Nas rotas compatíveis, confira o destino: um arquivo, a raiz de **Arquivos**, **Shares**, **Equipes**, **Meus espaços**, **Perfil**, **Notificações** ou a raiz do Vault.
4. Se houver uma ação explícita na linha, leia o rótulo antes de usá-la. Pode haver até duas ações do catálogo. Destinos de navegação sem suporte são omitidos no celular.
5. Volte à caixa e confirme que o ponto que indica uma notificação não lida sumiu. Use o ícone de fechar só se também quiser dispensar o aviso.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Área da conta do dosya para abrir a caixa de notificações e seguir uma rota de recurso compatível." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A caixa mantém a mensagem legível quando o app para celular não tem como abrir seu destino. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Destinos internos devem começar com uma única `/`. Links relativos ao protocolo, com `//`, são rejeitados. O catálogo do servidor pode permitir HTTPS em mensagens da web ou do sistema. O celular não mapeia rotas externas e abre a caixa ao tocar nesse push. Uma linha sem rota mapeável é marcada como lida, mas permanece no lugar.

As requisições de leitura e dispensa atualizam a tela antes da resposta. Se uma falhar, o celular descarta as alterações locais e consulta o estado do servidor de novo. Nenhuma delas altera o arquivo, link de compartilhamento, solicitação, cobrança ou vínculo de membro.

## Resultado esperado

Um link válido e compatível abre o recurso com a autorização atual e marca a notificação como lida. Destinos sem suporte ou desatualizados são bloqueados, sem navegar para um esquema não confiável.

## Solução de problemas

**Nada acontece ao tocar na linha.** O link provavelmente não tem equivalente no celular. Abra esse aviso no app web ou no app para computador, ou abra a área relacionada manualmente.

**A tela do arquivo nega acesso.** O evento pode continuar após a exclusão do arquivo ou mudanças de permissão. Confirme seu vínculo com o espaço de trabalho e o estado atual do recurso.

**O ponto de não lida volta.** A requisição de leitura em segundo plano falhou. Restabeleça a conexão e toque na linha de novo. O estado do servidor é o que vale.

## Guias relacionados

- [Controle os assuntos das notificações de recursos](/account/notification-preferences)
- [Recupere o destino de uma notificação](/troubleshooting/notifications)
