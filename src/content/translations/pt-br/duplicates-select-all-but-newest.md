---
{
  "articleId": "hc-duplicates-select-all-but-newest",
  "locale": "pt-br",
  "revision": 1,
  "title": "Selecionar todas as duplicatas menos a mais recente",
  "summary": "Use Selecionar os mais antigos como ponto de partida. Confira em cada grupo a escolha pela ordem de criação e evite mover à lixeira a única cópia útil.",
  "category": "files",
  "articleSlug": "duplicates-select-all-but-newest",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/pages/duplicates.tsx e apps/api/src/lib/duplicates/group.ts, além de apps/api/src/pages/api/files/batch-delete.ts, em 2026-10-14. Nenhuma exclusão foi realizada em produção.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "duplicatas selecionar os mais antigos",
    "limpeza de arquivos duplicados",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "d90c573aa30db5502301d602ab4593c8e3edd6bcc76c78f6836f798389789c24"
}
---
**Selecionar os mais antigos** marca as entradas mais antigas dos grupos de duplicatas e deixa desmarcada a primeira na ordem de criação. É um recurso para facilitar a seleção, não uma prova de que o arquivo desmarcado seja a cópia certa para manter.

<figure class="help-screenshot"><a href="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp" alt="Mapa de quatro passos: usar Select all but newest, examinar as caixas resultantes e confirmar se a cópia mais recente que deve ficar continua desmarcada." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O mapa mostra o resultado da seleção em lote que você precisa conferir antes de confirmar qualquer envio à lixeira. <a href="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Como se define “Mais recente”.** Os arquivos de um grupo são ordenados por `created_at` em ordem decrescente e, em caso de empate, pelo ID do arquivo. O dosya não compara importância da pasta, comentários, compartilhamentos, clareza do nome nem preferência humana ao atribuir o rótulo.

## Passos

1. Abra **Duplicatas** e confira o total do espaço de trabalho e os grupos visíveis. A página mostra até os 100 grupos com maior espaço recuperável por vez.
2. Escolha **Selecionar os mais antigos** no topo da página ou use o mesmo controle em um grupo para limitar o alcance.
3. Examine cada linha marcada. A entrada `newest` deve ficar desmarcada e as cópias mais antigas, selecionadas. Desmarque qualquer arquivo mais antigo que ainda seja a cópia oficial de trabalho.
4. Abra as pastas dos arquivos quando nomes ou datas não esclarecerem o uso no trabalho. A seleção em si não altera arquivos.
5. Leia o botão geral **Mover N para a lixeira** e o valor recuperável. Se o dosya avisar **Em N grupos selecionados, você selecionou todas as cópias. Todas serão movidas para a lixeira.**, pare e volte a deixar desmarcada ao menos uma cópia que pretende manter.
6. Só continue se pretende usar a confirmação separada de envio à lixeira. **Limpar** descarta a seleção atual das caixas.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Tela Duplicates com o controle Select all but newest acima de dois grupos e caixas por linha ao lado das cópias exatas." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A imagem mostra onde começa a seleção em lote e quais detalhes por arquivo continuam disponíveis para conferência manual. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Se confirmar a limpeza.** O diálogo informa **Mover N arquivos para a lixeira?** e **Isso libera X. Os arquivos vão para a lixeira e podem ser restaurados de lá.** As requisições são enviadas em blocos de 500. Os arquivos dos blocos anteriores podem continuar na lixeira se um bloco posterior der erro. Confira o resultado, sem presumir que a operação toda foi atômica.

**Recuperação.** Os arquivos selecionados são excluídos de forma recuperável e podem ser restaurados enquanto a retenção da lixeira permitir. O contexto da pasta anterior importa ao decidir se um arquivo restaurado deve voltar ao trabalho ativo.

## Resultado esperado

O atalho deixa desmarcada a cópia mais recente pela ordem de criação em cada grupo abrangido e seleciona as cópias antigas correspondentes. Você mantém o controle final de cada caixa antes de qualquer arquivo ir para a lixeira.

## Guias relacionados

- [Conferir cada grupo de cópias exatas antes de selecionar](/files/review-duplicates)
- [Restaurar cópias selecionadas após uma limpeza incorreta](/files/restore-deleted)
