---
{
  "articleId": "hc-search-files",
  "locale": "pt-br",
  "revision": 1,
  "title": "Pesquisar arquivos no espaço de trabalho correto",
  "summary": "Pesquise nomes de arquivos e pastas na página Arquivos, dentro da visualização e do espaço de trabalho ativos. Se faltar um item, limpe ou ajuste os filtros.",
  "category": "files",
  "articleSlug": "search-files",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificados a página Arquivos em inglês e o código web/API atual em 2026-10-14. A captura de tela local isolada usa dados controlados da API atual e confirma a pesquisa de roadmap na página do espaço de trabalho Acme Studio. Código e testes confirmaram a consulta por nome após uma pausa na digitação, os limites por espaço de trabalho/pasta/filtro/grupo, o retorno à primeira página, a comparação sem diferenciar maiúsculas, o tratamento literal de porcentagem e sublinhado e as regras de visibilidade por ocultação, bloqueio e função. Não foram observadas nem são afirmadas indexação de conteúdo ou buscas entre espaços de trabalho. Adicionado mapa da interface específico da tarefa, derivado dos controles verificados. Visual e textos repetidos revisados conforme as instruções existentes do guia e o tema da captura de tela. Migração: apps/help/scripts/rewrite-task-copy.mjs. Sem alterações no comportamento do produto ou nas imagens.",
  "related": [
    "hc-organize-files",
    "hc-move-rename",
    "hc-navigate-web-app",
    "hc-contact-support"
  ],
  "keywords": [
    "pesquisar arquivos",
    "encontrar arquivo",
    "nome de arquivo",
    "pesquisar pasta",
    "pesquisar espaço de trabalho",
    "alcance da pesquisa",
    "resultado de pesquisa ausente",
    "filtros"
  ],
  "sourceRevision": 3,
  "sourceHash": "2d2d6ba1427089ba692e97530e5dd5c82b6f6d6fc0adeb353307cf465f75302e"
}
---
Abra **Arquivos** no espaço de trabalho em que o item deve estar e use o campo menor **Pesquisar arquivos...** na barra de ferramentas de Arquivos. Ele busca nomes de arquivos e pastas na visualização atual. Não pesquisa o conteúdo dos arquivos nem reúne todos os espaços de trabalho em uma lista de resultados.

O campo maior no cabeçalho do app pode pesquisar outros destinos, como configurações, integrações e ajuda. Use o campo da barra de ferramentas de Arquivos para filtrar a lista exibida na página.

<figure class="help-screenshot"><a href="/screenshots/file-search-scope-map-2026-10-14.webp"><img src="/screenshots/file-search-scope-map-2026-10-14.webp" alt="Mapa da pesquisa de arquivos em quatro passos: espaço de trabalho, visualização Files, consulta por nome e verificação do resultado." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa da interface: escolha o espaço de trabalho e a visualização de Arquivos antes de pesquisar um nome. <a href="/screenshots/file-search-scope-map-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Confira o nome do espaço de trabalho no seletor do canto superior esquerdo.
- Confira o caminho de navegação da pasta atual e a seleção na barra lateral. A pasta, o filtro de tipo ou o grupo selecionado define a visualização em que a pesquisa de Arquivos é feita.
- Comece por uma parte característica do nome do arquivo, sem tentar adivinhar o caminho completo.
- Outro membro pode ter acesso a um item que você não vê. Os resultados seguem as regras de função, itens ocultos e bloqueio de pasta.
- Se o item pode ter sido excluído, pesquise na visualização **Excluídos** adequada apenas se sua função permitir acessá-la.

## Passos: pesquisar na visualização atual de Arquivos

1. Abra **Arquivos**.
2. Selecione o espaço de trabalho correto.
3. Para pesquisar na raiz do espaço de trabalho, escolha o ícone de início e **Tudo**. Para pesquisar só em uma pasta, tipo ou grupo, abra essa visualização primeiro.
4. Digite parte do nome do arquivo ou da pasta em **Pesquisar arquivos...**. O dosya aguarda uma breve pausa na digitação e começa pela primeira página de resultados.
5. Confira as linhas restantes e compare as colunas de nome, tipo, tamanho, data e origem, quando disponíveis.
6. Abra o resultado e verifique se é o item desejado.
7. Limpe o campo de pesquisa para restaurar a pasta ou visualização filtrada atual.

<figure class="help-screenshot">
  <a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Página Files do dosya no espaço de trabalho Acme Studio, com roadmap em Search files e Q4 product roadmap.pdf como único resultado." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>A pesquisa na barra de ferramentas de Arquivos filtra a visualização ativa pelo nome. O espaço de trabalho continua sendo Acme Studio, e o PDF roadmap correspondente é a única linha exibida. <a href="/screenshots/search-files-results-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Passos: ampliar uma pesquisa sem resultados

