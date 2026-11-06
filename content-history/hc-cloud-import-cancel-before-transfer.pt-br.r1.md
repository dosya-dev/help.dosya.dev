---
{
  "articleId": "hc-cloud-import-cancel-before-transfer",
  "locale": "pt-br",
  "revision": 1,
  "title": "Cancelar uma importação da nuvem antes da transferência",
  "summary": "Saia do seletor do provedor antes de existir uma tarefa, entenda o que Cancelar limpa e confira que a descoberta na nuvem e a transferência de arquivos não começaram.",
  "category": "integrations",
  "articleSlug": "cloud-import-cancel-before-transfer",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/stores/cloud-imports.ts, apps/api/src/pages/api/cloud/imports/index.ts. O comportamento de “Cancelar uma importação da nuvem antes da transferência” em produção não foi testado. Esta revisão aguarda publicação. Correção do momento de envio conferida em 2026-10-22 em apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/stores/cloud-imports.ts e apps/api/src/pages/api/cloud/imports/index.ts: o servidor insere a tarefa antes de retornar sucesso, e o navegador só mostra o aviso de início após a promessa de criação ser resolvida. A falta de resposta após o envio não prova que a tarefa não existe. Os botões de importação específicos também foram conferidos nas três páginas de integração dos provedores. A data lastReviewed do artigo completo não mudou.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "cancelar importação da nuvem antes da transferência",
    "controles dos provedores de importação da nuvem",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "01c9b53253776c9319cec852b07e60555246f323cdc44b548ec2f576381c8d45"
}
---
Use este procedimento só enquanto a seleção ainda não foi enviada no seletor **Import from …**. Antes de tocar em **Importar**, as linhas marcadas só ficam no navegador. O servidor pode criar uma tarefa antes de o navegador receber **Importação iniciada**. Só a ausência do aviso não prova que a tarefa não existe.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" alt="Fluxo em quatro etapas para cancelar a importação da nuvem antes da transferência: confirmar ausência de Import started e manter a requisição sem envio, escolher Cancel sem tocar em Import ao fechar, reabrir o seletor do provedor e conferir Home e 0 selected. Se apareceu Import started, cancelar a tarefa ativa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Confirme que não apareceu Import started e mantenha a requisição de criação sem envio” e termina com “Se apareceu Import started, use o cancelamento de tarefa ativa”. <a class="workflow-map-full" href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Antes de agir, confirme que não acionou **Importar** para esta seleção e que não há requisição de início em andamento. Um botão ativo ou a ausência do aviso não prova que uma requisição anterior não criou uma tarefa.
2. Anote os nomes remotos que pode querer depois. Fechar o seletor de importação da nuvem descarta o caminho de navegação e as linhas marcadas.
3. Escolha **Cancelar** no rodapé ou feche o diálogo. Não toque em **Importar** enquanto ele fecha.
4. Reabra o seletor pelo botão de importação específico na mesma página do provedor. Confira o caminho de navegação começando em **Início**, com `0 selected`.
5. Confira a página do provedor e a barra lateral de Integrações. Nenhuma deve mostrar um indicador de descoberta ou importação da nuvem em andamento dessa seleção abandonada.
6. Se acionou **Importar**, viu **Importação iniciada** ou não sabe se a requisição foi aceita, atualize a página do provedor e confira tarefas ativas e o destino antes de tentar de novo. Para uma tarefa ativa existente, siga o guia de cancelamento de tarefa ativa. Fechar o seletor não a cancela.

Se a seleção não foi enviada, fechar o seletor não chama a API em `/api/cloud/imports`. Assim, não cria pastas, arquivos, registro da tarefa nem cobrança de armazenamento. Só o estado da seleção não enviada é descartado definitivamente. Você terá de navegar e marcar os itens remotos de novo. O **Cancelar** do rodapé é diferente do **Cancelar** no cartão de progresso, que para uma tarefa no servidor.

## Resultado esperado

Ao reabrir, o seletor mostra **Início**, nenhuma caixa marcada e `0 selected`. Não aparece novo cartão de progresso nem aviso de conclusão de importação da nuvem. A conta do provedor continua conectada, pois cancelar o rascunho não encerra a conexão OAuth.

## Guias relacionados

- [Conectar uma conta da nuvem](/integrations/connect-cloud-account)
- [Navegar nos arquivos do provedor](/integrations/cloud-import-browse-provider)
