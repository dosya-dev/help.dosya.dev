---
{
  "articleId": "hc-select-multiple-files",
  "locale": "pt-br",
  "revision": 1,
  "title": "Selecionar vários arquivos com segurança",
  "summary": "Selecione arquivos e pastas para uma ação em lote, entenda os limites de página e bloqueio e confira a contagem antes de mover, compartilhar, baixar ou excluir.",
  "category": "files",
  "articleSlug": "select-multiple-files",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado na implementação local em 2026-10-14 em apps/web/src/pages/files.tsx, apps/web/src/hooks/use-files-listing.ts, apps/web/src/lib/files-request.ts, apps/web/src/lib/library-request.ts, apps/web/src/lib/bulk-run.ts, apps/api/src/pages/api/files/index.ts e apps/api/src/pages/api/files/batch-delete.ts. Nenhuma ação em lote foi executada em produção.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "selecionar vários arquivos",
    "ações de arquivos em lote",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "4022a95e95ff7c79dfda6c46bbf874e0003f6e863c3f23d9bb404e9f603ea44c"
}
---
A seleção múltipla na página Arquivos do navegador pode incluir arquivos e pastas. O indicador conta os dois tipos. Cada ação em lote aplica suas próprias regras de permissão e combinação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de seleção em Files no navegador com caixas de seleção, cartões destacados, contagem e ações em lote conforme as permissões." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Selecione os itens visíveis, compare cada destaque com o indicador e só então escolha uma ação em lote. <a class="workflow-map-full" href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Abra a página Arquivos na web, no espaço de trabalho, pasta, filtro ou grupo pessoal correto.
- Use itens descartáveis ao aprender a excluir. Excluir uma pasta inclui tudo que está dentro dela. Uma Live Photo selecionada ainda pode incluir seu vídeo vinculado.
- Um arquivo com bloqueio completo só pode ser selecionado após ser desbloqueado. **Marcar tudo** ignora arquivos bloqueados sem token de desbloqueio, mas inclui as pastas visíveis.

## Passos

1. Passe o ponteiro sobre uma linha da lista ou cartão da grade e marque sua caixa de seleção. Clicar com Ctrl no Windows/Linux ou Command no macOS também alterna a seleção do item, em vez de abri-lo.
2. Continue até o indicador **Itens selecionados: N** corresponder aos arquivos e pastas destacados.
3. Para substituir a seleção por todos os itens do resultado atual, escolha **Marcar tudo**:
   - Uma listagem comum de pasta ou grupo seleciona todas as pastas visíveis e a página atual de arquivos, com até 100 arquivos por padrão.
   - Fotos, Vídeos ou Documentos seleciona os itens já carregados na biblioteca, buscados em lotes de 60, sem incluir resultados futuros ainda não vistos.
4. Para remover um item indevido, desmarque sua caixa de seleção. Use **Limpar** para desfazer toda a seleção de arquivos e pastas.
5. Confira a ação disponível:
   - **Baixar ZIP** exige permissão para baixar.
   - **Compartilhar** exige permissão para criar links de compartilhamento e aceita uma pasta ou um ou mais arquivos. Fica desativado para seleções mistas e várias pastas.
   - **Mover** aparece quando a função permite enviar arquivos ou renomear pastas.
   - **Excluir** segue a permissão de excluir arquivos próprios ou quaisquer arquivos e abre uma confirmação.
6. Execute só após conferir o indicador, os tipos de itens e o destino ou a confirmação da ação destrutiva.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Visão de Files mostrando o limite da página visível usado por Select all nas listagens comuns de pastas e grupos." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>A paginação e o carregamento incremental da biblioteca definem quais linhas a operação Select all atual alcança. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Cada item desejado fica destacado uma única vez. O indicador é igual à contagem total dos IDs de arquivos e pastas selecionados. Nenhum dado na nuvem muda até você executar uma ação em lote.

A seleção vale por visualização. Mudar de página, pasta, espaço de trabalho, filtro, grupo, busca ou ordenação da biblioteca a limpa, evitando levar IDs não visíveis para o novo resultado.

## Solução de problemas

**Um arquivo bloqueado não foi selecionado.** Abra-o e desbloqueie-o antes de voltar à seleção. O controle ignora de propósito um arquivo ainda não aberto com bloqueio completo.

**Marcar tudo não incluiu todo o espaço de trabalho.** A ação abrange a página atual da listagem ou as linhas já carregadas da biblioteca. Vá à próxima página ou carregue mais resultados e processe outro lote, conferido separadamente.

**A notificação de exclusão conta mais itens do que aparecem em Excluídos.** A web considera excluídos todos os IDs de cada lote de 20 com resposta HTTP de sucesso, sem usar as contagens reais `deleted` e `folders_deleted` do endpoint. A API pode omitir sem aviso arquivos ocultos, ausentes, já excluídos ou barrados pela permissão de excluir só os próprios. Também pode ignorar uma pasta selecionada por propriedade, bloqueio direto ou de ancestral, autorização da subárvore, estado oculto ou erro interno ao enviá-la à lixeira. Atualize a origem e **Excluídos** e confira quais IDs restam antes de repetir.

**Uma seleção de vários proprietários foi concluída só em parte.** Com `delete_own_files`, arquivos enviados por outra pessoa são omitidos. Uma pasta é ignorada se algum descendente necessário exigir `delete_any_file`. Já um arquivo visível selecionado com bloqueio próprio ou de ancestral causa a recusa de todo o seu lote HTTP. Separe os itens restantes por proprietário ou estado de bloqueio e execute só a seleção corrigida.

**Outra ação em lote informa falhas.** Mover e restaurar contam os sucessos e falhas por item. Atualize a pasta, compare a notificação com as linhas reais e repita só para os objetos que continuam na origem.

## Guias relacionados

- [Organizar arquivos](/files/organize-files)
- [Mover e renomear arquivos](/files/move-and-rename)