1. Limpe o campo de pesquisa.
2. Escolha o ícone de início para voltar à raiz do espaço de trabalho atual.
3. Escolha **Tudo** se **Documentos**, **Vídeos**, **Imagens**, **Compartilhado**, **Oculto**, **Excluídos** ou um grupo estiver selecionado.
4. Pesquise uma parte menor e característica do nome. A comparação não diferencia maiúsculas de minúsculas, portanto isso não deve determinar o resultado.
5. Se o item não estiver na raiz, abra as pastas prováveis e repita a pesquisa.
6. Mude de espaço de trabalho só se o item pertencer a outro e repita a pesquisa lá.
7. Se outro membro vê o item e você não, peça a um proprietário do espaço de trabalho para revisar sua função, restrição a uma pasta, regras de itens ocultos e bloqueio da pasta.

## Resultado esperado

A lista de Arquivos passa a mostrar arquivos e pastas cujos nomes correspondem à consulta na visualização ativa. Limpar a consulta restaura essa visualização sem mudar o espaço de trabalho selecionado.

O resultado abre o item existente. A pesquisa não cria uma cópia, não move o item nem altera suas permissões.

## Limites e visibilidade da pesquisa

- A pesquisa usa o espaço de trabalho ativo. Só retorna resultados de outro depois que você muda para ele.
- A pasta atual limita a listagem a essa pasta. Volte ao início ou abra outra pasta se o item estiver em outro lugar.
- Filtros de tipo, grupos e as visualizações Excluídos e Oculto mantêm seu alcance enquanto houver uma consulta por nome.
- A consulta busca nomes de arquivos e pastas armazenados. Este guia não afirma haver pesquisa de texto completo em PDFs, documentos, arquivos compactados, imagens ou metadados de mídia.
- Itens ocultos ou inacessíveis seguem suas regras de visibilidade. A pesquisa não contorna funções, restrições a uma pasta ou bloqueios.
- Os caracteres literais `%` e `_` são tratados como partes do nome, não como curingas de pesquisa.
- Mudar a consulta reinicia a listagem na página um, para que um número de página antigo não esconda os primeiros resultados.

## Solução de problemas

**Nenhum arquivo corresponde à pesquisa.** Limpe o campo, escolha início e **Tudo** e pesquise uma parte menor do nome. Confira se estava em uma pasta, grupo ou filtro de tipo.

**Um arquivo aparece em um espaço de trabalho, mas não em outro.** Os conteúdos são separados. Mude para o espaço de trabalho do arquivo. Mudar o contexto não move o arquivo.

**Um colega encontra o arquivo e você não.** Primeiro, compare o espaço de trabalho e a pasta exatos. Depois, peça a um proprietário para revisar o acesso, a política de itens ocultos, o bloqueio e funções restritas a uma pasta.

**A pesquisa encontra o nome, mas não as palavras no documento.** A pesquisa de Arquivos descrita aqui busca nomes. Abra uma prévia compatível e use seus controles internos ou baixe o arquivo e pesquise com um app local adequado.

**A lista de resultados parece restrita demais.** Saia da visualização ativa de Documentos, Vídeos, Imagens, Compartilhado, Oculto, Excluídos ou de um grupo antes de pesquisar de novo.

**Um arquivo renomeado não corresponde mais à consulta antiga.** Pesquise o novo nome salvo. Renomear muda o que a pesquisa por nome indexa e exibe.

## Perguntas frequentes

### Posso pesquisar arquivos em outro espaço de trabalho?

Sim, depois de mudar para ele. A página Arquivos pesquisa no contexto de um espaço de trabalho ativo por vez.

### Arquivos pesquisa dentro dos documentos?

O fluxo de trabalho descrito aqui busca nomes de arquivos e pastas. Este guia não afirma haver indexação do texto completo dos documentos.

### Por que não encontro um arquivo mesmo sabendo o nome?

As causas comuns são: espaço de trabalho errado, outra pasta, filtro ou grupo ativo, item excluído ou oculto ou restrições de acesso. Amplie a visualização nessa ordem antes de pedir ajuda.

## Guias relacionados

- [Organizar arquivos com pastas, favoritos e grupos](/files/organize-files)
- [Mover e renomear arquivos ou pastas](/files/move-and-rename)
- [Navegação no app web](/account/navigate-web-app)
- [Contatar o suporte com informações úteis](/troubleshooting/contact-support)
