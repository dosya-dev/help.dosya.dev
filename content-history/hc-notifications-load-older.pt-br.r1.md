---
{
  "articleId": "hc-notifications-load-older",
  "locale": "pt-br",
  "revision": 1,
  "title": "Carregue notificações antigas do dosya",
  "summary": "Acrescente a próxima página de 30 itens pelo cursor. Entenda quando Carregar mais desaparece e o que fazer se notificações antigas da conta não aparecerem na caixa.",
  "category": "account",
  "articleSlug": "notifications-load-older",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com apps/web/src/pages/notifications.tsx, apps/web/src/api/notifications.ts, apps/web/src/lib/notifications.ts, apps/api/src/pages/api/notifications/index.ts e apps/api/src/lib/notifications/query.ts. A revisão da paginação não fez chamadas à API em produção nem marcou ou dispensou notificações de usuários.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "carregar notificações antigas",
    "caixa de entrada de notificações",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "c1beea49de8a79e2da3651744321b4bd11417ecbe60cb2b8276c646761d89a7d"
}
---
A página completa de notificações busca 30 itens por vez. **Carregar mais** pede entradas criadas estritamente antes da última data e hora da página atual. Combina avisos pessoais e gerais dos mais recentes aos mais antigos e acrescenta a página retornada à lista visível.

<figure class="help-screenshot"><a href="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp" alt="Sequência de paginação da última notificação visível, passando pelo carregamento até acrescentar uma página antiga." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A requisição de página antiga mantém a lista atual enquanto segue o cursor do servidor. <a href="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Abra `/notifications` com a conta correta conectada. A lista reúne os avisos elegíveis dessa conta em todos os espaços de trabalho. Trocar o espaço ativo não cria outro histórico. Nenhum plano ou permissão do espaço de trabalho controla esta página da conta.

O servidor omite itens dispensados, avisos pessoais vencidos e entradas ocultas pela preferência do canal **No app**. Avisos gerais também respeitam o grupo de eventos silenciado. Esses filtros podem tornar o histórico disponível menor que o esperado.

## Passos

1. Selecione o sino com rótulo **Notificações** e escolha **Ver tudo**.
2. Aguarde a página inicial carregar. Os itens elegíveis mais recentes aparecem primeiro em **Hoje** e **Mais cedo**, com base na meia-noite local do navegador.
3. Role até abaixo da lista atual e selecione **Carregar mais**.
4. Durante a requisição, confira se o botão mostra **Carregando…** e fica indisponível.
5. Aguarde as entradas antigas serem acrescentadas abaixo das existentes.
6. Repita até o controle sumir. A página o remove quando o servidor não retorna outro cursor.

O cliente web não tem seletor de tamanho de página. Embora a API aceite limite de até 50, esta tela sempre pede o lote padrão de 30. Carregar outra página só consulta os dados: não marca os itens como lidos nem os dispensa.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identidade conectada no dosya para confirmar a qual conta pertence o histórico antigo da caixa de entrada." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O histórico de notificações pertence ao usuário autenticado. Confira a conta se as entradas esperadas pertencerem a outra. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Se a próxima página não aparecer

Sem **Carregar mais**, o resultado atual não tem próximo cursor. Se esperava um item antigo, confira primeiro se foi dispensado, venceu, foi bloqueado por **No app** ou silenciado pelo grupo. Se o botão voltar após uma falha de conexão sem acrescentar nada, restabeleça a rede e selecione-o de novo. A página atual continua visível. Recarregar reinicia pelas 30 entradas mais recentes.

A comparação do cursor usa data e hora e busca registros estritamente anteriores ao último item retornado. Se a paginação pular ou repetir um aviso identificável várias vezes, anote o horário e o título exibidos antes de contatar o suporte.

## Resultado esperado

Cada uso bem-sucedido do controle acrescenta uma página de notificações mais antigas, em ordem cronológica, abaixo das atuais, sem mudar o estado de leitura. Após o resultado elegível mais antigo, **Carregar mais** deixa de aparecer.

## Guias relacionados

- [Abra a caixa de notificações do dosya](/account/notifications-open-inbox)
- [Configure as preferências de notificação](/account/notification-preferences)
- [Resolva problemas de notificações](/troubleshooting/notifications)
