---
{
  "articleId": "hc-desktop-duplicates-review",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revise arquivos duplicados no app para computador",
  "summary": "Revise grupos de conteúdo idêntico por caminho, idade, quantidade de cópias e bytes recuperáveis antes de escolher os arquivos que devem ficar em cada espaço de trabalho.",
  "category": "desktop",
  "articleSlug": "desktop-duplicates-review",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Agrupamento e visibilidade conferidos em `apps/desktop/src/renderer/pages/DuplicatesPage.tsx`, `renderer/lib/duplicates.ts` e API `duplicates.ts`/`lib/duplicates/group.ts` em 2026-10-14. Não houve amostragem do estado da verificação em produção.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "revisar duplicatas no computador",
    "computador mapa duplicatas e mídia",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "cafb083de791f234c616ad05bfb1dd972889415cc5767b13c622c29b290ffa1b"
}
---
Abra **Duplicatas** para revisar arquivos não excluídos com o mesmo hash de conteúdo. O agrupamento compara conteúdo, não nome. Assim, nomes diferentes podem ficar no mesmo grupo, enquanto nomes iguais com bytes diferentes ficam separados.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para revisar grupos de conteúdo idêntico, caminhos de pastas, marcas newest e bytes recuperáveis." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Confira cada grupo de conteúdo idêntico e abra os links das pastas antes de decidir qual cópia manter. <a href="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Antes de começar

- Selecione o espaço de trabalho correto. Os resultados nunca juntam arquivos de espaços de trabalho diferentes.
- Você precisa de acesso à página de arquivos. Membros restritos a uma pasta só veem duplicatas na subárvore autorizada. Itens ocultos que não podem visualizar são removidos antes de formar os grupos.
- Espere o indicador de verificação estabilizar antes de concluir que não há duplicatas. O cálculo de hash lê o conteúdo e termina de forma assíncrona.
- Considere o contexto profissional, jurídico e do fluxo de trabalho. Bytes iguais não significam que dois caminhos tenham a mesma finalidade.

## Etapas

1. Escolha **Duplicatas** na navegação do app. O subtítulo diz **Arquivos idênticos pelo conteúdo, não pelo nome**.
2. Se o aviso disser **Ainda estamos verificando N arquivos. A lista será preenchida aos poucos.**, deixe a página aberta. O app atualiza a cada **15 segundos** enquanto há candidatos pendentes.
3. Leia o resumo: **N grupos de duplicatas · X recuperáveis**. O total recuperável considera manter uma cópia de cada grupo de conteúdo idêntico. Os grupos são ordenados pelo maior valor recuperável. A página mostra no máximo **100 grupos**, mas os totais abrangem todos os resultados.
4. Em cada cartão, compare a quantidade de cópias e os bytes recuperáveis. As cópias vêm da mais recente para a mais antiga. A primeira tem a marca **Mais recente**. Mais recente se refere à criação, não à correção do conteúdo nem à pasta preferida.
5. Selecione um caminho mostrado, como **Raiz do espaço de trabalho**, para abrir o arquivo no painel de detalhes de Arquivos. Confirme o nome, quem enviou, o caminho e o uso pretendido antes de marcar a caixa.
6. Se for adequado, escolha **Selecionar os mais antigos**. Isso seleciona todas as cópias após a mais recente de cada grupo exibido. Revise cada linha selecionada. Use **Limpar** para descartar a seleção sem alterar arquivos.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Interface do dosya no computador para entrar em Duplicates no espaço de trabalho ativo e conferir os locais dos arquivos." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Confirme o espaço de trabalho ativo na interface do computador. Os grupos se limitam aos arquivos visíveis para o membro nesse espaço. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

Arquivos maiores que **256 MiB** são marcados como grandes demais pelo cálculo de hash atual e não recebem hash nesta versão. O cálculo deixa de tentar processar um candidato após **3 tentativas**. Esses limites podem explicar por que arquivos que você considera idênticos não aparecem juntos.

## Resultado esperado

Cada cartão visível tem dois ou mais arquivos não excluídos com o mesmo hash, locais das pastas, idades e valor recuperável calculado. Sua seleção contém só cópias que você revisou pessoalmente. Nenhum arquivo muda até usar **Excluir** e confirmar o diálogo da lixeira.

**Nenhuma duplicata** significa que nenhum grupo de conteúdo idêntico foi retornado agora para o escopo visível deste membro. A verificação de duplicatas precisa ser ativada por espaço de trabalho, mas a página atual não exibe o indicador `scan_enabled` da API. Assim, uma verificação desativada pode aparecer como um resultado vazio. Se estiver pendente, desativada, tiver esgotado tentativas ou ignorado um arquivo acima do limite de hash, não trate a tela vazia como prova de que todo objeto armazenado foi comparado.

## Solução de problemas

**A página diz “Não foi possível verificar se há duplicatas.”** Selecione **Repetir**. Confirme que o espaço de trabalho existe, sua sessão está ativa e sua função tem acesso a arquivos.

**Uma cópia oculta não aparece.** A API aplica as mesmas regras de visibilidade de itens ocultos de Arquivos antes de agrupar. Peça a um administrador autorizado do espaço de trabalho que a revise. A página de duplicatas não revela caminhos ocultos.

**Selecionar os mais antigos escolheu a cópia errada para manter.** Escolha **Limpar** e selecione linhas individuais. A marca de mais recente usa `created_at`. O ID só desempata de forma estável.

**O resumo supera o que aparece na tela.** Só os primeiros 100 grupos são retornados, por bytes recuperáveis. Faça a limpeza dos grupos já revisados e atualize para ver os resultados seguintes.

## Guias relacionados

- [Revise duplicatas exatas](/files/review-duplicates)
- [Restaure arquivos excluídos](/files/restore-deleted)
