---
{
  "articleId": "hc-desktop-sync-existing-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Sincronize uma pasta local existente com segurança",
  "summary": "Vincule uma pasta existente sem perder os dados de nenhum dos lados. Escolha o modo e a regra de conflitos, comece com um backup e confira cada resultado da primeira sincronização.",
  "category": "desktop",
  "articleSlug": "desktop-sync-existing-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código verificado localmente em 2026-10-15 em apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/planner.ts, apps/desktop/src/main/sync/first-sync.test.ts, apps/desktop/src/main/sync/system-paths.ts e apps/desktop/src/renderer/pages/SyncPage.tsx. Este fluxo de trabalho da primeira sincronização não foi testado em produção.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "computador sincronizar pasta existente",
    "planejamento da sincronização no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "cd9823cfd447ca0867f8f2c017705bb60adbf6febe0aa3c3567fe7d8694c2e67"
}
---
Vincular duas pastas que já têm arquivos é uma mesclagem. O dosya não mostra uma simulação antes de **Iniciar sincronização**. Faça backup dos dados locais insubstituíveis e escolha as regras de exclusão e conflitos antes de criar a vinculação de pastas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para vincular pasta existente: fazer backup local, escolher os dois caminhos, selecionar Protect & Upload ou Full Sync e conferir um arquivo conhecido." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Faça backup da pasta local, confirme os dois caminhos e o lado de referência principal e confira um resultado conhecido na nuvem. <a class="workflow-map-full" href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Abra **Sincronização** no app para computador atual e entre no espaço de trabalho desejado. Uma pasta local não pode se sobrepor a outra raiz de sincronização configurada. O dosya rejeita a seleção e pede que você remova a vinculação existente ou escolha outra pasta.

O ponto de partida mais seguro para uma pasta local cujo conteúdo deve chegar à nuvem é **Proteger e enviar**. Ele envia alterações locais e nunca exclui arquivos da nuvem. Use **Completa** só quando alterações locais e da nuvem, inclusive exclusões, devam seguir nos dois sentidos.

## Etapas

1. Copie a pasta local importante para outro local de backup, fora de todas as raízes de sincronização do dosya.
2. Em **Sincronização**, selecione **Adicionar pasta para sincronizar**, escolha o destino em **Pasta na nuvem** e o caminho existente em **Pasta local**.
3. Selecione **Proteger e enviar** quando a pasta local for a referência principal. Escolha **Completa** só se itens exclusivos da nuvem devam ser baixados e exclusões devam ser replicadas nos dois sentidos.
4. Em **Completa**, deixe **Manter as duas cópias** selecionado se arquivos independentes puderem ter o mesmo caminho. Selecione **Última gravação prevalece** só após conferir as datas e horas.
5. Confira as exclusões e o tamanho da pasta e selecione **Iniciar sincronização**. Isso cria a vinculação e inicia o trabalho imediatamente.
6. Examine **Atividade**, **Problemas**, a pasta local e o destino na nuvem até um arquivo pequeno conhecido ter o caminho e os bytes esperados.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Referência de “Sincronizar uma pasta local existente com segurança”: escolha do modo de sincronização no dosya para pasta local e destino no espaço de trabalho." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Referência de “Sincronizar uma pasta local existente com segurança”: escolha do modo de sincronização no dosya para pasta local e destino no espaço de trabalho. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Na primeira sincronização **Completa**, um arquivo só local é enviado e um arquivo só na nuvem é baixado. Se os dois lados contêm o mesmo caminho de forma independente, **Manter as duas cópias** renomeia automaticamente a versão local como cópia de conflito com data e nome do aparelho e a envia. O ciclo seguinte restaura a versão da nuvem no caminho original. O dosya registra um aviso explicando que manteve as duas versões. Já **Última gravação prevalece** compara a data e hora de atualização na nuvem com a de modificação local e envia ou baixa o lado mais recente.

## Resultado esperado

A vinculação aparece em **Sincronização**, e o item de teste chega ao destino esperado. Conteúdo só na nuvem não é confundido com uma exclusão na reconciliação inicial. **Manter as duas cópias** deixa dois arquivos nomeados, sem descartar nenhuma versão.

Se o dosya informar que a pasta está dentro de outra pasta sincronizada, contém uma ou é igual a ela, remova a vinculação conflitante ou escolha um caminho local sem sobreposição. Remover uma vinculação interrompe a sincronização, sem excluir arquivos de nenhum lado.

## Guias relacionados

- [Modos de sincronização](/desktop/sync-modes)
- [Configure uma pasta de sincronização](/desktop/sync-folder)
