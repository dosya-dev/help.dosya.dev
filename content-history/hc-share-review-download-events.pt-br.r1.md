---
{
  "articleId": "hc-share-review-download-events",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira eventos de download de arquivos de um compartilhamento",
  "summary": "Filtre downloads entre os 25 acessos mais recentes, compare o gráfico do período com as contagens em Compartilhado e interprete os registros anônimos com precisão.",
  "category": "sharing",
  "articleSlug": "share-review-download-events",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado nos filtros de análise, limites dos endpoints, contagem de downloads, nomes de conjuntos e testes do repositório locais: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/lib/share/downloads.ts, apps/api/src/lib/repo/repo-d1/shares.ts, apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Downloads em produção não foram revisados.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "conferir eventos de download de compartilhamento",
    "registro de downloads de compartilhamento",
    "atividade de downloads",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "56a393f95bd154b3a02c941e26d566d7f5f27a37e5028b4fd6ded193287da5ae"
}
---
O filtro de eventos **Downloads** mostra downloads entre os 25 acessos mais recentes de um link. Não filtra por arquivo nem por destinatário, e nenhuma linha cita quem baixou.

<figure class="help-screenshot"><a href="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp"><img src="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp" alt="Fluxo de revisão de downloads: relacionar total em Compartilhado, gráfico do período, filtro dos 25 mais recentes e dados anônimos dos eventos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Registre a contagem da linha da lista antes de abrir as análises. Depois interprete gráfico e downloads carregados em seus escopos separados. <a href="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. No app web, escolha **Compartilhado → Meus** e localize o link exato. A célula **Acessos** mostra acessos de toda a vida do link e, abaixo, a contagem de downloads. Registre os downloads antes de abrir as análises. Conjuntos usam o primeiro arquivo como nome, então guarde a URL ou o ID do link na anotação.
2. Confira **Controles do link → Downloads**. **Permitido** permite baixar pela política atual. **Só leitura** indica que a interface do destinatário não oferece essa ação. Uma URL vencida ou revogada não serve um novo download, mesmo que a política histórica diga Permitido.
3. O detalhe das análises não mostra o total de downloads de toda a vida do link, o limite máximo nem `downloads_left`. Volte à linha selecionada em **Compartilhado** para conferir de novo o total.
4. Em **Acessos ao longo do tempo**, escolha **7d**, **30d** ou **90d**. As barras de **Downloads** mostram eventos de download no período. Ao contrário dos primeiros acessos, downloads não são deduplicados por visitante. Podem diferir do total da linha quando há eventos antigos.
5. Vá a **Registro de acessos** e selecione **Downloads**. O navegador filtra só as 25 linhas mais recentes buscadas. Não pede ao servidor “todos os downloads” nem oferece próxima página. **Exibindo X de Y eventos** pode indicar downloads antigos fora da tela.
6. Leia **Quando**, **Evento**, **Visitante**, **País** e **Aparelho** em cada linha. Evento deve ser **Baixado**. Visitante é um prefixo de oito caracteres de hash irreversível do IP ou `unknown`. País é o código da borda quando disponível. Aparelho é obtido da identificação do cliente (user-agent).
7. Não atribua um evento a um email convidado. Em links restritos, **Convidados → Verificado** confirma qual email foi verificado por código de uso único, mas o registro não liga o evento ao email. Não há filtro nem relatório de downloads por destinatário compatível.
8. Se não restarem linhas após escolher **Downloads**, diferencie “nenhum nas 25 linhas carregadas” de “nenhum até hoje”. Compare a linha do tempo escolhida e a contagem em **Compartilhado**. Downloads antigos podem estar além da página atual do registro de acessos.
9. Para um download inesperado, compare o horário e as informações aproximadas de aparelho e país com a validade, a senha, o tipo de público e a política **Permitido** ou **Só leitura**. Revogue se precisar encerrar acessos futuros, lembrando que não é possível excluir uma cópia já baixada.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Atividade por link: barras de download do período, política Permitido ou Só leitura e linhas anônimas filtradas." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O gráfico responde quando ocorreram downloads recentes, o painel lateral informa a política e a tabela detalha só os eventos carregados. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Acesso e erros

Sua função no espaço de trabalho exige **view_own_shares** para um link que criou ou **view_all_shares** para o de outro criador. Membros restritos a pastas só inspecionam itens na própria subárvore. Para itens ocultos, a resposta indica ausência, assim como para links desconhecidos.

Se as análises não carregarem, a página diz **Este link de compartilhamento não está disponível** e pode mostrar **Share link not found**, **Associated resource not found**, **You don't have permission to view share links** ou **You don't have permission to view this share link**. Use **Voltar a Compartilhados** para selecionar uma linha visível de novo.

## Resultado esperado

Você identifica os downloads visíveis do compartilhamento escolhido e explica como diferem das barras do período e do total em **Compartilhado**. A revisão usa registros anônimos e pode ficar incompleta quando o total de eventos passa de 25.

## Guias relacionados

- [Leia as análises do link de compartilhamento](/sharing/analytics)
- [Inspecione um evento de acesso](/sharing/share-access-event)
- [Leia as contagens de visitantes](/sharing/share-read-visitors)
- [Audite uma entrega sensível](/sharing/audit-delivery)
