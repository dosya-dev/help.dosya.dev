---
{
  "articleId": "hc-batch-move-files",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mover vários arquivos juntos",
  "summary": "Mova uma seleção mista de arquivos e pastas no dosya, entenda resultados parciais e pares de Live Photos e resolva conflitos de permissão ou destino.",
  "category": "files",
  "articleSlug": "batch-move-files",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com base em apps/web/src/pages/files.tsx, apps/web/src/lib/bulk-run.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/files/[id]/move.ts e apps/api/src/pages/api/folders/[id]/move.ts. O comportamento em produção não foi testado nesta atualização da documentação.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "mover arquivos em lote",
    "ações de arquivos em lote",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "de32d9ef2c222d99500b7b60d9c1a54c05261c46a87afa24413b19adbbede757"
}
---
Mover uma seleção muda a pasta superior de cada item no mesmo espaço de trabalho. O dosya não copia os bytes dos arquivos ao mover. Uma seleção mista é processada item por item, então uma recusa não desfaz o que já foi movido.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" alt="Fluxo de mover em lote no dosya: da seleção mista ao seletor de destino e às contagens de movidos e ignorados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Um lote misto executa uma movimentação por linha selecionada e informa quantos foram movidos ou ignorados após todas as requisições terminarem. <a class="workflow-map-full" href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Abra **Arquivos** no espaço de trabalho desejado. O seletor de destino fica nesse espaço de trabalho. Este fluxo de trabalho não move itens entre espaços de trabalho.
- Mover arquivos exige a permissão `upload_files` da função. Mover pastas exige `rename_folders`. O botão **Mover** aparece com qualquer uma delas. Assim, uma seleção mista pode conter linhas que sua função não permite mover.
- Desbloqueie o arquivo selecionado, suas pastas ancestrais e o destino quando necessário. Não é possível mover conteúdo para dentro ou para fora de um backup bloqueado do WordPress, nem reorganizá-lo dentro desse backup.
- Confira se há arquivos ou pastas com o mesmo nome no destino. O dosya não mescla nem substitui ao mover.

## Passos

1. Marque as caixas dos arquivos e pastas. Use **Marcar tudo** só após conferir a pasta atual, os filtros e a página.
2. Leia a contagem da seleção na barra de ações em lote e escolha **Mover**.
3. Em **Mover para a pasta**, abra o destino desejado ou deixe o seletor na raiz do espaço de trabalho. O seletor omite uma única pasta que esteja sendo movida, mas permite navegar por descendentes. O servidor recusa esse ciclo.
4. Escolha **Mover**. O cliente web mantém até seis requisições de itens em andamento. Uma imagem de Live Photo selecionada também move seu vídeo vinculado, mas o vídeo extra não entra na contagem da seleção.
5. Leia a notificação de conclusão. A web mostra **Movidos** se todas as linhas selecionadas forem movidas, ou **Movimentação concluída** com “Movidos: N. Ignorados: M” após conclusão parcial. Essas contagens não incluem a requisição extra do vídeo da Live Photo. Assim, **Movidos** pode aparecer mesmo se a movimentação desse vídeo falhar.
6. Abra a origem e o destino. Confirme que cada item esperado aparece uma vez, que cada imagem de Live Photo selecionada chegou junto de seu vídeo e que cada linha ignorada continua na origem.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Visão de Files do dosya usada para comparar a origem de uma movimentação em lote com o destino escolhido." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confira o caminho final na lista de arquivos atualizada, pois os itens movidos com sucesso não voltam à origem quando outro é ignorado. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Cada arquivo movido mantém ID, bytes, versões e uso de armazenamento, mudando só a referência de pasta. Uma pasta movida leva toda a sua subárvore à nova pasta superior. Os links existentes apontam para os mesmos IDs. As listagens de sincronização ou WebDAV são atualizadas para os caminhos antigo e novo.

## Solução de problemas

- **“File is already in this folder” ou “Folder is already here.”** Escolha outro destino. Esse item permanece onde estava.
- **Um item com o mesmo nome impede mover.** Arquivos retornam **A file with this name already exists in the target folder**. Pastas retornam **A folder with this name already exists in the target folder**. Renomeie um item antes de tentar de novo.
- **Uma pasta é ignorada.** Não escolha a própria pasta nem uma pasta abaixo dela. Os erros exatos de ciclo são **Cannot move a folder into itself** e **Cannot move a folder into its own subfolder**.
- **Só parte da seleção foi movida.** Permissões, restrição à subárvore, estado oculto, bloqueios e conflitos de destino são avaliados por item. Corrija as linhas ignoradas, selecione as que continuam na origem e mova de novo.
- **Uma Live Photo ficou dividida entre duas pastas apesar de “Movidos”.** O resultado na web ignora a requisição extra do vídeo vinculado. Localize a imagem e o vídeo, mova a parte restante ao destino desejado e confira o par ali.
- **O app para computador informa itens movidos após notificações de erro individuais.** Ele captura falhas por item e continua o lote. Use a origem e o destino atualizados como referência definitiva.

## Guias relacionados

- [Organizar arquivos](/files/organize-files)
- [Mover e renomear arquivos](/files/move-and-rename)
