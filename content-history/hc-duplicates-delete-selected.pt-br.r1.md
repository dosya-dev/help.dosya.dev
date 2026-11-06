---
{
  "articleId": "hc-duplicates-delete-selected",
  "locale": "pt-br",
  "revision": 1,
  "title": "Excluir cópias duplicadas selecionadas",
  "summary": "Selecione cópias exatas, mantenha o arquivo certo na nuvem, interprete o total que o dosya pode liberar e mova só duplicatas permitidas à lixeira recuperável do espaço de trabalho.",
  "category": "files",
  "articleSlug": "duplicates-delete-selected",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado no código-fonte em 2026-10-14 em apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts, apps/api/src/pages/api/duplicates.ts, apps/api/src/lib/duplicates/group.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/repo/file-trash-many.ts e apps/web/src/pages/files.tsx. Verificados rótulos exatos, ordem das mais recentes, limite de exibição de 100 grupos, requisições em blocos de 500 arquivos, recusas por permissão e bloqueio, comportamento de lote parcial, resultado recuperável da exclusão, revogação de compartilhamentos e uso de armazenamento mantido. Apenas evidências do repositório local. Nenhum arquivo em produção foi excluído.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "excluir duplicatas selecionadas",
    "limpeza de arquivos duplicados",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "34254838c77b9051f1f536d88c8fea1bbfc53c64ea2403daf4b75c76d6709181"
}
---
A página Duplicatas agrupa arquivos por conteúdo exato, mas não decide qual cópia importa. Confira nomes, locais de pastas, contexto de quem enviou e horas de criação antes de mover qualquer coisa. O rótulo **Mais recente** indica o valor `created_at` mais recente, não o melhor nome, a pasta preferida ou o documento editado mais recentemente.

<figure class="help-screenshot"><a href="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp" alt="Mapa de limpeza de duplicatas: conferir a cópia que ficará, selecionar cópias, ler o aviso de todas as cópias e ver arquivos na lixeira do dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Escolha uma cópia para manter em cada grupo de conteúdo exato, confira o aviso de grupos totalmente selecionados e confirme se as cópias desejadas saem da lista de arquivos ativos. <a href="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Abra **Duplicatas** no espaço de trabalho correto. Use o botão de pasta de cada linha candidata para confirmar onde a cópia está. Ele abre a pasta do arquivo ou **Arquivos** para um item na raiz.
2. Selecione cópias manualmente quando o local da pasta ou o nome determinar qual manter. Para manter a primeira pela hora de criação em um grupo, escolha **Selecionar os mais antigos** nele. O controle da página aplica a mesma escolha a todos os grupos exibidos.
3. Confira a seleção de novo. **Limpar** remove a seleção atual. Você pode selecionar a linha marcada **Mais recente**. A escolha automática não protege contra excluir a cópia errada.
4. Escolha **Mover _N_ para a lixeira**. O título da confirmação repete o número de arquivos selecionados e mostra o total de bytes recuperáveis dos grupos selecionados.
5. Pare se o aviso vermelho disser **Em _N_ grupos selecionados, você selecionou todas as cópias. Todas serão movidas para a lixeira.** Desmarque ao menos uma linha de cada grupo afetado, a menos que queira remover todas as cópias ativas.
6. Selecione **Mover à lixeira**. O navegador envia até 500 IDs de arquivo por requisição e divide seleções maiores em requisições sequenciais. Aguarde o resultado antes de sair da página.
7. Reabra **Duplicatas** e **Arquivos → Excluídos** para conferir o que foi movido. Uma mensagem de sucesso na web informa **Na lixeira** e a contagem selecionada.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Grupo de duplicatas exatas no dosya com caixas, rótulo newest, links para as pastas e datas e horas por cópia para escolher qual manter." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visualização do grupo fornece as evidências para manter a cópia correta. Bytes exatos, sozinhos, não identificam o local ou nome útil. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Essa exclusão é recuperável. As linhas escolhidas saem das pastas comuns, seus links de compartilhamento diretos são revogados e os arquivos podem ser recuperados em **Excluídos** até a remoção permanente manual ou agendada. Na lixeira, continuam usando armazenamento. A frase de confirmação **Isso libera _X_** descreve bytes duplicados que podem ser liberados após a exclusão permanente. Mover os arquivos à lixeira não reduz imediatamente o uso do espaço de trabalho.

O servidor aplica a função a cada arquivo. **Excluir qualquer arquivo** abrange toda cópia visível. **Excluir os próprios arquivos** abrange só envios do membro atual. A tela Duplicatas atual ainda pode permitir que um membro limitado aos próprios envios selecione a linha de um colega. A mensagem de sucesso da tela usa a contagem pedida, não a contagem movida da API. Sempre confira a lista após limpar cópias de autores diferentes.

Um lote é recusado se qualquer arquivo ativo visível tiver bloqueio próprio: `This file is locked and cannot be deleted`. Uma pasta ancestral protegida por senha e ainda bloqueada faz a requisição ser recusada com `This file is inside a locked folder. Unlock the folder to delete it.` Um membro restrito a uma pasta não pode enviar IDs fora da subárvore atribuída. Itens ocultos ficam fora do lote, sem aviso, para quem não pode vê-los.

Se um bloco posterior de 500 arquivos der erro, os arquivos dos blocos anteriores já podem estar na lixeira. A página mostra **Erro ao excluir.** e atualiza os dados. Compare **Excluídos** com os grupos restantes em vez de repetir toda a seleção. Restaurar recupera os registros dos arquivos, mas não recria links de compartilhamento revogados.

## Resultado esperado

Só arquivos aceitos pelas verificações de permissão e proteção são movidos para **Excluídos**. Ao menos uma cópia conferida permanece em cada grupo desejado. Duplicatas recalcula os totais, e o armazenamento do espaço de trabalho só diminui após a remoção permanente.

## Guias relacionados

- [Conferir duplicatas exatas](/files/review-duplicates)
- [Restaurar arquivos excluídos](/files/restore-deleted)
