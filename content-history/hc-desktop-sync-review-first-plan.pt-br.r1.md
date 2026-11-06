---
{
  "articleId": "hc-desktop-sync-review-first-plan",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira o plano da primeira sincronização no computador",
  "summary": "Confira as pastas, o modo, os conflitos, as exclusões e a estimativa de contagem da pasta grande antes de iniciar. O dosya não tem uma lista de simulação das operações planejadas.",
  "category": "desktop",
  "articleSlug": "desktop-sync-review-first-plan",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código verificado localmente em 2026-10-15 em apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/folder-estimate.ts e apps/desktop/src/main/sync/planner.ts. O assistente da versão lançada em produção não foi executado novamente.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "computador sincronização conferir primeiro plano",
    "planejamento da sincronização no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 6,
  "sourceHash": "f4162c94e71b965f3f206e55bfd12db0a064716ac47a38612e9c5f78f7a3670f"
}
---
O dosya não tem tela de simulação que liste cada envio, download, conflito ou exclusão planejado. A conferência segura ocorre no assistente **Adicionar pasta para sincronizar**, seguida de uma primeira transferência pequena e controlada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas da primeira sincronização: confirmar os dois caminhos de pastas, reiterar como o modo exclui arquivos, conferir padrões de exclusão e examinar as primeiras operações em Activity." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirme caminhos, comportamento de exclusão e padrões excluídos antes de **Iniciar sincronização** começar o trabalho. Depois, examine as primeiras operações em **Atividade**. <a class="workflow-map-full" href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Faça backup de dados locais valiosos e use um destino na nuvem cujo conteúdo você conheça. Prepare uma pasta pequena de teste se a vinculação de pastas completa puder causar transferências ou exclusões custosas.

A estimativa da contagem de arquivos e pastas é apenas uma orientação e não prevê bytes. O dosya avisa ao encontrar pelo menos 50.000 arquivos ou uma verificação truncada e exige **Sincronizar mesmo**. A estimativa é interrompida após 200.000 entradas ou cinco segundos, ignora links simbólicos e não conta diretórios ilegíveis. As contagens exibidas podem estar incompletas.

## Etapas

1. Em **Adicionar pasta para sincronizar**, confirme exatamente a **Pasta na nuvem** e a **Pasta local**, inclusive se a escolha na nuvem é **Raiz (espaço de trabalho inteiro)**.
2. Selecione um modo pelo nome e revise seu comportamento de exclusão antes de continuar: **Completa**, **Enviar para a nuvem**, **Proteger e enviar**, **Receber da nuvem** ou **Salvar no aparelho**.
3. Ao usar **Completa**, escolha **Manter as duas cópias** para arquivos independentes no mesmo caminho ou **Última gravação prevalece** só quando as datas e horas forem confiáveis.
4. Confira **Arquivos e pastas excluídos** e acrescente padrões para dados gerados, segredos, caches ou outros caminhos que devem ficar de fora.
5. Leia a estimativa de contagem de arquivos e pastas. Para uma verificação grande ou truncada, valide a estrutura local antes de ativar **Sincronizar mesmo**.
6. Selecione **Iniciar sincronização** só para o escopo controlado. Use **Atividade** e **Problemas** para examinar as primeiras operações reais.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Referência de “Conferir o plano da primeira sincronização no computador”: escolha do modo no dosya para pasta local e destino no espaço de trabalho." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Referência de “Conferir o plano da primeira sincronização no computador”: escolha do modo no dosya para pasta local e destino no espaço de trabalho. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O botão cria a vinculação de pastas e inicia o trabalho imediatamente. Não há uma lista intermediária para aprovar. Uma amostra descartável é a única forma confiável de observar o modo escolhido antes de aplicá-lo a conteúdo valioso.

## Resultado esperado

A amostra inicial segue a direção, a regra de exclusão, a política de conflitos e os padrões excluídos escolhidos. **Atividade** fornece o registro após o início, e **Problemas** identifica o trabalho que exige intervenção.

Se a estimativa parecer pequena demais para ser plausível, confira diretórios inacessíveis e links simbólicos, em vez de tratá-la como inventário. Cancele o assistente e restrinja a raiz selecionada antes de qualquer transferência começar.

## Guias relacionados

- [Modos de sincronização](/desktop/sync-modes)
- [Configure uma pasta de sincronização](/desktop/sync-folder)
