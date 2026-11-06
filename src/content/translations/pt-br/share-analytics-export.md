---
{
  "articleId": "hc-share-analytics-export",
  "locale": "pt-br",
  "revision": 1,
  "title": "Registre as análises de compartilhamento com segurança",
  "summary": "Entenda por que ainda não é possível exportar análises por link, o que o registro visível de 25 linhas contém e quais dados podem ser registrados com segurança.",
  "category": "sharing",
  "articleSlug": "export-analytics",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado na interface local de análises, API, contrato do repositório e gerador de exportação de conta: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/lib/repo/repo-d1/shares.ts, apps/api/src/lib/repo/contract/shares.contract.unit.test.ts, apps/api/src/lib/account/export/report.ts. Nenhuma exportação em produção foi tentada. Conferência pontual do código em 2026-10-23 com apps/web/src/pages/share-analytics.tsx e apps/api/src/pages/api/shares/[id]/analytics.ts: não há ação de exportação por link. O título agora descreve registrar ou capturar manualmente os dados visíveis limitados. Instruções do corpo e data original da revisão do artigo completo mantidas. Nenhuma exportação em produção tentada.",
  "related": [
    "hc-share-analytics",
    "hc-workspace-activity"
  ],
  "keywords": [
    "exportar análises",
    "relatório CSV de compartilhamento",
    "relatório de atividade de downloads",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "735ea521b635dacef221f675e0146dac2fd65e07720dfe027c7bf51be68b876e"
}
---
O dosya ainda não oferece CSV, planilha nem ação de download das análises de um link. A página serve para revisar, e o registro de acessos carrega só os 25 eventos mais recentes. Não apresente uma captura de tela ou uma tabela copiada como exportação completa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/export-analytics-workflow-map-2026-10-14.webp" alt="Fluxo de registros disponíveis: Compartilhado, link escolhido, filtros de período e evento, limite de 25 linhas e anotações controladas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira o link escolhido no navegador e registre só os dados limitados que a página mostra. Não há controle de exportação por link. <a class="workflow-map-full" href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra o app web e selecione **Compartilhado → Meus**. Escolha a linha exata por nome do arquivo, região, validade e status. A célula **Acessos** também mostra o total de downloads de toda a vida do link. Registre os valores da lista se precisar. O detalhe das análises não repete os contadores.
2. Confira a barra da URL e o cabeçalho antes de registrar. A página identifica o arquivo ou a pasta, o remetente, o horário de criação e o estado **Ativa**, **Expiring**, **Expirado** ou **Revogado**. Um conjunto usa o nome do primeiro arquivo. Guarde o identificador quando houver conjuntos parecidos.
3. Defina **7d**, **30d** ou **90d** acima de **Acessos ao longo do tempo**. A escolha só muda o gráfico diário de **Primeiros acessos** e **Downloads**. A exposição, o alcance, a lista de destinatários e o total de acessos não se limitam à janela. Totais de acessos e downloads de toda a vida do link ficam na linha de **Compartilhado**.
4. Em **Registro de acessos**, use **Tudo**, **Aberturas** ou **Downloads**. Filtram no navegador as 25 linhas já recebidas, das mais recentes às antigas. Não buscam todos os eventos correspondentes. Leia **Exibindo X de Y eventos** para diferenciar linhas visíveis do total.
5. Se o revisor precisar, registre o identificador, o status atual, o período do gráfico, os totais da lista anotados antes, a frase **Exibindo X de Y eventos** e só os dados visíveis necessários. Cada linha tem **Quando**, **Evento**, **Visitante** com um identificador opaco de oito caracteres ou `unknown`, o país de duas letras ou um marcador de indisponível e **Aparelho** com os dados interpretados.
6. Marque como observação parcial do navegador se `Y` passar de 25. Resumos por país também vêm das linhas carregadas. Alcance por aparelho e navegador pode cobrir até os primeiros 5.000 visitantes distintos e mostra **Contagem dos primeiros 5.000 visitantes.** quando o limite se aplica.
7. **Nota sobre registros:** Guarde análises capturadas manualmente no sistema privado aprovado da organização e remova cópias temporárias após o período de revisão. Identificadores de visitantes, emails e horários são dados operacionais, mesmo sem IPs brutos nesta página.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Análises de compartilhamento como referência de registros só no navegador, sem relatório completo para baixar." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A visão geral permite revisar um momento específico, mas a tabela dos 25 acessos mais recentes não comprova o histórico completo. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## A exportação da conta é diferente

O arquivo de exportação de dados da conta contém `sharing.csv` com registros de links e solicitações de arquivos e `activity.csv` com ações de auditoria do espaço de trabalho. Não inclui as linhas `share_views` do registro de acessos das análises. Gerar esse arquivo não contorna a ausência de exportação de análises por link.

Links com destinatários nomeados também não identificam o destinatário de cada acesso ou download. A lista comprova quais emails foram verificados por código de uso único, mas os eventos são anônimos, pois a linha de visualização salva não tem coluna de destinatário.

## Se a página estiver indisponível

**Este link de compartilhamento não está disponível** pode indicar registro ou recurso associado ausente, item oculto para você, fora do escopo de pastas ou função sem acesso. O criador do link pode usar **view_own_shares**. Ver o link de um colega exige **view_all_shares**. Recusas da API incluem **You don't have permission to view share links** e **You don't have permission to view this share link**.

## Resultado esperado

O revisor tem uma observação limitada daquele link, identificada como tal, sem uma “exportação” imprecisa. A página não gera um arquivo, não contata destinatários nem muda configurações do link.

## Guias relacionados

- [Leia as análises do link de compartilhamento](/sharing/analytics)
- [Inspecione um evento de acesso](/sharing/share-access-event)
- [Confira eventos de download](/sharing/share-review-download-events)
- [Leia a atividade do espaço de trabalho](/workspaces/activity)
