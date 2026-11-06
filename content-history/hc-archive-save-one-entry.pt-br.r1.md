---
{
  "articleId": "hc-archive-save-one-entry",
  "locale": "pt-br",
  "revision": 1,
  "title": "Salve uma entrada de um arquivo compactado no dosya",
  "summary": "Salve uma entrada elegível de um arquivo compactado como arquivo independente no dosya. Entenda destino, cota, limite de 4 GiB, permissões e verificações de efeitos parciais.",
  "category": "files",
  "articleSlug": "archive-save-one-entry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/save.ts, apps/api/src/lib/container/refusals.ts, apps/web/src/components/folder-picker-dialog.tsx e apps/api/src/lib/ingest/register.ts. O salvamento em produção não foi testado novamente.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "salvar uma entrada de arquivo compactado",
    "detalhes de inspeção e extração de arquivos compactados",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "290bd67fc61144cc4853e4366ea831c1f5b1f3da98a55992c6b50c11aa42e129"
}
---
**Salvar no dosya** copia uma entrada de arquivo compactado para um novo arquivo independente na nuvem. O contêiner de origem permanece intacto, e o novo objeto consome cota de armazenamento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para salvar do arquivo compactado: selecione uma entrada elegível, escolha o destino, confirme Save here e confira o arquivo independente e o sufixo de conflito, se houver." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para salvar do arquivo compactado: selecione uma entrada elegível, escolha o destino, confirme Save here e confira o arquivo independente e o sufixo de conflito, se houver. <a class="workflow-map-full" href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

### Antes de começar

- Você precisa de acesso de visualização ao arquivo compactado de origem e permissão de envio na pasta de destino.
- A entrada deve ser um arquivo, não um diretório. Entradas ZIP criptografadas e métodos de compressão diferentes de Store ou Deflate são recusados.
- Uma entrada salva não pode exceder 4 GiB. O espaço de trabalho também precisa de cota restante suficiente, e o arquivo deve atender às regras de nome e de tamanho por arquivo.

## Etapas

1. Abra o arquivo compactado em **Arquivos** e selecione a linha elegível exata em **Conteúdo do arquivo**.
2. Confira o nome normalizado, a posição completa nas pastas e o tamanho descompactado. Veja a prévia primeiro, se houver um visualizador.
3. Escolha **Salvar no dosya**. Em **Salvar na pasta**, acesse o destino desejado e acessível.
4. Selecione a pasta e pressione **Salvar aqui**. Só selecionar não inicia a cópia.
5. Aguarde a resposta de criação, abra o destino em **Arquivos** e compare o nome retornado, o tamanho em bytes e a prévia com a entrada de origem. Um conflito gera `name (2).ext`, depois `name (3).ext`, em vez de uma nova versão do arquivo existente.


### Recusas e recuperação

**This entry is password-protected.** é uma recusa 409. Compressão incompatível retorna 415, e um arquivo compactado malformado pode retornar 422. Uma entrada maior que 4 GiB retorna 413. Falhas no destino também podem decorrer de problemas de permissão de envio, caminhos bloqueados ou ocultos, regras de nomes, limites de tamanho por arquivo ou cota insuficiente no espaço de trabalho.

Se a requisição falhar antes do registro, nenhum novo arquivo deve aparecer. O registro mantém a pasta de destino selecionada, mas resolve conflitos com nomes ativos usando um sufixo numérico antes da extensão. Após 50 conflitos, usa um marcador curto com o ID do arquivo. Se a resposta ficar incerta após a conexão cair, atualize o destino escolhido e busque o nome desejado antes de tentar novamente. Repetir uma requisição concluída pode criar outro arquivo independente. Excluir depois uma cópia salva com sucesso é uma ação separada que a envia à lixeira.

Ao contrário de **Salvar tudo no dosya**, salvar uma entrada não tem o limite de 500 arquivos por pasta, pois processa um índice numérico. A cópia salva deixa de depender do arquivo compactado para o acesso normal.

## Resultado esperado

O destino selecionado contém um arquivo independente com o mesmo conteúdo e tamanho da entrada. O nome pode ter um sufixo de conflito. O ZIP, ISO ou IMG original permanece no lugar, sem ser reduzido, renomeado ou marcado como extraído.

## Guias relacionados

- [Salve arquivos de um arquivo compactado](/files/archive-save-entry)
- [Inspecione um arquivo compactado antes de extrair arquivos](/files/archive-preview)
