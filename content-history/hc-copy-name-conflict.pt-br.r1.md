---
{
  "articleId": "hc-copy-name-conflict",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver um conflito de nome ao copiar um arquivo",
  "summary": "Resolva um conflito de nome na cópia do arquivo sem substituir o destino. Entenda o nome Copy of e tente de novo com segurança usando um nome único ou outra pasta.",
  "category": "files",
  "articleSlug": "copy-name-conflict",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/api/src/pages/api/files/[id]/copy.ts, apps/api/src/lib/repo/file-copy.ts e apps/web/src/pages/files.tsx em 2026-10-14. Nenhuma cópia em produção foi tentada.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "conflito de nome na cópia",
    "detalhes e cópia de arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "ca2cde9e053c2fe5fc2fad639d3f296223a05c761f15a1fabc78e1f80342cff8"
}
---
O dosya nunca substitui um arquivo existente silenciosamente ao copiar. A página Arquivos na web copia imediatamente para a pasta atual. Ela não mostra uma janela para resolver conflitos nem pede um destino.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" alt="Mapa claro e escuro em quatro etapas: abrir Files, copiar um item, conferir um conflito de nome e verificar se o destino não foi substituído." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa adaptado ao tema mostra a verificação de conflitos e a necessidade de manter os dois itens com nomes distintos. <a class="workflow-map-full" href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Como o nome automático funciona.** Uma cópia na pasta de origem recebe, por padrão, o nome `Copy of {filename}`. Uma cópia solicitada por outro cliente ou API para uma pasta diferente usa o nome original por padrão. Se o nome de destino já existir, a API retorna `A file with this name already exists in the target folder` com código de status 409.

## Etapas

1. Em **Arquivos**, abra a pasta que contém a origem. Confira se `Copy of {filename}` já existe antes de escolher **Copiar** no menu de contexto da origem.
2. Se não houver conflito, escolha **Copiar**. Uma operação bem-sucedida na web informa **Copiado — Uma cópia foi adicionada a esta pasta.**
3. Se a página web informar **Erro ao copiar. — Não foi possível copiar o arquivo.**, atualize a pasta e procure o nome automático. O aviso da web não mostra o texto detalhado de conflito da API.
4. Para manter os dois arquivos, renomeie ou mova o item `Copy of …` existente e tente novamente. Um cliente que permita definir o nome da cópia ou a pasta de destino pode usar um nome único no destino.
5. Confira se o ID e o conteúdo do arquivo de destino que já existia continuam inalterados. Abra a nova cópia separadamente e confirme sua nova identidade.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Prévia de Campaign overview.png com valores em Details de tamanho, tipo, região, quem enviou, datas e origem." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O visualizador de referência mostra os metadados que permitem distinguir um arquivo já existente no destino de uma cópia recém-criada. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Permissões e armazenamento.** Copiar exige `upload_files`, visibilidade da origem e do destino e cota suficiente no espaço de trabalho para o tamanho integral do arquivo. Um bloqueio no arquivo ou em uma pasta que o contém pode impedir a cópia da origem. Um destino em backup protegido do WordPress recusa conteúdo novo. O acesso restrito a uma pasta só permite copiar quando a origem e o destino estão dentro do limite permitido.

**Outras falhas de cópia.** A API pode informar `This file is locked and cannot be copied`, `This file is inside a locked folder. Unlock the folder to copy it.`, `You don't have permission to copy files`, `Target folder not found`, erros de cota ou limite de tamanho da credencial, `Source file not found in storage` ou `Could not copy file in storage`. Corrija a condição indicada em vez de excluir o destino existente.

## Resultado esperado

O arquivo que já existia no destino é preservado byte por byte. Uma nova tentativa bem-sucedida cria uma cópia com identidade separada e nome único, ocupando armazenamento igual ao tamanho do objeto copiado.

## Guias relacionados

- [Ver a prévia dos dois arquivos antes de resolver o conflito](/files/preview-files)
- [Renomear ou mover o item existente no destino](/files/organize-files)
