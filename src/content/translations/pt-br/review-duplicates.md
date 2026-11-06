---
{
  "articleId": "hc-review-duplicates",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir arquivos exatamente duplicados antes de remover cópias",
  "summary": "Compare grupos de arquivos com bytes idênticos, preserve a cópia desejada, mova as selecionadas para Excluídos e só as remova permanentemente após conferir.",
  "category": "files",
  "articleSlug": "review-duplicates",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificados a página Duplicates atual em inglês, o código-fonte atual da web/API e testes específicos em 2026-10-12. As capturas usam um espaço de trabalho local isolado de proprietário, com dados de teste controlados da API atual e grupos fictícios de cópias exatas. A revisão confirmou agrupamento SHA-256 após filtrar a visibilidade, ordem da mais recente à mais antiga, seleção de todas menos a mais recente, caixas manuais, cálculo dos bytes selecionados, aviso de todas as cópias, mover em lote à lixeira, progresso, limite de exibição de 100 grupos e de verificação em segundo plano de 256 MiB. Não houve verificação de espaço de trabalho nem limpeza destrutiva em produção.",
  "related": [
    "hc-permanent-delete",
    "hc-restore-deleted",
    "hc-organize-files",
    "hc-storage-usage"
  ],
  "keywords": [
    "arquivos duplicados",
    "cópias exatas",
    "remover duplicatas",
    "selecionar os mais antigos",
    "liberar armazenamento",
    "verificação de duplicatas",
    "mover à lixeira",
    "manter a mais recente"
  ],
  "sourceRevision": 1,
  "sourceHash": "e838cbf45efe05d6b3980ae250502da78334582f84558e4393270d781037fd4e"
}
---
A página Duplicatas do dosya agrupa arquivos cujos bytes armazenados têm a mesma impressão digital criptográfica. Nomes e pastas podem ser diferentes. Fotos parecidas, exportações redimensionadas e documentos editados separadamente só são tratados como duplicatas se seus bytes forem exatamente idênticos.

Mover as cópias selecionadas à lixeira permite recuperá-las, mas os bytes ainda contam no armazenamento até a exclusão permanente em **Excluídos**. Confira em cada grupo a cópia que ficará antes de qualquer uma dessas ações.

## Antes de começar

- Confirme o espaço de trabalho ativo. Os resultados de duplicatas não combinam espaços de trabalho.
- Use a pesquisa no cabeçalho do app, digite `Duplicates` e escolha **Duplicatas** para abrir a página.
- Aguarde a contagem **still being scanned** chegar a zero antes de considerar os resultados completos.
- Confira se alguma cópia tem nome, pasta, link de compartilhamento, comentários ou histórico do fluxo de trabalho mais úteis. Conteúdo idêntico não torna os registros dos arquivos intercambiáveis.
- Confira se sua função permite acessar Arquivos e excluir as cópias selecionadas.
- Use **Mover à lixeira** primeiro. Só exclua permanentemente após conferir a cópia mantida.

## Passos: comparar grupos de duplicatas

1. Abra **Duplicatas** no espaço de trabalho correto.
2. Leia no topo o número de grupos de duplicatas e o total de bytes recuperáveis.
3. Confira cada cartão. Ele mostra o número de cópias idênticas, o tamanho de cada uma e os bytes de todas as cópias além da que ficará.
4. Compare o nome do arquivo, a pasta e a hora de criação de cada cópia.
5. Use o caminho ao lado de uma cópia para abrir a pasta dela quando precisar de mais contexto.
6. Identifique a cópia que deseja manter. A primeira linha tem o rótulo **Mais recente**, baseado na criação daquela cópia no dosya.

<figure class="help-screenshot">
  <a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Página Duplicates do dosya com dois grupos fictícios de cópias exatas, rótulos newest, caminhos de pasta e totais de bytes recuperáveis." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Cada cartão contém arquivos com bytes idênticos e dá contexto de local e tempo suficiente para escolher a cópia que ficará. Nomes e dados são exemplos fictícios locais. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Passos: selecionar cópias com segurança

1. Para um grupo, escolha **Selecionar os mais antigos** dentro do cartão se a cópia mais recente no dosya for a que você quer manter.
2. Para aplicar essa regra a todos os grupos visíveis, escolha **Selecionar os mais antigos** no topo da página.
3. Ajuste as caixas individuais se outra cópia tiver o nome ou local preferido. Deixe ao menos uma cópia que deseja manter desmarcada em cada grupo.
4. Confira a contagem selecionada e as linhas destacadas antes de continuar.
5. Se todas as cópias de um grupo estiverem selecionadas, pare e desmarque ao menos uma caixa. A confirmação avisa sobre essa condição, mas não escolhe uma cópia para você manter.

## Passos: mover cópias selecionadas para Excluídos

1. Escolha **Mover _n_ para a lixeira**.
2. Leia a contagem da confirmação e a estimativa de bytes selecionados.
3. Escolha **Mover à lixeira**.
4. Aguarde a mensagem de conclusão e a atualização da página Duplicatas.
5. Abra a cópia mantida na pasta dela e confirme se ainda funciona.
6. Abra **Arquivos** → **Excluídos** e confira se só as cópias desejadas foram para lá.
7. Restaure qualquer seleção feita por engano. Após concluir a conferência, exclua as cópias indesejadas permanentemente para liberar de fato o armazenamento do espaço de trabalho.

