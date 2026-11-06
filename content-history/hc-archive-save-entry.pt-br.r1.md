---
{
  "articleId": "hc-archive-save-entry",
  "locale": "pt-br",
  "revision": 1,
  "title": "Salve uma entrada de arquivo compactado no dosya",
  "summary": "Salve uma entrada elegível de um arquivo compactado como um novo arquivo no dosya, escolha um destino permitido e entenda as regras de tamanho, permissão, cota e falha.",
  "category": "files",
  "articleSlug": "archive-save-entry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-save.ts, apps/api/src/pages/api/files/[id]/archive/save.ts, apps/api/src/lib/files/download-gate.ts e apps/api/src/lib/ingest/register.ts. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "salvar entrada de arquivo compactado",
    "ferramentas de arquivos compactados",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5675d72e65a714ba8a87a4f0ccde5d32ef8f7228c0fba3c6297706594d26c93"
}
---
**Salvar no dosya** extrai uma entrada elegível de arquivo compactado como um arquivo normal na nuvem, no mesmo espaço de trabalho. A entrada permanece no contêiner de origem. Se já houver um arquivo com o mesmo nome, o novo item recebe um sufixo para evitar o conflito.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de extração de arquivo compactado para a nuvem com a entrada selecionada, o seletor de destino e o arquivo salvo no dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha uma entrada conferida, selecione uma pasta permitida na nuvem e confirme o nome retornado ao salvar. <a class="workflow-map-full" href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Requisitos

O arquivo compactado de origem deve estar visível e passar pelo mesmo controle de cópia de bytes usado nos downloads de entradas. Um bloqueio de só visualização nele ou uma pasta ancestral bloqueada impede a extração. Esta rota não exige separadamente a permissão `download_files` da função. Salvar exige acesso a **Enviar arquivos** no espaço de trabalho. Membros restritos a uma pasta só podem escolher destinos dentro de sua pasta de acesso restrito, nunca a raiz. O destino deve existir, estar visível e aceitar conteúdo. Bloqueios completos e pastas de backup do WordPress bloqueadas impedem gravações.

A entrada selecionada deve usar STORE ou DEFLATE, não pode ter proteção por senha nem exceder 4 GiB. Seu plano, a política de tamanho por arquivo da credencial, a cota de armazenamento restante, a cota de saída de dados e o limite de transferências simultâneas podem impor limites efetivos menores.

## Etapas

1. Abra o arquivo compactado, localize a linha desejada e compare o nome exibido e o tamanho descompactado com o conteúdo esperado.
2. Selecione o arquivo e escolha **Salvar no dosya** na barra de ações.
3. Em **Salvar na pasta**, acesse um destino permitido e selecione **Salvar aqui**. Só é válido escolher a raiz se sua participação não estiver restrita a uma pasta.
4. Aguarde **Salvo no dosya**. O texto de detalhes mostra o nome registrado no destino, incluindo qualquer sufixo adicionado para resolver um conflito.
5. Abra a pasta de destino e visualize o novo item. Compare o tamanho retornado e o conteúdo com a entrada do arquivo compactado antes de confiar nele.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Imagem salva para comparar um arquivo extraído no dosya com a prévia da entrada selecionada no arquivo compactado." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Visualize o item recém-armazenado após a extração para conferir também o conteúdo, além do registro bem-sucedido. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Falhas e recuperação

**You don't have upload permission in this workspace** exige uma mudança de função. **Destination folder not found** indica que a pasta escolhida foi removida, ocultada ou está indisponível. Reabra o seletor e escolha um local existente. Um destino bloqueado retorna a recusa `folder_locked`. **This entry is larger than 4 GiB. Download the archive to extract it.** não se resolve escolhendo outra pasta na nuvem.

O servidor valida o tamanho declarado da entrada durante a transmissão. **This entry's data does not match its declared size; the archive is malformed.** exige um contêiner de origem corrigido. **Could not write the extracted file to storage** indica que o registro não foi concluído. O serviço tenta remover o objeto parcial. Confira o destino antes de tentar novamente.

Salvar uma entrada é uma operação atômica do ponto de vista da interface. Uma resposta de sucesso cria o novo arquivo e registra a atividade `file_uploaded` com metadados da extração. O arquivo compactado de origem permanece intacto. Se você remover a cópia salva depois, as regras normais de lixeira e retenção se aplicam a esse arquivo separado.

Para uma pasta ou **Salvar tudo no dosya**, sua função também precisa da permissão **Criar pastas**. O cliente processa no máximo 500 arquivos elegíveis, cria uma pasta principal e diretórios aninhados e salva as entradas em sequência. Ao cancelar, o processamento para antes do próximo arquivo. Pastas e arquivos já criados permanecem. Entradas protegidas por senha ou incompatíveis são ignoradas. Os sucessos anteriores não são desfeitos se uma entrada posterior falhar.

## Resultado esperado

A entrada selecionada aparece como um arquivo independente no dosya, na pasta permitida escolhida, com nome seguro e a quantidade de bytes declarada. O arquivo compactado e suas versões não mudam.

## Guias relacionados

- [Inspecione arquivos compactados](/files/archive-preview)
- [Visualize arquivos](/files/preview-files)
