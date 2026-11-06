---
{
  "articleId": "hc-notifications-review-by-day",
  "locale": "pt-br",
  "revision": 1,
  "title": "Leia as notificações agrupadas por dia",
  "summary": "Use Hoje, Mais cedo, tempos relativos, pontos de não lidas e Carregar mais para conferir as notificações do dosya na ordem em que a conta as recebeu, página por página.",
  "category": "account",
  "articleSlug": "notifications-review-by-day",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/web/src/pages/notifications.tsx, apps/web/src/lib/notifications.ts e apps/api/src/pages/api/notifications/index.ts. Os dados da caixa de notificações em produção não foram inspecionados.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "conferir notificações por dia",
    "caixa de entrada de notificações",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "0e6d1bd98f6b6df0e0b31e501a99f11aba2b49c1f8a828b91bba58666a42982b"
}
---
A caixa reúne avisos pessoais e avisos gerais ativos, dos mais recentes aos mais antigos. A primeira requisição retorna 30 itens. O serviço aceita no máximo 50 por página. O cliente web usa **Carregar mais** para pedir os próximos 30.

<figure class="help-screenshot"><a href="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp" alt="Mapa da caixa de notificações com menu do sino, grupos Today e Earlier, ponto de não lida, ação Dismiss e paginação Load more." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O agrupamento usa o horário de criação, não o de entrega. Depois, usa o cursor de 30 itens de Load more para buscar avisos antigos. <a href="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra o sino e escolha a página completa de **Notificações**.
2. Leia **Hoje** primeiro. O limite é a meia-noite no fuso local do navegador. Uma notificação pode mudar de grupo se o relógio ou fuso do dispositivo mudar.
3. Use **Mais cedo** para todos os itens antigos já carregados. A interface não cria grupos separados para ontem ou datas do calendário.
4. O horário exibido em tamanho menor indica o tempo decorrido: **Agora mesmo**, minutos como 8m, horas como 3h ou dias inteiros como 2d.
5. Um item não lido tem um ponto verde. Abrir um item com destino o marca como lido e abre esse caminho. **Dispensar** o remove da caixa visível. Dispensar é diferente de ler.
6. Se precisar do histórico antigo, selecione **Carregar mais** até o botão sumir. Itens vencidos, dispensados ou ocultos porque o canal **No app** está desativado não são retornados.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Tela de identificação da conta do dosya para confirmar a qual conta conectada pertence o histórico de notificações em análise." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confirme a conta ativa em Profile antes de comparar seus grupos de notificações Today e Earlier. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Os dois títulos de dia indicam quando a linha da notificação foi criada, não quando o e-mail chegou ou o aviso push apareceu. Os meios de entrega são independentes e podem concluir a entrega em horários diferentes.

## Resultado esperado

Os avisos carregados aparecem do mais recente ao mais antigo pela data de criação, em **Hoje** ou **Mais cedo**. A próxima página entra abaixo da lista existente sem mudar o critério de agrupamento por dia. **Carregar mais** some quando o servidor não retorna um cursor. Se não houver avisos elegíveis, aparece **Ainda não há nada aqui.**

## Guias relacionados

- [Defina as preferências de notificação](/account/notification-preferences)
- [Resolva problemas com notificações](/troubleshooting/notifications)