<figure class="help-screenshot">
  <a href="/screenshots/duplicate-cleanup-confirmation-2026-10-12.webp"><img src="/screenshots/duplicate-cleanup-confirmation-2026-10-12.webp" alt="Confirmação do dosya para mover três arquivos duplicados selecionados à lixeira, com estimativa de 55 MB em bytes selecionados." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>O diálogo confirma quantas cópias vão para a lixeira e o total de bytes selecionados. Os arquivos continuam recuperáveis e contando no armazenamento até a exclusão permanente. <a href="/screenshots/duplicate-cleanup-confirmation-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Resultado esperado

As cópias selecionadas vão para **Excluídos**, e a cópia desmarcada que você manteve fica na pasta original. A página Duplicatas é atualizada e remove grupos que já não tenham ao menos duas cópias ativas visíveis.

O armazenamento do espaço de trabalho só é liberado após excluir permanentemente as cópias indesejadas de Excluídos. Até lá, a lixeira oferece um prazo para recuperação.

## Limites da verificação de duplicatas e permissões

- Os grupos usam a impressão digital do conteúdo armazenado, não o nome, extensão, aparência da imagem nem semelhança dos metadados.
- A verificação de duplicatas precisa ser ativada em cada espaço de trabalho e ocorre em segundo plano. Uma verificação incompleta pode omitir grupos temporariamente.
- A verificação atual em segundo plano não calcula a impressão digital de arquivos maiores que 256 MiB. Sem uma impressão digital concluída, eles não aparecem em grupos. Uma página vazia não prova que todas as cópias possíveis foram comparadas.
- A página mostra até os 100 maiores grupos, mas mantém os totais de grupos e bytes recuperáveis de todos os resultados. Após a limpeza, outros grupos podem aparecer.
- Regras de itens ocultos e restrição a pasta se aplicam antes de formar os grupos. Você só vê cópias acessíveis à sua função.
- **Mais recente** indica o registro de cópia criado mais recentemente no dosya. Como os bytes são idênticos, é uma opção prática para manter por padrão. Não avalia qual nome ou pasta é melhor, nem as atividades relacionadas.
- A estimativa de bytes selecionados conta o tamanho completo de cada cópia selecionada. Movê-la para Excluídos ainda não reduz o medidor de armazenamento.
- A exclusão em lote é enviada em blocos limitados. Um erro pode deixar parte de uma seleção grande movida e parte ainda ativa. Use a página atualizada para decidir o que resta.

## Solução de problemas

**Duplicatas exibe Verificando seus arquivos.** Deixe a verificação do espaço de trabalho em andamento e volte depois. A página se atualiza enquanto houver candidatos pendentes.

**Não aparecem duplicatas, mesmo com nomes iguais.** Nomes iguais não bastam. Os bytes podem diferir, a verificação pode estar desativada ou incompleta, os arquivos podem superar o limite atual da verificação em segundo plano ou regras de visibilidade podem deixar uma cópia de fora.

**Fotos parecidas estão em grupos diferentes ou sem grupo.** Redimensionar, recomprimir, recortar, editar metadados ou exportar de novo muda os bytes. A busca atual de duplicatas encontra cópias exatas, não semelhança visual.

**Selecionei todas as cópias.** Desmarque ao menos uma caixa antes de confirmar. Se já as moveu, em Excluídos, restaure a cópia que deseja manter antes de qualquer exclusão permanente.

**O valor recuperável não mudou o medidor de armazenamento.** Mover à lixeira preserva os arquivos e seu uso de armazenamento. Exclua permanentemente de Excluídos as cópias indesejadas já conferidas para liberar os bytes.

**Algumas cópias selecionadas continuam na página.** Leia a mensagem de conclusão e atualize. Resolva erros de propriedade, bloqueio ou permissão e tente de novo apenas as cópias restantes.

## Perguntas frequentes

### Fotos parecidas são consideradas duplicatas?

Só se os bytes armazenados forem idênticos. Imagens visualmente parecidas com exportações, metadados ou edições diferentes não são agrupadas como cópias exatas.

### Qual cópia fica após Selecionar os mais antigos?

A primeira cópia de cada grupo, a mais recente no dosya, fica desmarcada. Você pode ajustar a seleção das caixas para manter uma cópia com outro nome ou em outra pasta.

### Mover à lixeira libera os bytes exibidos imediatamente?

Não. A ação cria um estado recuperável na lixeira. Após conferir a cópia mantida, exclua permanentemente as indesejadas de Excluídos.

## Guias relacionados

- [Excluir arquivos permanentemente e liberar armazenamento](/files/permanently-delete-files)
- [Restaurar um arquivo ou pasta excluído](/files/restore-deleted)
- [Organizar arquivos com pastas, favoritos e grupos](/files/organize-files)
- [Entender o uso de armazenamento e recusas por cota](/uploading/storage-usage)
