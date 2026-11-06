---
{
  "articleId": "hc-file-copy-verify-result",
  "locale": "pt-br",
  "revision": 1,
  "title": "Verificar um arquivo copiado de forma independente",
  "summary": "Confira destino, prévia, tamanho, identidade e estado do par de Live Photo na cópia do arquivo. Confirme que a origem continua intacta e o uso de armazenamento aumentou.",
  "category": "files",
  "articleSlug": "file-copy-verify-result",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/copy.ts e apps/api/src/lib/repo/file-copy.ts em 2026-10-14. O armazenamento em produção não foi alterado.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "verificar resultado da cópia de arquivo",
    "cuidados ao mover e copiar arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "2e733aa1d692192305e01514568791c4d4a06a5d8776df56da2b16fcc76a87ad"
}
---
Uma cópia bem-sucedida deve ter o mesmo conteúdo da origem, mas continuar sendo um registro de arquivo separado. Confira as duas coisas antes de excluir, renomear, compartilhar ou editar qualquer um dos itens.

<figure class="help-screenshot"><a href="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp"><img src="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: abrir o destino da cópia, comparar nome, tamanho, prévia e ID do arquivo e confirmar conteúdo igual com identidade separada." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O mapa mostra as verificações de conteúdo e identidade necessárias após copiar um arquivo. <a href="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**O que copiar cria.** O servidor grava um novo objeto de armazenamento e um novo ID de arquivo, reserva o tamanho da origem em bytes e define novas datas e horas de criação e atualização. Preserva datas e horas úteis da origem, o hash do conteúdo e seu estado, mas registra o autor atual da ação como quem enviou e o cliente atual como origem. Comentários, links de compartilhamento e a identidade do arquivo de origem não passam para o novo item.

## Etapas

1. Após usar **Copiar** na web, fique na pasta atual e localize `Copy of {filename}`. Outros clientes de API podem copiar para outra pasta com o nome original ou um nome explícito.
2. Abra a origem e a cópia separadamente. Compare o conteúdo da prévia, o tipo e o tamanho exato em bytes exibido. Se o fluxo de trabalho exigir soma de verificação, use o hash de conteúdo preservado ou baixe os dois objetos e calcule seus hashes.
3. Compare os identificadores de arquivo na URL ou na resposta da API. Eles devem ser diferentes. Ver o mesmo ID duas vezes significa que você voltou à origem em vez de abrir a cópia.
4. Confirme que o original ainda aparece em sua pasta e que o uso de armazenamento do espaço de trabalho aumentou pelo tamanho integral do objeto copiado.
5. Para uma Live Photo, confira a foto e o vídeo pareado. **Copiado — A foto foi copiada, mas não foi possível copiar o vídeo.** significa que a operação reproduziu o par apenas parcialmente.

**Se o novo item não aparecer.** Atualize antes de tentar novamente. A página web informa **Erro ao copiar. — Não foi possível copiar o arquivo.** para falhas detalhadas do servidor, como conflito de nome, origem bloqueada, falta de `upload_files`, destino invisível, acesso restrito a uma pasta, cota insuficiente, objeto de origem ausente ou erro de cópia no armazenamento. Confira se já há um resultado criado, para que uma resposta demorada não leve a uma segunda cópia desnecessária.

**Independência após a verificação.** Renomear, mover ou mandar a cópia para a lixeira não renomeia, move nem manda a origem para a lixeira. Compartilhar a origem separadamente não concede acesso automático ao novo arquivo. Interprete a nova origem e a identificação de quem enviou a cópia como dados do evento de criação, não como procedência imutável dos bytes originais.

## Resultado esperado

A origem e a cópia mostram o mesmo conteúdo na prévia, informam tamanho igual e têm IDs diferentes. A origem continua intacta, a cópia pode ser gerenciada de forma independente, e a cota reflete o objeto adicional.

## Guias relacionados

- [Rever a diferença entre mover e copiar](/files/move-and-rename)
- [Seguir o procedimento completo de cópia de arquivo](/files/copy-file)
