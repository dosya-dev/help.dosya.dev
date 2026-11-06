---
{
  "articleId": "hc-mobile-notifications-inbox",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra a caixa de notificações no celular",
  "summary": "Leia e gerencie as notificações de toda a conta no celular: páginas de 30 itens, estado de leitura, dispensa, destinos e recuperação após ficar sem conexão.",
  "category": "account",
  "articleSlug": "mobile-notifications-inbox",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/api.ts, apps/mobile/src/notifications/inbox.ts, apps/mobile/src/notifications/NotificationBell.tsx, apps/api/src/pages/api/notifications/index.ts e testes de consultas de notificações. Dados da caixa de entrada em produção não foram lidos.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "caixa de notificações no celular",
    "atividades e notificações no celular",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "fa2e5ae6e77cdb4306b835a064390c0f7fd0eba11d507f1e20b19f9bda60979b"
}
---
A caixa no celular reúne notificações pessoais e comunicados ativos da conta, dos mais novos aos mais antigos. Ela vale para toda a conta. Trocar o espaço de trabalho ativo não filtra as linhas.

<figure class="help-screenshot"><a href="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho da caixa no celular: indicadores de não lidas, Today e Earlier, páginas de 30 itens, leitura e dispensa." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A caixa reúne as notificações da conta atual, das mais novas às mais antigas. <a href="/screenshots/mobile-notifications-inbox-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Toque no sino ao lado da busca do espaço de trabalho. O indicador de não lidas mostra a contagem exata até 99 e **99+** acima disso. O resumo é atualizado quando o app volta ao foco e é considerado atual por **30 segundos**.
2. Em **Notificações**, leia as linhas em **Hoje** e **Mais cedo**, agrupadas com base na meia-noite local do aparelho. O tempo decorrido aparece como agora, minutos, horas ou dias.
3. Toque em uma linha para marcá-la como lida e abrir um destino compatível. O ponto colorido indica que ela não foi lida.
4. Use o botão de fechar da linha para dispensá-la. Isso oculta o aviso para esta conta, sem alterar o recurso citado na mensagem.
5. Se ainda houver linhas não lidas, escolha **Marcar todas lidas** no cabeçalho. Isso altera o estado de leitura, mas mantém as linhas na caixa.
6. Role até perto do fim para carregar páginas anteriores automaticamente. O app pede **30 itens** por vez. O servidor limita cada requisição a **50** e usa o horário de criação da página anterior como cursor.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referência de disponibilidade do dosya para celular para a caixa de notificações de toda a conta." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Use uma versão atual do app para ter a paginação, o estado de leitura e os destinos descritos aqui. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

A API reúne linhas pessoais e comunicados antes de aplicar o limite da página. Avisos pessoais expirados, linhas dispensadas, comunicados desativados e conteúdo ocultado por **No app** não aparecem. No celular, as páginas são ordenadas de novo e as duplicatas são removidas pelo ID da notificação.

## Resultado esperado

A lista mostra as mensagens permitidas e não dispensadas da conta atual, das mais novas às mais antigas. Se nenhuma linha for retornada, a tela mostra **Você está em dia.**

## Solução de problemas

**As notificações voltam a não lidas após marcar todas.** O celular aplica a mudança antes da confirmação. Se o servidor não salvar, o estado é restaurado ou recarregado e aparece **Não foi possível marcar tudo**. Reconecte-se e tente mais uma vez.

**Um item dispensado volta.** A dispensa também é aplicada antes da confirmação. Se a requisição falhar, os ajustes locais são limpos e a lista do servidor é buscada de novo.

**O sino fica sem contagem durante um erro.** Falhas no resumo mantêm o sino utilizável, sem inventar uma contagem. Abra a caixa de entrada quando a conexão voltar.

## Guias relacionados

- [Confira a autorização de notificações neste celular](/account/mobile-permissions)
- [Diagnostique uma caixa de notificações incompleta no celular](/troubleshooting/notifications)
