---
{
  "articleId": "hc-duplicates-review-group",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir um grupo de duplicatas antes da limpeza",
  "summary": "Examine nome, pasta, tamanho, idade e autor do envio em um grupo de duplicatas exatas antes de escolher qual cópia manter ou mover qualquer cópia correspondente à lixeira.",
  "category": "files",
  "articleSlug": "duplicates-review-group",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts e apps/api/src/lib/duplicates/group.ts em 2026-10-14. Nenhum arquivo em produção foi movido à lixeira.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "conferir grupo de duplicatas",
    "limpeza de arquivos duplicados",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "b217efaed738a192fe20a57238e3b79677cfcf602701a50305e581062bfa82c7"
}
---
Um grupo de duplicatas do dosya contém arquivos com o mesmo hash de conteúdo e tamanho em bytes. Confira os locais e o uso no trabalho antes de escolher qual manter. O rótulo `newest` indica a ordem de criação, não a qualidade ou importância.

<figure class="help-screenshot"><a href="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp" alt="Mapa de quatro passos: abrir Duplicates, comparar nome e pasta de cada cópia, escolher a que deve ficar e conferir o grupo de novo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O mapa mostra as evidências a conferir antes de qualquer ação destrutiva sobre duplicatas. <a href="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**O que a página conta.** Cada grupo tem ao menos dois arquivos exatamente iguais. O dosya ordena as cópias da mais recente à mais antiga por `created_at` e usa o ID do arquivo para desempatar. O tamanho recuperável é o tamanho de um arquivo multiplicado pelo resultado de subtrair uma do número de cópias. A página ordena os grupos pelo maior espaço recuperável e exibe até 100 por vez. Os totais ainda incluem todos os grupos.

## Passos

1. Abra **Duplicatas** no espaço de trabalho correto. É preciso ser membro e ter `access_files`. Um membro restrito a uma pasta só vê a subárvore permitida. Arquivos ocultos são excluídos dos resultados antes do agrupamento.
2. Leia o cabeçalho do grupo, como **Cópias idênticas: 3**, e o valor recuperável. Considere-o uma estimativa de armazenamento, não uma recomendação de exclusão.
3. Em cada linha, compare o nome, o caminho da pasta, o tamanho, a idade, a dica de ferramenta de quem enviou e o rótulo `newest`. Use **Abrir pasta do arquivo** para examinar como cada cópia é referenciada no trabalho atual.
4. Decida qual ID de arquivo deve ficar fora da lixeira. Um arquivo renomeado ou mais antigo ainda pode ser a cópia ativa da equipe.
5. Selecione só as entradas que você confirmou que podem sair das pastas. Se selecionar todas as cópias de um grupo, o dosya avisa que nenhuma delas ficará fora da lixeira.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Página Duplicates com dois grupos de cópias exatas, 53 MB recuperáveis, caixas por arquivo, nomes, caminhos de pasta, tamanhos e horários." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A captura de tela mostra os totais dos grupos e as evidências por linha necessárias para comparar as cópias candidatas. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**O que a conferência não faz.** Abrir pastas e marcar caixas não move arquivos. **Mover N para a lixeira** abre outra confirmação: **Mover N arquivos para a lixeira?**, que explica que podem ser restaurados. Limpar a seleção com **Limpar** é seguro.

**Muitos resultados.** Se houver mais de 100 grupos, o dosya informa **Exibindo os {shown} maiores grupos de um total de {total}. Ao limpar esses grupos, os demais aparecem na lista.** Volte à página após a limpeza, em vez de presumir que os grupos não exibidos desapareceram.

## Resultado esperado

Você consegue escolher uma cópia para manter e entender o impacto de cada cópia selecionada nas pastas antes de movê-la para a lixeira. Nenhum conteúdo muda até você confirmar **Mover N para a lixeira**.

## Guias relacionados

- [Usar a página completa de limpeza de duplicatas exatas](/files/review-duplicates)
- [Recuperar uma duplicata movida à lixeira por engano](/files/restore-deleted)
