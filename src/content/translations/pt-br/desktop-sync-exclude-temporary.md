---
{
  "articleId": "hc-desktop-sync-exclude-temporary",
  "locale": "pt-br",
  "revision": 1,
  "title": "Exclua arquivos temporários da sincronização no computador",
  "summary": "Exclua caminhos de cache, compilação, registros e temporários ao criar uma vinculação de pastas. Entenda os itens sempre ignorados e os limites para recriar vinculações.",
  "category": "desktop",
  "articleSlug": "desktop-sync-exclude-temporary",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/ignore-rules.ts, apps/desktop/src/main/sync/ignore-rules.test.ts, apps/desktop/src/main/sync/ipc-handlers.ts e apps/desktop/src/main/sync/index.ts. Nenhuma configuração de par em produção foi alterada.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "computador sincronização excluir temporários",
    "planejar sincronização no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "93595c164dadf0641f9e93d7e7ee119f528ebf07b60ffeab22924c66f346393d"
}
---
Na versão lançada do app para computador, só é possível configurar exclusões ao criar uma vinculação de pastas. Vinculações existentes não têm editor de exclusões. Para mudar os padrões, é preciso remover e recriar a vinculação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" alt="Quatro quadros: abrir Advanced, revisar as exclusões padrão, adicionar um padrão restrito aceito e remover e recriar um par existente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Defina regras exatas para arquivos temporários antes de Start syncing. Mudar um par existente apaga a configuração salva e o estado do índice. <a class="workflow-map-full" href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de começar**

- Identifique o caminho exato de cache, compilação, registro ou arquivo temporário a excluir da sincronização. Confirme que não contém material de origem que deva ficar na nuvem.
- Remover uma vinculação apaga seu índice local de sincronização e o estado de conflitos, mas não exclui a pasta local nem arquivos na nuvem.

## Etapas

1. Escolha **Sincronização → Adicionar pasta para sincronizar**, selecione os locais na nuvem e no computador, escolha um modo e avance até **Avançado**.
2. Revise **Arquivos e pastas excluídos** antes de adicionar algo. Os padrões visíveis já incluem `node_modules`, `.git`, `.env`, `*.log`, `*.part` e caminhos ancorados do sistema.
3. Digite o padrão aceito mais restrito e escolha **Adicionar**. Use um nome exato, um sufixo como `*.log`, um prefixo terminado em `*` ou um caminho absoluto ancorado como `/bin`. Não presuma suporte a qualquer combinação de curingas.
4. Remova os padrões dos itens que devem sincronizar ou escolha **Restaurar padrões** para restaurar a lista original. `/proc`, `/sys`, `/dev` e `/run` continuam ignorados, sejam quais forem as escolhas visíveis.
5. Escolha **Iniciar sincronização**. Arquivos internos `.dosya-sync-`, arquivos de bloqueio do Office/LibreOffice, backups de editores terminados em `~` e metadados AppleDouble continuam sempre ignorados, fora da lista editável.
6. Para uma vinculação existente, use **Remover** no menu e recrie-a com a lista corrigida em Avançado. A remoção apaga imediatamente a configuração e o estado do índice da vinculação. Espere uma nova varredura após recriá-la.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Página de modo de sincronização no computador, antes de exclusões em Advanced definirem quais itens temporários entram no novo par." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Escolha primeiro o comportamento de transferência e termine o novo par com sua lista exata de exclusões. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A nova vinculação salva os padrões escolhidos e omite os itens correspondentes na varredura e no monitoramento. A interface mostra **Pasta adicionada à sincronização** após criar a vinculação com sucesso.

Não há ação Salvar nem editor de padrões lançado para vinculações existentes. Remover uma vinculação mantém arquivos locais e na nuvem intactos, mas não é possível recuperar pelo registro da vinculação o índice local anterior, o estado da fila e os conflitos.

## Guias relacionados

- [Modos de sincronização](/desktop/sync-modes)
- [Configure uma pasta de sincronização](/desktop/sync-folder)
