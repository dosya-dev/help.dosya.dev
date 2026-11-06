---
{
  "articleId": "hc-text-editor-find-in-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Busque dentro de um arquivo de texto do dosya",
  "summary": "Busque um termo no editor CodeMirror, percorra os resultados sem acionar atalhos de Arquivos e mantenha o documento sem alterações até salvá-lo.",
  "category": "files",
  "articleSlug": "text-editor-find-in-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts e apps/api/src/pages/api/upload/init.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação. Verificação pontual do código em 2026-10-23 com base em apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts e no processo de início de envios: distinção entre o editor de texto simples/Markdown em página inteira e o editor sobre a prévia, incluindo carregamento do conteúdo atual, controles para salvar, rascunhos e verificações de conflito no cliente. Data original da revisão completa mantida. Produção não consultada.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "buscar no arquivo no editor de texto",
    "edição de texto no navegador",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "0bfed7c62dac15ec193de988adb6ed1b9e68ebc7043e122c565b03a845dc44c9"
}
---
Os editores do dosya no navegador usam a busca do CodeMirror. Em **Arquivos**, `.txt`, `.md` e `.markdown` abrem o editor em página inteira. Outros textos reconhecidos abrem o editor sobre a prévia. A busca só muda a seleção e a área exibida. Não cria versão.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" alt="Mapa de quatro etapas com tema claro e escuro: abrir um arquivo de texto compatível, iniciar a busca no editor, percorrer resultados e fechar a busca sem salvar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O fluxo de trabalho diferencia a busca dentro do editor da caixa de busca na página **Arquivos**. <a class="workflow-map-full" href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de buscar.** O botão **Editar** só aparece para arquivos com nome ou tipo MIME reconhecido como texto, de até 2 MiB e que não estejam no modo `full_lock`.

## Etapas

1. Abra o arquivo de texto em **Arquivos** e selecione **Editar** no cabeçalho da prévia. Aguarde a barra com o nome do arquivo e o documento editável. O editor em página inteira carrega o conteúdo atual. O editor sobre a prévia usa a versão selecionada nela.
2. Pressione Ctrl+F no Windows/Linux ou Command+F no macOS. O editor em página inteira abre sua própria busca mesmo no modo **Prévia** do Markdown e volta a mostrar o painel do código-fonte. No editor sobre a prévia, primeiro clique dentro do documento para dar foco ao CodeMirror.
3. Digite uma palavra ou frase específica no painel de busca do CodeMirror. Use as opções de pontuação exata ou de maiúsculas/minúsculas só se estiverem disponíveis no painel e forem necessárias.
4. Vá ao próximo resultado ou ao anterior pelos controles do painel ou pelos atalhos exibidos. Observe a seleção ativa no documento, em vez de se orientar pelo contador da busca do navegador.
5. Se não houver resultados, encurte o termo e confira os espaços em branco, a pontuação e o conteúdo carregado. Selecionar uma versão anterior na lista de versões só fornece bytes antigos ao editor sobre a prévia. O editor em página inteira busca o conteúdo atual.
6. Feche o painel de busca ao terminar. Feche o editor se apenas consultou o texto. Salve alterações intencionais com **Salvar** no editor em página inteira ou **Salvar versão** no editor sobre a prévia.

**Não confunda as duas buscas.** **Pesquisar arquivos...** busca nomes de arquivos e pastas na lista de **Arquivos**. Ctrl/Command+F com o editor em foco busca no documento carregado. Se o foco estiver fora do CodeMirror, a busca do próprio navegador poderá aparecer.

## Resultado esperado

O editor percorre as ocorrências do termo buscado sem alterar o arquivo. A busca não cria nova versão. Para salvar, use **Salvar** no editor em página inteira ou **Salvar versão** no editor sobre a prévia.

## Guias relacionados

- [Edite texto compatível no navegador](/files/edit-text)
- [Confira as versões antes de alterar o conteúdo](/files/version-history)
