---
{
  "articleId": "hc-desktop-sync-plan-mode",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolha o modo de sincronização de uma pasta no computador",
  "summary": "Escolha entre cinco modos de sincronização do dosya no computador: decida qual lado pode mudar, quais exclusões se propagam e como o modo Completa resolve conflitos.",
  "category": "desktop",
  "articleSlug": "desktop-sync-plan-mode",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código verificado localmente em 2026-10-15 em apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/types.ts e apps/desktop/src/main/sync/planner.ts. Os efeitos destrutivos dos modos não foram testados em produção.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "computador planejar modo de sincronização",
    "planejamento da sincronização no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "45105cb6d19a11eb1a43f2e52d0e60faab537887e67fa03c33180385235f2c63"
}
---
O modo de sincronização define quais alterações passam de um lado ao outro e se uma exclusão de um lado pode remover um arquivo do outro. Escolha conforme a referência principal desejada antes de selecionar **Iniciar sincronização**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas dos modos de sincronização: escolher quem origina alterações, comparar exclusões nos modos de envio e de download e definir o tratamento de conflitos em Full Sync." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ajuste a origem das alterações, as regras de exclusão e a política de conflitos de **Completa** ao lado que deve controlar a pasta. <a class="workflow-map-full" href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Em **Sincronização**, selecione **Adicionar pasta para sincronizar** e escolha a pasta na nuvem e a pasta local. O dosya oferece os cinco modos no assistente do app para computador. Nenhuma opção separada do plano de assinatura controla essa lista.

- **Completa** replica alterações e exclusões nos dois sentidos.
- **Enviar para a nuvem** envia alterações e exclusões locais. Alterações na nuvem são ignoradas localmente.
- **Proteger e enviar** envia arquivos locais, mas nunca exclui conteúdo da nuvem.
- **Receber da nuvem** baixa alterações da nuvem e aplica exclusões da nuvem localmente. Alterações locais são ignoradas.
- **Salvar no aparelho** baixa arquivos da nuvem, mas nunca exclui conteúdo local.

## Etapas

1. Decida se a pasta local, a pasta na nuvem ou os dois locais podem originar alterações.
2. Decida separadamente se uma exclusão local pode remover dados da nuvem e se uma exclusão na nuvem pode remover dados locais.
3. Escolha **Proteger e enviar** para uma origem local que não deve excluir arquivos da nuvem, ou **Enviar para a nuvem** quando exclusões locais devem se propagar.
4. Escolha **Salvar no aparelho** para uma cópia local protegida, ou **Receber da nuvem** quando exclusões na nuvem também devem remover dados do aparelho.
5. Escolha **Completa** para controle nos dois sentidos e selecione **Manter as duas cópias** ou **Última gravação prevalece** para conflitos no mesmo caminho.
6. Inicie a sincronização no computador com um arquivo descartável e um teste de exclusão. Confira a direção das transferências e o comportamento de exclusão permitido pelo modo.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Referência de “Escolher o modo de sincronização de uma pasta no computador”: seleção do modo no dosya para pasta local e destino no espaço de trabalho." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Referência de “Escolher o modo de sincronização de uma pasta no computador”: seleção do modo no dosya para pasta local e destino no espaço de trabalho. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Modos de sentido único filtram operações de transferência e exclusão, mas um conflito no mesmo caminho ainda pode exigir atenção. **Proteger e enviar** é o padrão do assistente e tem o comportamento menos destrutivo na nuvem para uma nova vinculação de pastas.

## Resultado esperado

A alteração de teste vai só no sentido permitido pelo modo escolhido. Uma exclusão só afeta o lado oposto quando o modo inclui explicitamente a propagação de exclusões.

Se o teste funcionar de outra forma, pause ou remova a vinculação antes de acrescentar mais dados. Remover a vinculação interrompe sincronizações futuras e mantém os arquivos existentes no computador e na nuvem.

## Guias relacionados

- [Modos de sincronização](/desktop/sync-modes)
- [Configure uma pasta de sincronização](/desktop/sync-folder)
