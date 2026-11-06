---
{
  "articleId": "hc-share-read-visitors",
  "locale": "pt-br",
  "revision": 1,
  "title": "Leia as contagens de visitantes do link de compartilhamento",
  "summary": "Separe o alcance total por hash de visitantes dos destinatários verificados e do gráfico de primeiros acessos em 7, 30 ou 90 dias ao medir o público de um arquivo compartilhado.",
  "category": "sharing",
  "articleSlug": "share-read-visitors",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente nas implementações de exposição, linha do tempo, alcance e destinatários e nos contratos de análise: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/lib/repo/repo-d1/shares.ts, apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Nenhuma contagem de visitantes em produção foi inspecionada.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "ler visitantes do compartilhamento",
    "visitantes únicos do compartilhamento",
    "destinatários verificados",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "ca7e12017977c324bfdde539aa7b754214b6371e35f9da7a3bc8b00355c783fa"
}
---
O dosya mostra três medidas de público: visitantes públicos distintos de todo o período, emails convidados verificados e primeiros acessos na janela escolhida do gráfico. Elas respondem a perguntas diferentes e não devem ser somadas.

<figure class="help-screenshot"><a href="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp"><img src="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp" alt="Fluxo de interpretação de visitantes: separar alcance público por hash, verificação de destinatários restritos e primeiros acessos no período." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Identifique o modo de acesso do link antes de escolher alcance total, destinatários verificados ou primeiros acessos de um período. <a href="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Compartilhado → Meus** no navegador e escolha o link. Confirme o nome e a URL para que outro link do mesmo arquivo não interfira na comparação.
2. Leia a faixa da URL. **Aberto a qualquer pessoa com a URL** identifica um compartilhamento público. **Restrito aos endereços convidados: N** identifica um com destinatários nomeados. Um link encerrado mostra **Este link não funciona mais**, mas seus registros anteriores continuam disponíveis.
3. Em um link público, use a frase de exposição para o alcance distinto de todo o período. O dosya deduplica por hash irreversível do IP para sempre. Voltar pelo mesmo hash não soma outra pessoa. Redes compartilhadas podem agrupar várias pessoas, e mudar de rede pode fazer uma pessoa ser contada separadamente. A contagem é um sinal de alcance, não identidade.
4. Em um link restrito, use a frase de destinatários verificados e a lista **Convidados**. **Verificado** significa que o email foi verificado com um código de uso único antes da entrega dos bytes. **Não aberto** significa que não há horário de verificação salvo. Esse estado vale para todo o período e não identifica quem gerou um evento posterior.
5. Escolha **7d**, **30d** ou **90d** em **Acessos ao longo do tempo** para medir atividade recente. O padrão é 30 dias. **Primeiros acessos** conta o primeiro acesso de cada hash distinto salvo quando ele ocorre no período escolhido. Mudar o seletor não recalcula a exposição, o total verificado, o total do registro de acessos nem o alcance.
6. Leia **Downloads** separadamente da contagem de visitantes. Cada download registrado entra no gráfico do período, sem deduplicação de primeiro acesso. Para o total de downloads de toda a vida do link, volte à linha em **Compartilhado → Meus**. O detalhe das análises não mostra esse contador.
7. Consulte **Quem acessou** para a distribuição de aparelhos e navegadores entre visitantes distintos. O servidor lê no máximo 5.000 linhas de visitantes. Ao truncar, a página informa **Contagem dos primeiros 5.000 visitantes.**
8. Trate os países como retrato dos eventos de acesso carregados, não de todos os visitantes. Só até 25 eventos mais recentes alimentam a tabela. Países ausentes são agrupados como desconhecidos.
9. Registre a medida e o escopo, como “12 visitantes por hash em todo o período”, “4 de 7 emails convidados verificados” ou “8 primeiros acessos nos últimos 30 dias”. Inclua o identificador do link e o horário da observação.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Referência das análises mostrando regras de contagem diferentes para exposição, controles de período, verificação de destinatário e alcance." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Um relato correto do público inclui modo do link, período e regra de deduplicação mostrados no painel correspondente. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Estados vazios e indisponíveis

Sem tráfego, o gráfico mostra **Nenhum registro ainda** e diz que o primeiro acesso aparecerá em até um minuto. Se todos os acessos forem anteriores ao período, informa **Nenhum acesso nos últimos N dias. Tente um intervalo maior.** Escolha um período maior antes de concluir que o link nunca recebeu visitas.

O acesso segue o escopo do espaço de trabalho, sem plano separado de análises. Você precisa de **view_own_shares** para um link que criou ou **view_all_shares** para o de outra pessoa. Itens ocultos, removidos ou fora do acesso permitido podem aparecer como **Este link de compartilhamento não está disponível**.

## Resultado esperado

O relato do público cita a medida correta de todo o período ou do intervalo escolhido, sem inferir uma pessoa por hash, aparelho ou evento. Ver esses números não contata destinatários nem altera o link.

## Guias relacionados

- [Leia as análises do link de compartilhamento](/sharing/analytics)
- [Inspecione um evento de acesso](/sharing/share-access-event)
- [Confira eventos de download de arquivos](/sharing/share-review-download-events)
