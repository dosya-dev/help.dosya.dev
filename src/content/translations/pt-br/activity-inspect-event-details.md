---
{
  "articleId": "hc-activity-inspect-event-details",
  "locale": "pt-br",
  "revision": 1,
  "title": "Inspecione os detalhes dos eventos de atividade",
  "summary": "Expanda uma atividade do espaço de trabalho para ver data e hora, origem, resultado, recurso, aparelho e identificadores disponíveis, sem expor nomes ocultos.",
  "category": "workspaces",
  "articleSlug": "activity-inspect-event-details",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts e packages/test-harness/tests/activity.int.test.ts. O comportamento em produção não foi alterado.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles"
  ],
  "keywords": [
    "consultar detalhes de eventos de atividade",
    "registro de atividades do espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "20f64e8ef9cbffc5afc868464a6ad5d312f0e346f8a16ef55885dd6ee1bd6d24"
}
---
Expandir uma linha de atividade oferece contexto para a investigação. A API omite os campos e os nomes de recursos que você não tem permissão para receber.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" alt="Consulta de atividades em quatro etapas: permissões dos filtros, data e hora expandidas, dados de investigação retornados e comparação com o estado atual do recurso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Filtre os eventos, expanda a linha escolhida, registre apenas os campos retornados pela dosya e compare o recurso atual, sem reescrever o resultado histórico. <a class="workflow-map-full" href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Selecione o espaço de trabalho correto e abra **Atividades**.
- Sua função precisa de **Ver atividades**. Um membro restrito a uma pasta não pode abrir a página de todo o espaço de trabalho.
- Tenha em mãos o horário aproximado, o autor da ação, a ação ou o nome do recurso. A página carrega 30 linhas por vez.

## Etapas

1. Use **Categoria**, **Membro** e **Ação** para restringir os eventos. Mudar um filtro faz a lista voltar à página 1.
2. Selecione a linha que corresponde ao autor, ao horário relativo, à descrição da ação e ao nome visível do recurso.
3. Expanda a linha e leia **Quando**, que mostra a data e hora locais e quanto tempo passou.
4. Registre **Onde**, **Aparelho**, **Origem** e **Resultado** apenas se aparecerem. O app não reconstrói o contexto ausente.
5. Copie o valor de **Recurso** ou **Sessão** que estiver visível e mantenha os valores de IP e sessão em sigilo.
6. Abra o recurso vinculado, se disponível, e compare o estado atual com o resultado registrado antes de tirar conclusões.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Referência de “Inspecione os detalhes dos eventos de atividade”: atividades do espaço de trabalho da dosya, com filtros de categoria, membro e ação." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referência de “Inspecione os detalhes dos eventos de atividade”: atividades do espaço de trabalho da dosya, com filtros de categoria, membro e ação. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que a linha expandida pode mostrar

**Onde** combina o IP de origem registrado com dados aproximados de cidade e país, quando disponíveis. **Aparelho** é obtido a partir da identificação do cliente (user-agent). **Resultado** pode incluir um motivo. Falhas e recusas também ganham um indicador visível. Nem todo evento contém todos os campos.

Nos eventos de outros membros, o servidor remove dados de investigação sensíveis se você não tiver o acesso necessário às atividades. Recursos ocultos ou bloqueados podem ficar sem nome, mas o evento permanece. Um registro de auditoria informa o resultado de uma requisição. Ele não é uma cópia do arquivo, um rastreamento de pacotes nem uma ferramenta de recuperação.

## Resultado esperado

O evento escolhido fica identificado pelo autor da ação, pela ação, pela data e hora e pelo contexto permitido. Nomes restritos e dados de investigação continuam ausentes, e o recurso atual é conferido separadamente.

## Solução de problemas

**Não foi possível carregar as atividades.** Confirme **Ver atividades**, peça a um administrador autorizado que remova a restrição a uma pasta e use **Tentar novamente**.

**Nenhuma atividade encontrada.** Selecione **Limpar filtros** e volte pelas páginas de resultados mais antigos.

**O nome de um recurso está vazio.** Um item existente ou na lixeira pode estar oculto ou dentro de uma pasta bloqueada. Eventos de arquivos e pastas eliminados permanentemente mantêm os nomes registrados. Destinos de links ou grupos não resolvidos são removidos por precaução.

## Guias relacionados

- [Veja a atividade do espaço de trabalho](/workspaces/activity)
- [Entenda as funções do espaço de trabalho](/workspaces/roles)
