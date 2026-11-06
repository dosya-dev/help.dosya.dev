---
{
  "articleId": "hc-share-analytics",
  "locale": "pt-br",
  "revision": 1,
  "title": "Leia as análises do link de compartilhamento",
  "summary": "Interprete corretamente primeiros acessos, downloads, alcance de visitantes, verificação de destinatário e os 25 eventos mais recentes de um link do dosya.",
  "category": "sharing",
  "articleSlug": "analytics",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado na rota local da lista de compartilhamentos, página de análises, endpoint, consulta do repositório, interpretador de user-agent, contador de downloads e testes: apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/lib/repo/repo-d1/shares.ts, apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Análises em produção não foram consultadas.",
  "related": [
    "hc-link-activity",
    "hc-share-delivery-audit",
    "hc-revoke-link"
  ],
  "keywords": [
    "análises de compartilhamento",
    "visualizações de link",
    "análises de downloads",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "d75f0245f3b5f66d939555d840c5d2548a1956feadfeac3a3409e469695e1e21"
}
---
As análises informam a atividade registrada de um compartilhamento no navegador. Mostram alcance e horários, mas não identificam quem fez uma visita pública nem provam qual destinatário verificado gerou um evento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/analytics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/analytics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/analytics-workflow-map-2026-10-14.webp" alt="Fluxo de análises da lista Meus até exposição, período, registro de acessos, controles, verificação de destinatários e alcance." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Leia a configuração e os registros de todo o período antes de interpretar a linha do tempo escolhida ou agir sobre uma linha suspeita. <a class="workflow-map-full" href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/analytics-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. No app web do dosya, abra **Compartilhado** e escolha **Meus**. Busque por **Filtrar por nome ou pessoa…** e filtre por **Tudo**, **Ativa**, **Expira em breve**, **Expirado** ou **Revogado**. A célula **Acessos** mostra acessos de toda a vida do link e downloads abaixo. Registre esses números, se precisar, antes de abrir a linha. O detalhe fica em `/shared/{link_id}` e não repete os contadores.
2. Confirme o nome, o tamanho, a região, o remetente e o tempo desde a criação no cabeçalho. O status vira **Expiring** com menos de três dias restantes, **Expirado** após vencer e **Revogado** após revogação definitiva. A faixa da URL diz **Aberto a qualquer pessoa com a URL**, **Restrito aos endereços convidados: N** ou **Este link não funciona mais**.
3. Leia a frase de exposição. Em uma URL pública, o dosya conta visitantes distintos por hash irreversível do IP e avisa que você não sabe quem são. Visitas repetidas pelo mesmo hash são deduplicadas para sempre. Em uma URL restrita, conta emails convidados que comprovaram acesso à caixa de entrada com código de uso único antes da entrega dos bytes do arquivo.
4. Em **Acessos ao longo do tempo**, escolha **7d**, **30d** ou **90d**. O padrão é 30 dias. **Primeiros acessos** conta a primeira abertura observada de cada hash, e **Downloads** conta cada download registrado sem essa deduplicação. O seletor só muda o gráfico. A exposição, o alcance e o total de acessos não mudam. Os totais da lista ficam em **Compartilhado**.
5. Interprete o gráfico vazio com precisão. Antes de qualquer tráfego registrado, a seção diz **Nenhum registro ainda** e **Ainda não há dados para o gráfico. O primeiro acesso aparecerá aqui em até um minuto.** Quando há atividade fora do período, diz **Nenhum acesso nos últimos N dias. Tente um intervalo maior.**
6. Confira **Registro de acessos — Cada acesso e download, dos mais recentes aos mais antigos**. O endpoint carrega até 25 linhas por vez, e a página não tem botão para carregar mais. **Tudo**, **Aberturas** e **Downloads** filtram localmente as linhas carregadas. **Exibindo X de Y eventos** compara a quantidade de linhas exibidas com a de todo o período.
7. Use **Quando**, **Evento**, **Visitante**, **País** e **Aparelho** de cada linha. O valor de **Visitante** corresponde aos oito primeiros caracteres de um hash de IP ou `unknown`. O hash completo e o endereço bruto não chegam ao navegador. País é o código de duas letras da borda. Um valor indisponível tem a dica **Dado desconhecido neste evento**. Nomes de aparelho e navegador vêm da identificação do cliente (user-agent) salva.
8. Confira à direita o encerramento ou a validade, o modo de acesso, a proteção por senha e **Downloads**. A política mostra **Permitido** ou **Só leitura**. O painel não mostra o limite máximo de downloads, a quantidade restante nem o total de toda a vida do link.
9. Em um link restrito, **Convidados** mostra cada email como **Verificado** ou **Não aberto**. “Verificado” registra a primeira aceitação do código, não cada acesso. O dosya não liga um evento específico ao email, mesmo quando só destinatários nomeados são permitidos.
10. Leia **Quem acessou** para a distribuição de aparelhos e navegadores de visitantes distintos. O limite é 5.000 visitantes. Países vêm das linhas mais recentes carregadas, agrupando eventos antigos ou não localizáveis como desconhecidos. Não trate os dados de país como um relatório geográfico de todo o período.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Análises por link com status, linha do tempo, registro anônimo de acessos, controles, convidados e alcance." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A página combina registros de toda a vida do link com a linha do tempo limitada ao período. Rótulos e limites determinam que conclusão cada painel permite. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Acesso e erros

Não há exigência de plano separado de análises. Você precisa ser membro e ter o item compartilhado no escopo de pastas permitido. **view_own_shares** permite inspecionar links que criou. O link de um colega exige **view_all_shares**. Itens ocultos respondem como ausentes, sem revelar que existem.

Se o carregamento falhar, a página mostra **Este link de compartilhamento não está disponível**, seguido do detalhe da API ou **O link pode ter sido excluído ou você pode não ter permissão para vê-lo.** Use **Voltar a Compartilhados** e reabra a linha. O servidor pode informar **Share link not found**, **Associated resource not found**, **Not a member**, **You don't have permission to view share links** ou **You don't have permission to view this share link**. Só os períodos 7, 30 e 90 são válidos. Outro valor é recusado como **range must be one of 7, 30, 90**.

## Responda à atividade inesperada

Compare os horários com o público e a política desejados. Se precisar parar o acesso, selecione **Revogar**, leia **Revogar este link?** e confirme só após aceitar que quem tem o link perde o acesso imediatamente, o registro permanece e a ação é irreversível. Revogar não apaga cópias já baixadas.

## Resultado esperado

Você explica quais números são de todo o período, quais pertencem ao intervalo escolhido, como eventos diferem de destinatários e onde há amostragem. Consultar análises não altera o link nem envia notificação.

## Guias relacionados

- [Inspecione um evento de acesso](/sharing/share-access-event)
- [Leia as contagens de visitantes](/sharing/share-read-visitors)
- [Entenda os limites de exportação das análises](/sharing/export-analytics)
- [Audite uma entrega sensível](/sharing/audit-delivery)
- [Revogue um link de compartilhamento](/sharing/revoke-link)
