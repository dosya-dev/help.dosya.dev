---
{
  "articleId": "hc-search-file-type",
  "locale": "pt-br",
  "revision": 1,
  "title": "Filtrar resultados da pesquisa por tipo de arquivo",
  "summary": "Use Imagens, Vídeos ou Documentos para pesquisar extensões de arquivo compatíveis nas pastas acessíveis do dosya. Carregue e confira todos os resultados na web.",
  "category": "files",
  "articleSlug": "search-file-type",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 em apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/library-request.ts, apps/web/src/components/library/library-view.tsx e apps/api/src/lib/library/kinds.ts. Não foram solicitados resultados das bibliotecas em produção.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "pesquisar tipo de arquivo",
    "pesquisa, ordenação e visualizações",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "52f1ce126def21d0e185f6d85a9293b2e5e6427503e472a2a317187259d6f994"
}
---
As opções **Imagens**, **Vídeos** e **Documentos** da barra lateral abrem bibliotecas web que abrangem todas as pastas acessíveis do espaço de trabalho. Não se limitam à pasta no caminho de navegação, não examinam o conteúdo dos arquivos nem deduzem o tipo a partir de dados MIME.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-file-type-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho da biblioteca por tipo de arquivo: opções Images, Videos e Documents, pesquisa por nome, ordenação por data e carregamento de 60 itens." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha uma biblioteca definida por extensões, pesquise nomes desse tipo e continue carregando até o total confirmar que todos os resultados acessíveis estão presentes. <a class="workflow-map-full" href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Extensões compatíveis

- **Imagens** inclui .png, .jpg, .jpeg, .gif, .svg, .webp, .bmp, .heic, .heif, .avif, .tif e .tiff.
- **Vídeos** inclui .mp4, .mov, .avi, .mkv, .webm, .m4v, .3gp, .mpg, .mpeg e .wmv.
- **Documentos** inclui .pdf, .doc, .docx, .xls, .xlsx, .ppt, .pptx, .csv, .txt, .md, .rtf, .odt, .ods, .odp e .epub.

Um arquivo com extensão fora dessas listas não entra em nenhuma das três bibliotecas.

## Passos

1. Em **Arquivos** na web, escolha **Imagens**, **Vídeos** ou **Documentos** na barra lateral. Sua função deve permitir acessar a página Arquivos. Membros restritos a uma pasta só recebem resultados da subárvore atribuída.
2. Use o campo correspondente: **Pesquisar fotos...**, **Pesquisar vídeos...** ou **Pesquisar documentos...**. Após 300 milissegundos, a pesquisa compara partes do nome sem diferenciar maiúsculas de minúsculas. % e _ são caracteres literais.
3. Escolha a ordem por data. A biblioteca de imagens oferece **Data da foto · mais recente**, **Data da foto · mais antiga** e **Data de envio · mais recente**. As bibliotecas de vídeos e documentos usam **Data de criação** nos dois primeiros rótulos.
4. Confira os grupos por mês e o total. A primeira requisição carrega no máximo 60 itens.
5. Se houver mais resultados, selecione **Carregar mais N**. O controle carrega até 60 itens adicionais. A conclusão aparece como **Total: N fotos.**, **Total: N vídeos.** ou **Total: N documentos.**

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Lista de resultados do dosya para conferir nomes e contagens ao entrar em Photos, Videos ou Documents, bibliotecas definidas por extensão." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Confira os nomes de arquivos e a quantidade carregada em relação ao total antes de abrir um item da biblioteca selecionada. <a href="/screenshots/search-files-results-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Cada linha retornada tem uma extensão do tipo selecionado e está dentro do acesso do membro. Arquivos excluídos ficam de fora. Membros sem permissão para ocultar arquivos não recebem arquivos ocultos nem descendentes de pastas ocultas. Quem pode gerenciar itens ocultos pode vê-los. O bloqueio do próprio arquivo pode deixá-lo visível como item restrito. Descendentes de uma pasta com bloqueio completo ficam fora da biblioteca até o membro ter um token de desbloqueio da pasta ainda válido. A consulta só busca nomes. A presença de um texto dentro de um documento não faz esse documento aparecer nos resultados.

Escolher **Tudo** sai da biblioteca e volta à pasta que estava na URL. Selecionar o tipo e fazer a consulta são operações de leitura: nunca convertem, movem ou alteram etiquetas de arquivos.

## Solução de problemas

- **A biblioteca informa que não há resultados.** Tente uma parte menor do nome do arquivo ou limpe o campo.
- **Falta um formato conhecido.** Compare a extensão final com as listas acima. Extensões incompatíveis ficam fora dessas bibliotecas por definição.
- **Só parte do total está visível.** Continue em **Carregar mais N** até aparecer a mensagem com a contagem final.
- **A página informa “Não foi possível carregar fotos.”, “Não foi possível carregar vídeos.” ou “Não foi possível carregar documentos.”** Leia o erro exibido e pressione **Tentar novamente**.

## Guias relacionados

- [Pesquisar arquivos](/files/search-files)
- [Organizar arquivos](/files/organize-files)
