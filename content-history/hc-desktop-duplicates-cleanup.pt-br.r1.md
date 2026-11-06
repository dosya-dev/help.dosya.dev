---
{
  "articleId": "hc-desktop-duplicates-cleanup",
  "locale": "pt-br",
  "revision": 1,
  "title": "Limpe duplicatas pelo app para computador",
  "summary": "Selecione cópias revisadas, entenda falhas de permissão e bloqueio, mova-as para a lixeira na nuvem em lotes de 500 arquivos e confira a cópia mantida.",
  "category": "desktop",
  "articleSlug": "desktop-duplicates-cleanup",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Controles conferidos com `apps/desktop/src/renderer/pages/DuplicatesPage.tsx`, `renderer/lib/duplicates.ts` e API `files/batch-delete.ts` em 2026-10-14. Nenhuma exclusão em produção. Conferência pontual do código em 2026-10-23: apps/api/src/pages/api/files/batch-delete.ts recusa antes de gravar qualquer arquivo visível não excluído com bloqueio salvo no próprio arquivo, mesmo com token pessoal de leitura. A verificação separada dos ancestrais aceita autorizações de pasta específicas de quem acessa. Diferenciada remoção da proteção do arquivo de desbloqueio temporário da pré-visualização. Mantida a data original de revisão integral. Sem exclusão em produção.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "limpar duplicatas no computador",
    "computador mapa duplicatas e mídia",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 6,
  "sourceHash": "5ba192a58b787d58bfe446b3d3615616516675950dd175fb51221c991ec31ca5"
}
---
Use **Duplicatas** no computador só após revisar caminhos e escolher a cópia a manter. Excluir move as cópias selecionadas na nuvem para a lixeira. Elas continuam consumindo armazenamento até a remoção permanente. Links de compartilhamento ativos desses arquivos são revogados.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para limpar duplicatas: selecionar cópias revisadas, ler o aviso de todas as cópias e mover arquivos à lixeira na nuvem." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Confira a quantidade selecionada e a estimativa recuperável, preserve uma cópia pretendida e confirme Move to trash. <a href="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Antes de começar

- Termine a revisão quando **Still scanning N files** não aparecer ou aceite que mais grupos podem surgir depois.
- Abra cada cópia a manter pelo caminho da pasta e confirme o acesso onde os colaboradores esperam encontrá-la.
- **Excluir** só aparece se o membro tem `delete_any_file` ou `delete_own_files`. A permissão de excluir os próprios arquivos só vale para cópias enviadas por esse membro.
- Arquivos bloqueados, arquivos em pastas bloqueadas e backups WordPress protegidos podem recusar o lote inteiro. Uma pessoa autorizada a gerenciar o arquivo deve remover deliberadamente o bloqueio aplicado ao próprio arquivo. Desbloquear a pré-visualização temporariamente não autoriza excluir. Já uma senha válida de pasta ancestral pode liberar acesso para sua conta. Resolva a proteção aplicável ou retire essas seleções antes de tentar de novo.

## Etapas

1. Abra **Duplicatas** no espaço de trabalho pretendido. Selecione cópias individuais ou **Selecionar os mais antigos** e confira as caixas marcadas.
2. Confira o total de bytes selecionados no resumo: é a soma do tamanho inteiro de cada cópia. Esse total estima o conteúdo retirado do conjunto não excluído. A cota não é liberada enquanto os arquivos estão na lixeira.
3. Selecione **Excluir N**. O título é **Mover N arquivos para a lixeira?** A explicação diz **They go to trash, not straight out.**
4. Se o aviso disser que todas as cópias de um ou mais grupos estão selecionadas, escolha **Cancelar** e deixe uma cópia, a menos que queira remover todo o conteúdo. O app permite selecionar todas, sem esconder a consequência.
5. Selecione **Mover à lixeira**. O app envia no máximo **500 IDs de arquivo por requisição**, dividindo seleções maiores em partes sequenciais.
6. Aguarde o aviso **Na lixeira** e a descrição **N arquivos movidos para a lixeira.** A página limpa a seleção e atualiza Duplicatas e Arquivos.
7. Abra a cópia mantida na pasta esperada. Confira Excluídos para confirmar ou restaurar uma cópia movida. Só é possível restaurar enquanto a entrada na lixeira existir.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Interface do espaço de trabalho no dosya para computador para voltar a Files e conferir a cópia mantida após limpar duplicatas." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Após limpar, confira o arquivo mantido em Files e use Deleted items para recuperar o que precisar. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

Após uma exclusão autorizada e bem-sucedida, as cópias saem dos grupos não excluídos e aparecem na lixeira na nuvem. Seus links de compartilhamento ativos são revogados. A cópia mantida fica na pasta revisada. O uso de armazenamento não muda até uma remoção permanente posterior. A estimativa recuperável da confirmação não significa liberação imediata de cota.

A limpeza de mais de 500 arquivos selecionados pode ter sucesso só em parte. Cada parte é uma requisição separada. Se uma parte posterior falhar, os arquivos das anteriores podem já estar na lixeira. Atualizar mostra o que foi movido. Em uma requisição, a presença de um arquivo bloqueado visível ou de um ID fora do escopo faz o lote inteiro ser recusado antes da exclusão.

## Solução de problemas

**Excluir não aparece.** Sua função não tem nenhuma das permissões de exclusão. Peça a um administrador do espaço de trabalho que remova as cópias ou conceda a permissão de exclusão adequada à função.

**O aviso “Erro ao excluir.” diz No delete permission.** Sua função não tem nenhuma permissão de exclusão. Peça a um administrador do espaço de trabalho que faça a limpeza ou altere a função.

**O erro diz This file is locked and cannot be deleted.** Peça a uma pessoa autorizada a gerenciar o arquivo que remova o bloqueio aplicado ao próprio arquivo só se você pretende excluí-lo, ou retire-o da seleção. Só desbloquear a pré-visualização não muda o modo de bloqueio salvo nem permite excluir. Para **This file is inside a locked folder. Unlock the folder to delete it.**, digite primeiro a senha válida da pasta ancestral. Essa autorização pessoal de pasta pode satisfazer a verificação do ancestral.

**O total no aviso temporário difere do que foi movido.** Com só `delete_own_files`, o servidor filtra a requisição para incluir só arquivos enviados por você, mas a descrição de sucesso usa a quantidade selecionada. Considere as telas atualizadas de Duplicatas e Arquivos como referência.

**Alguns arquivos foram movidos antes do erro.** Pode ocorrer entre partes de 500 arquivos. Atualize, compare os grupos atuais com Excluídos e tente de novo só as cópias revisadas restantes.

**Selecionei todas as cópias por engano.** Se os itens ainda estão na lixeira na nuvem, restaure a cópia necessária antes da remoção permanente. A remoção permanente é irreversível. Esta página não recupera o conteúdo após ela.

## Guias relacionados

- [Revise duplicatas exatas](/files/review-duplicates)
- [Restaure arquivos excluídos](/files/restore-deleted)
