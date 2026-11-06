---
{
  "articleId": "hc-cloud-import-troubleshoot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas de importação da nuvem",
  "summary": "Identifique erros de importação da nuvem com um item compatível, o destino exato e o resultado da tarefa. Resolva problemas de reconexão, cota ou conclusão parcial com segurança.",
  "category": "troubleshooting",
  "articleSlug": "cloud-imports",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 com base em apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/pages/api/cloud/imports/[id]/index.ts, apps/api/src/pages/api/cloud/imports/[id]/cancel.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/lib/cloud-import/sweep.ts. O comportamento em produção de “Resolva problemas de importação da nuvem” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-destination",
    "hc-cloud-import-progress",
    "hc-storage-usage"
  ],
  "keywords": [
    "erro de importação da nuvem",
    "erro de importação do Google Drive",
    "erro de importação do OneDrive",
    "erro de importação do Dropbox",
    "importação parcial",
    "problemas de importação",
    "problemas de armazenamento na nuvem",
    "ajuda do dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "e325398a238fc93f2916c83952976a3a4b4b8f583d551acba0678995763cb5da"
}
---
A importação da nuvem tem etapas distintas: navegar no provedor, autorizar o destino, descobrir os itens e fazer a transferência. Teste um item compatível para identificar qual etapa falhou.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram como conferir conta do provedor e destino da importação, acompanhar as contagens da tarefa ativa e tentar novamente com uma seleção de origem reduzida." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use uma importação controlada, suas contagens ativas e a notificação final para identificar erros de conta, destino, cota ou transferência. <a class="workflow-map-full" href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra a importação do Google Drive, OneDrive ou Dropbox e confira o e-mail conectado. Use **Conectar uma conta** se aparecer **Nenhuma conta conectada ainda.** ou **Reconectar** só quando o seletor pedir a reconexão da conta.
2. Em **Início**, selecione um arquivo comum compatível. Linhas com **Não é possível importar** ficam desativadas. Um documento nativo do provedor pode mostrar **Será importado como `.ext`**. Se a navegação no provedor atingir o limite de requisições, o seletor mostra a contagem regressiva e tenta de novo automaticamente.
3. Antes de **Importar**, leia `<count> selected - importing into <destination>` no rodapé. O destino é escolhido fora do navegador do provedor e exige participação no espaço de trabalho e `upload_files`.
4. Inicie o teste. Respeite **Select at least one file or folder** e o máximo de 500 raízes selecionadas. Guarde **Não foi possível iniciar a importação** e a mensagem exata da API se nenhuma tarefa for criada.
5. Acompanhe no cartão ativo, consultado a cada cinco segundos, os estados **Preparing import** e **Importando X de Y arquivos**. Ao terminar, o cartão desaparece: **Importação concluída** informa as quantidades de itens concluídos, ignorados e com falha. **Não foi possível importar** mostra o erro da tarefa. **Importação cancelada** identifica o provedor ou a conta de origem. A contagem regressiva do limite de requisições usa 30 segundos quando o provedor não informa um intervalo válido.
6. Confira os arquivos concluídos no dosya antes de remover os originais do provedor. Se a notificação de conclusão informar falhas ou itens ignorados, faça uma nova seleção reduzida a partir do seu próprio inventário de origem. A interface web não mostra os nomes desses itens presentes na resposta de detalhes da tarefa.

<figure class="help-screenshot"><a href="/screenshots/import-google-picker-selected-2026-10-11.webp"><img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="Seletor do Google Drive com uma seleção controlada e o destino no dosya indicado no rodapé." width="1429" height="799" loading="lazy" decoding="async" /></a><figcaption>O rodapé confirma a quantidade selecionada e o destino antes de criar a tarefa de importação. <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O arquivo de teste chega ao destino indicado ou a tarefa informa um resultado específico de reconexão, tipo incompatível, participação no espaço de trabalho, falta de permissão de envio (**No upload permission**), **Destination folder not found**, cota ou transferência.

A importação transfere blocos de 10 MiB, limita cada fluxo em memória a 32 MiB e permite três tentativas por item. Um limite de requisições do provedor não consome tentativa. Tarefas concluídas ainda podem informar itens com falha ou ignorados.

Cancelar ignora o trabalho pendente ou em processamento e aborta o estado ativo de envio em várias partes. Arquivos já concluídos permanecem. Uma tarefa terminada recusa o cancelamento com **Job is already `<status>`**. Cancelar não remove os arquivos já importados.

## Guias relacionados

- [Conecte uma conta na nuvem](/integrations/connect-cloud-account)
- [Escolha o destino da importação](/integrations/import-destination)
- [Acompanhe e confira uma importação](/integrations/import-progress)
- [Entenda o uso do armazenamento](/uploading/storage-usage)
