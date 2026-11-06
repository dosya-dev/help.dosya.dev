---
{
  "articleId": "hc-share-match-recipient-activity",
  "locale": "pt-br",
  "revision": 1,
  "title": "Relacione um destinatário à atividade de compartilhamento",
  "summary": "Use corretamente a verificação de destinatário e o registro anônimo de acessos, sem atribuir acessos ou downloads individuais a uma pessoa identificada sem prova.",
  "category": "sharing",
  "articleSlug": "share-match-recipient-activity",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código em 2026-10-14 com apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts e apps/api/src/lib/repo/repo-d1/shares.unit.test.ts. Em produção: nenhuma atividade de destinatário foi gerada.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "atividade do destinatário do compartilhamento",
    "registro de acessos ao link de arquivo",
    "análises de verificação de destinatários",
    "privacidade do compartilhamento"
  ],
  "sourceRevision": 5,
  "sourceHash": "8a88cdddc0413e10b2db6fc0c55d5f956dde8042e329a6259610ce4b01b267db"
}
---
O dosya mostra quais emails convidados concluíram a verificação e, separadamente, eventos anônimos do link. Não prova que uma linha **Aberto** ou **Baixado** pertence a um destinatário específico. Use os dois painéis sem ligar fatos que o produto não armazena.

<figure class="help-screenshot"><a href="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp"><img src="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp" alt="Fluxo de interpretação das análises: separar verificação de destinatários identificados das linhas anônimas de acesso e download." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confirme quem verificou a caixa de entrada em Convidados. Trate as linhas do Registro de acessos como atividade anônima, sem comprovar uma pessoa identificada. <a href="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que os dados significam

Em um link restrito, **Convidados** mostra cada email como **Verificado** ou **Não aberto**. A data e a hora da verificação são salvas quando o código daquele email é aceito. Esse registro comprova o acesso à caixa de entrada e à etapa de acesso do compartilhamento. Não é o horário de cada abertura posterior.

O **Registro de acessos** guarda o horário, **Aberto** ou **Baixado**, um prefixo de oito caracteres do hash do endereço de rede, o país quando informado pela borda e o aparelho inferido. Não tem coluna de email do destinatário. O cookie de acesso por 30 minutos também não cita o email verificado no evento. Mesmo em um link restrito, cada linha continua sem atribuição.

Em um link público, não há lista de convidados. Qualquer pessoa com a URL pode usá-lo, e a frase das análises diz corretamente que o proprietário não sabe quem são essas pessoas.

## Etapas

1. Abra **Compartilhado**, selecione o link relevante e entre nas análises.
2. Confira se **Acesso** diz **Pessoas convidadas: N** ou **Qualquer pessoa com o link**. Só o primeiro modo tem dados de verificação de emails identificados.
3. Em um link restrito, inspecione **Convidados**. Registre só se cada email está **Verificado** ou **Não aberto**.
4. Confira a frase com quantos convidados foram verificados. Não trate a contagem como total de visitas.
5. Use **7 days**, **30 days** ou **90 days** para inspecionar primeiros acessos e downloads na janela do gráfico.
6. Em **Registro de acessos**, filtre por **Tudo**, **Aberturas** ou **Downloads**. Leia o identificador opaco do visitante, o país e o aparelho como contexto do evento.
7. Se um destinatário perguntar se o download funcionou, use a confirmação dele ou um link controlado separado. Não lhe atribua uma linha anônima só por horário, local ou aparelho.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Análises do dosya com o painel Convidados ao lado do Registro de acessos anônimo com eventos de abertura e download." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O painel lateral responde quem foi verificado. A tabela responde o que aconteceu, quando e com qual identificador opaco de visitante. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Limites de contagem e privacidade

Acessos são deduplicados pelo hash salvo do endereço. O gráfico informa primeiros acessos, não visitas repetidas. Downloads não são deduplicados. As distribuições de alcance leem até 5.000 visitantes e mostram **Contagem dos primeiros 5.000 visitantes.** ao truncar. A API retorna 25 linhas por vez, e a tela informa quantos eventos carregados estão sendo exibidos em relação ao total.

País pode ser `-` se a borda não localizar o evento ou se ele for anterior à captura de país. Navegador e aparelho são inferidos da identificação do cliente (user-agent) salva. Nada disso é confiável o suficiente para transformar o identificador anônimo em identidade.

Ver esta página exige **Ver os próprios links de compartilhamento** para o registro do criador ou **Ver todos os links de compartilhamento** para o de outro membro, além do escopo do espaço de trabalho e do item. Um item oculto retorna a mesma resposta de não encontrado que um link desconhecido.

## Resultado esperado

A revisão distingue convidados verificados de eventos anônimos. Relatos podem citar quem concluiu a verificação de email e como o link foi usado, sem atribuir um acesso ou download específico a uma pessoa identificada.

## Guias relacionados

- [Leia as análises de compartilhamento](/sharing/analytics)
- [Leia a atividade do link](/sharing/link-activity)
