---
{
  "articleId": "hc-desktop-sync-workspace-quota",
  "locale": "pt-br",
  "revision": 1,
  "title": "Recupere a sincronização com o armazenamento do espaço de trabalho cheio",
  "summary": "Identifique o limite exato de armazenamento da conta, do espaço de trabalho ou do membro, libere ou aumente a capacidade e confira se o envio bloqueado no computador é concluído.",
  "category": "desktop",
  "articleSlug": "desktop-sync-workspace-quota",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código verificado localmente em 2026-10-15 em apps/desktop/src/main/sync/remote-client.ts, apps/api/src/lib/quota.ts, apps/api/src/lib/upload/measured-quota.ts, apps/desktop/src/renderer/pages/DashboardPage.tsx, apps/desktop/src/renderer/pages/WorkspaceDashboardPage.tsx, apps/desktop/src/renderer/pages/SettingsPage.tsx e apps/desktop/src/renderer/pages/FileBrowserPage.tsx. Limites de armazenamento em produção não foram alterados.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "computador sincronização cota do espaço de trabalho",
    "computador detalhes de falha de sincronização",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "2fee4bad464ae7e9c258c92cafe72fd0ec2301178699a3ef96472b5271139da3"
}
---
Um envio no computador pode ser bloqueado pelo plano do proprietário da conta, pelo limite de armazenamento do espaço de trabalho ou pelo limite por membro. A mensagem exata do servidor identifica qual capacidade deve mudar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para envio bloqueado por cota: copiar o limite exato, identificar todo o escopo de armazenamento, excluir de Trash itens confirmados, permanentemente, se preciso, e conferir o arquivo na nuvem." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Resolva o limite indicado da conta, espaço de trabalho ou membro antes de **Repetir** no par. Confira caminho e tamanho do envio afetado. <a class="workflow-map-full" href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Abra o item com falha em **Sincronização** e preserve a mensagem completa. Mensagens comuns incluem:

- **You've used {used} of {limit} across all your workspaces. Empty the trash to free up space, or upgrade...**
- **This workspace has a {capGb} GB storage limit and this doesn't fit. Empty the trash here or raise the limit in workspace settings.**
- **You've reached your {N} GB per-member storage limit**
- **Another upload just filled the remaining space - try again.**

As telas de armazenamento do espaço de trabalho e da conta mostram uso, espaço livre e limite. Itens na lixeira ainda consomem capacidade até a exclusão permanente.

## Etapas

1. Copie da linha de problema no computador o caminho do arquivo com falha, seu tamanho em bytes e a mensagem completa de cota.
2. Consulte o uso de armazenamento da conta ou do espaço de trabalho indicado. Identifique se foi atingido o limite do plano do proprietário, do espaço de trabalho ou de armazenamento por membro.
3. Exclua permanentemente só itens da lixeira confirmados como descartáveis. **Excluir permanentemente** não pode ser desfeito.
4. Se precisar de mais capacidade, peça ao proprietário ou administrador do espaço de trabalho que aumente a configuração aplicável ao espaço de trabalho ou ao membro, ou ao proprietário da conta que mude para um plano maior.
5. Volte a **Sincronização** e use o único controle **Repetir** da vinculação após todos os erros listados estarem prontos para outra tentativa. Use **Sincronizar** só quando não houver lista de arquivos com falha.
6. Confirme que o envio aparece no caminho da nuvem com o tamanho esperado e que o erro de cota desaparece de **Problemas**.

Pode haver disputa por espaço quando outro envio consome os últimos bytes disponíveis entre a medição e a confirmação. Confira o uso atual antes de repetir aquele arquivo.

## Resultado esperado

Com capacidade suficiente dentro do limite aplicável, o envio na fila termina e o problema no computador desaparece. O objeto na nuvem fornece a comprovação final de caminho e tamanho.

Se só um proprietário ou administrador puder mudar a configuração, o membro deve enviar a ele a mensagem exata e o tamanho do arquivo a enviar. Tentar **Repetir** várias vezes não aumenta o armazenamento.

## Guias relacionados

- [Diagnostique problemas de sincronização](/desktop/sync-issues)
- [Resolva conflitos](/desktop/sync-conflicts)
