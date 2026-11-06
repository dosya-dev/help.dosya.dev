---
{
  "articleId": "hc-desktop-sync-conflict-loop",
  "locale": "pt-br",
  "revision": 1,
  "title": "Interrompa conflitos de sincronização recorrentes no computador",
  "summary": "Interrompa conflitos recorrentes da sincronização pausando as edições, comparando cópias de conflito, escolhendo um resultado de referência e conferindo se os dois lados permanecem iguais.",
  "category": "desktop",
  "articleSlug": "desktop-sync-conflict-loop",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferido localmente com apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/deletion-guard.ts, apps/desktop/src/main/sync/conflict-name.ts, apps/desktop/src/main/sync/conflict-name.test.ts e apps/desktop/src/main/sync/upload-metadata.ts. Não houve resolução nem exclusão de arquivos em produção.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "computador conflitos de sincronização recorrentes",
    "detalhes de falhas na sincronização no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "31a2a432e33d43034ce0ea1c0e8939eda8970807ffd39f02287c867e36e68784"
}
---
Um conflito pode voltar quando outro editor ou dispositivo continua alterando o mesmo caminho. Primeiro interrompa novas gravações. Depois escolha entre a versão original na nuvem e a cópia de conflito local com data e hora.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" alt="Quatro quadros: pausar gravações concorrentes, comparar as duas versões, aceitar que Keep remote tente a lixeira e exclua permanentemente se ela recusar e retomar sem outro conflito." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Pare todas as gravações antes de escolher o conteúdo. Trate Keep remote como potencialmente irreversível se a lixeira do sistema recusar a operação. <a class="workflow-map-full" href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de começar**

- Identifique todos os dispositivos ou editores que alteram o caminho e salve o trabalho ainda não salvo.
- Uma resolução pode substituir a versão na nuvem com um envio, remover um arquivo local ou criar outra cópia. **Manter na nuvem** tenta primeiro a lixeira do sistema e depois exclui permanentemente o arquivo local se a lixeira recusar.

## Etapas

1. Abra **Sincronização → Visão geral**, encontre a vinculação afetada e escolha **Pausar**. Pare de editar o mesmo caminho nos outros dispositivos antes de resolver qualquer coisa.
2. Abra **Problemas**. Com a estratégia padrão **Manter as duas cópias**, o dosya costuma resolver automaticamente e mostrar um aviso de cópia de conflito com **Mostrar as duas versões**.
3. Selecione **Mostrar as duas versões** e compare o caminho original com `name (conflict copy YYYY-MM-DD HH-MM-SS from Device).ext`. Sufixos numéricos impedem que cópias do mesmo segundo sobrescrevam umas às outras.
4. Num cartão pendente, use **Manter local** só quando quiser substituir a versão na nuvem pelos bytes locais. Essa escolha explícita envia sem a proteção de versão baseada na versão antiga que causou o conflito.
5. Escolha **Manter na nuvem** só quando a cópia na nuvem for a referência. O dosya tenta mover o arquivo local registrado para a lixeira do sistema. Se ela recusar, exclui o arquivo permanentemente. Em ambos os casos, remove seu registro do índice local e solicita uma consulta imediata. Escolha **Manter ambas** para renomear e enviar a versão local.
6. Exclua uma duplicata indesejada só após o conteúdo desejado estar em segurança. Depois retome a vinculação com apenas um editor ou dispositivo fazendo gravações. Confirme que nenhum novo aviso de cópia de conflito ou cartão pendente volta no ciclo seguinte.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-issues-verified-2026-10-11.webp" alt="Sync Issues do app com avisos de cópia de conflito e cartões de conflito pendente que mostram as ações disponíveis." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Use Issues para distinguir dois arquivos preservados automaticamente de um conflito que ainda espera uma escolha. <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O arquivo no caminho contém o conteúdo escolhido ou as duas versões com nomes distintos permanecem juntas de propósito. Uma ação **Manter na nuvem** bem-sucedida pode deixar a versão local descartada na lixeira do sistema ou removê-la permanentemente se a lixeira estiver indisponível. Uma resolução com falha recoloca o cartão do conflito.

Se continuarem aparecendo cópias, pause de novo e encontre quem ainda grava no arquivo. Cópias de conflito repetidas evidenciam divergência contínua. Não indicam que você deve continuar excluindo o arquivo que parecer mais recente.

## Guias relacionados

- [Diagnostique problemas de sincronização](/desktop/sync-issues)
- [Resolva conflitos](/desktop/sync-conflicts)
