---
{
  "articleId": "hc-copy-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Copiar um arquivo para outra pasta",
  "summary": "Copie um arquivo do dosya para outra pasta, considere o armazenamento necessário para a cópia inteira e resolva falhas de nome, permissão, bloqueio, cota ou Live Photo.",
  "category": "files",
  "articleSlug": "copy-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com base em apps/web/src/pages/files.tsx, apps/mobile/app/pick-destination.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/files/[id]/copy.ts e seus testes de conflito, cota, destino e metadados. O comportamento em produção não foi testado nesta atualização da documentação.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "copiar arquivo",
    "detalhes e cópia de arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "4572b08a139be1e58006cfb0d21c60a44ae55868f4b24647ac6afc4510af8e13"
}
---
Copiar cria um novo ID de arquivo e um segundo objeto armazenado no mesmo espaço de trabalho. A origem fica inalterada, e o uso do espaço de trabalho aumenta pelo tamanho integral do arquivo de origem em bytes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/copy-file-workflow-map-2026-10-14.webp" alt="Fluxo de cópia do dosya com arquivo de origem, escolha do destino, reserva de armazenamento e duas linhas de arquivo independentes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Uma cópia bem-sucedida reserva armazenamento equivalente a outro arquivo antes de adicionar a linha independente no destino. <a class="workflow-map-full" href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Copiar exige `upload_files`, participação no espaço de trabalho de origem e acesso à origem e ao destino dentro de qualquer restrição de acesso a pastas.
- Um arquivo com bloqueio próprio não pode ser copiado. Um bloqueio completo em uma pasta ancestral pode impedir a cópia da origem. É permitido copiar para fora de um backup bloqueado do WordPress, mas não para dentro de um backup protegido.
- Confira a cota e qualquer tamanho máximo de arquivo específico da credencial. Copiar equivale a criar um arquivo novo e pode ser recusado antes de mover bytes.
- Escolha um destino sem arquivo com o nome definido para a cópia. O dosya nunca substitui um arquivo existente.

## Etapas

1. Escolha o caminho da sua plataforma:
   - No celular, abra as ações do arquivo, selecione **Criar cópia**, navegue em **Copiar em…** e toque em **Copiar aqui**.
   - No computador, selecione **Copiar para...**, escolha uma pasta em **Copiar “filename”** e pressione **Copiar aqui**.
   - Na web, **Copiar** adiciona uma cópia imediatamente à pasta aberta. Para colocá-la em outro local, copie primeiro e use **Mover para...** na nova linha.
2. Se o destino for diferente, confira se a pasta escolhida não está excluída e pertence ao mesmo espaço de trabalho.
3. Execute a cópia uma vez e aguarde **Copiado**, **Copiado com sucesso** ou **Uma cópia foi adicionada a esta pasta.**
4. Abra o destino e compare nome, tamanho e conteúdo do arquivo com a origem.
5. Confirme que a origem ainda existe. Agora as duas linhas podem ser renomeadas, movidas, compartilhadas, ter novas versões ou ser excluídas de forma independente.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Prévia de arquivo do dosya para comparar os detalhes da origem com o item recém-copiado no destino." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Compare o conteúdo e o tamanho em bytes. Use os IDs e locais separados para distinguir a origem da cópia. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Há outra linha de arquivo e outro objeto no destino. Copiar para outra pasta mantém o nome da origem. Uma cópia na mesma pasta, sem nome explícito, recebe **Copy of filename**. O hash do conteúdo e as datas e horas da origem são preservados, mas compartilhamentos e alterações posteriores não vinculam os dois arquivos.

## Solução de problemas

- **“You don’t have permission to copy files.”** A função não tem `upload_files`.
- **“A file with this name already exists in the target folder.”** Renomeie ou mova o item existente, ou selecione outro destino. Repetir uma cópia na mesma pasta pode conflitar com a linha **Copy of …** já existente.
- **“Target folder not found.”** Atualize o seletor. A pasta pode estar na lixeira, oculta, desatualizada ou fora deste espaço de trabalho.
- **Recusa por armazenamento ou tamanho máximo de arquivo.** Libere armazenamento, aumente a alocação do espaço de trabalho se tiver permissão ou use uma credencial cujo limite por arquivo aceite o tamanho da origem.
- **Um aviso de Live Photo diz que só a foto foi copiada.** A web e o app para computador enviam uma segunda requisição para o vídeo pareado. Quando ela falha, a foto já foi copiada. Exclua a cópia incompleta ou copie o vídeo separadamente antes de tentar novamente.
- **“Source file not found in storage.”** Os metadados existem, mas não foi possível ler o objeto armazenado. Tentar novamente não repara os bytes ausentes na origem. Restaure uma versão íntegra ou entre em contato com o suporte.

## Guias relacionados

- [Ver a prévia de arquivos](/files/preview-files)
- [Organizar arquivos](/files/organize-files)
