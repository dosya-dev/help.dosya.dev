---
{
  "articleId": "hc-move-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mover uma pasta e seu conteúdo",
  "summary": "Mova uma árvore de pastas completa do dosya sem copiar dados. Resolva com segurança recusas por função, bloqueio de backup, mesmo nome, mesmo local ou ciclos.",
  "category": "files",
  "articleSlug": "move-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com base em apps/web/src/pages/files.tsx, apps/mobile/app/pick-destination.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/move.ts e apps/api/src/pages/api/folders/[id]/move.conflict.unit.test.ts. O comportamento em produção não foi testado nesta atualização da documentação.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "mover pasta",
    "gerenciamento de pastas",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "00e804a57807032ce94577f46b3a268331ef2aadc14399b318fe23130d811bfc"
}
---
Mover uma pasta muda sua pasta pai e leva toda a subárvore não excluída para outro ponto do mesmo espaço de trabalho. Não envia, duplica nem criptografa novamente os arquivos abaixo dela.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/move-folder-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho do dosya: mover pasta, caminho de navegação da origem, seleção de destino, verificação de ciclos e caminho atualizado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O destino vira a nova pasta pai da pasta raiz movida. Todos os arquivos e pastas aninhados continuam vinculados abaixo dela. <a class="workflow-map-full" href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Use uma função com `rename_folders`. O dosya usa essa permissão para movimentações estruturais de pastas.
- Para um membro com acesso restrito a uma pasta, a API exige que a pasta de origem esteja na subárvore atribuída. No destino, só verifica se é uma pasta não excluída e visível no mesmo espaço de trabalho. Um seletor do dosya pode limitar as opções exibidas, mas o endpoint de mover não aplica ao destino a verificação de acesso restrito usada na origem.
- Um backup bloqueado do WordPress não pode ser movido nem renomeado. Outra pasta não pode ser movida para dentro da árvore protegida dele.
- Procure uma pasta irmã de mesmo nome no destino. Mover nunca mescla duas árvores de pastas.

## Etapas

1. Em **Arquivos**, abra o menu da pasta de origem e escolha **Mover para...** na web ou no computador. No celular, a ação se chama **Mover para…**.
2. Em **Mover para a pasta** ou **Mover para…**, navegue até a nova pasta pai. Deixe o seletor no nível superior para mover a pasta para a raiz do espaço de trabalho.
3. Confira se o caminho de navegação do destino não está dentro da pasta de origem.
4. Escolha **Mover** ou **Mover para cá**. Aguarde **Movidos** na web, **Movido** no celular ou **Movido com sucesso** no computador.
5. Atualize a pasta pai de origem e confirme que a pasta saiu daquele nível.
6. Abra o destino, confira o novo caminho de navegação da pasta e examine uma amostra de arquivos e subpastas aninhados.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Seletor Move to folder do dosya para escolher uma pasta pai não excluída para toda uma subárvore de pastas." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Escolha a pasta pai que deve conter a raiz movida. Não é preciso selecionar as pastas e arquivos filhos separadamente. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A pasta mantém seu ID e nome armazenado. Todas as relações com descendentes ficam intactas. O armazenamento do espaço de trabalho não muda. Clientes baseados em caminhos veem o caminho antigo desaparecer e o novo aparecer após atualizar a listagem ou a cópia instantânea de sincronização.

## Solução de problemas

- **“You don’t have permission to move folders.”** Peça `rename_folders` a um administrador ou solicite a movimentação a um membro autorizado.
- **“Destination folder not found.”** O destino foi excluído, está oculto para sua função, é de outro espaço de trabalho ou está desatualizado no seletor. Atualize e escolha um destino visível.
- **“Folder is already here.”** A pasta pai selecionada já é a atual. Cancele sem tentar novamente.
- **“Cannot move a folder into itself” ou “Cannot move a folder into its own subfolder.”** Mova para um nível acima ou escolha outro ramo. Nenhuma parte da árvore foi alterada.
- **“A folder with this name already exists in the target folder.”** Renomeie uma das pastas irmãs antes. O dosya mantém as árvores separadas e não substitui conteúdo.
- **O caminho antigo continua em um cliente com unidade montada.** Atualize a listagem de diretórios desse cliente. A API invalida os caches de caminhos da web, sincronização, WebDAV e S3. Um cliente ainda pode mostrar sua própria visualização em cache por um breve período.

## Guias relacionados

- [Organizar arquivos](/files/organize-files)
- [Mover e renomear arquivos](/files/move-and-rename)
