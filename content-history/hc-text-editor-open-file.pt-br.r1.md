---
{
  "articleId": "hc-text-editor-open-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra um arquivo de texto no editor do dosya",
  "summary": "Abra arquivos de texto compatíveis de até 2 MiB, diferencie o editor de texto simples/Markdown em página inteira do editor sobre a prévia e identifique erros de carregamento.",
  "category": "files",
  "articleSlug": "text-editor-open-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts e apps/api/src/pages/api/upload/init.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação. Verificação pontual do código em 2026-10-23 com base em apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts e no processo de início de envios: distinção entre o editor de texto simples/Markdown em página inteira e o editor sobre a prévia, incluindo carregamento do conteúdo atual, controles para salvar, rascunhos e verificações de conflito no cliente. Data original da revisão completa mantida. Produção não consultada.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "abrir arquivo no editor de texto",
    "edição de texto no navegador",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "11424f9226d1cb779256aedbc6790a545b4384bcb69a631fe65441d0aacc311b"
}
---
A prévia e a edição de texto usam o mesmo detector de tipos legíveis, mas **Editar** exige mais duas condições: o arquivo deve ter até 2 MiB e não pode ter bloqueio completo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" alt="Mapa de quatro etapas com tema claro e escuro: escolher a versão da prévia de texto, conferir se é editável, selecionar Edit e verificar se o CodeMirror carregou esses bytes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa mostra o editor sobre a prévia, cujo conteúdo inicial vem da versão selecionada na prévia só para leitura. Texto simples e Markdown agora abrem um editor separado, em página inteira, com o conteúdo atual. <a class="workflow-map-full" href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Texto reconhecido.** O dosya aceita extensões comuns de texto simples, Markdown, JSON, YAML, CSV/TSV, XML, HTML/CSS, JavaScript/TypeScript, Python, SQL, shell, configuração, legendas e código-fonte. Também reconhece tipos MIME de texto e nomes sem extensão, como `README`, `LICENSE`, `Dockerfile`, `Makefile` e `.env`.

## Etapas

1. Em **Arquivos**, selecione o nome do arquivo para abri-lo. `.txt`, `.md` e `.markdown` usam o editor em página inteira, que busca o conteúdo atual, qualquer que seja a versão da prévia. Outros textos reconhecidos usam o editor sobre a prévia. Selecione **Atual** ou escolha uma versão anterior se quiser usar seus bytes como ponto de partida.
2. Confira se a prévia mostra texto em vez de um cartão de arquivo incompatível. A prévia recusa conteúdo acima de 2 MiB e informa que o arquivo é grande demais para ser exibido.
3. Procure **Editar** no cabeçalho. O controle não aparece para arquivos acima de 2 MiB nem para arquivos cujo próprio modo de bloqueio seja `full_lock`.
4. Selecione **Editar**. O editor em página inteira busca os dados atuais do arquivo e revalida o conteúdo bruto atual. O editor sobre a prévia busca os bytes brutos da versão selecionada, inclusive de versões anteriores. Ambos iniciam o CodeMirror com quebra automática de linha.
5. Confirme o nome do arquivo. O editor em página inteira tem **Salvar**. No Markdown, há também os modos **Dividir**, **Editar** e **Prévia**, com **Editar** e **Prévia** em telas estreitas. O editor sobre a prévia tem **Salvar versão** e carrega suporte de sintaxe para linguagens reconhecidas.
6. Se o carregamento falhar, o editor em página inteira fica na tela de erro com **Tentar novamente**. O editor sobre a prévia fecha e informa **Editor indisponível — Não foi possível abrir o editor de texto.** Confira o acesso e a conexão antes de tentar de novo.

**Nota sobre codificação.** A prévia reconhece marcas de ordem de bytes UTF-16 little-endian e big-endian. O editor usa o navegador para carregar a resposta como texto. Guarde uma cópia local separada antes de editar um arquivo cuja codificação precise ser preservada.

## Resultado esperado

O editor em página inteira abre o conteúdo atual de texto simples ou Markdown com **Salvar**. O editor sobre a prévia abre a versão selecionada com **Salvar versão**. Se houver erro de carregamento, ele aparece na interface de erro do respectivo editor e nenhuma versão é criada.

## Guias relacionados

- [Use o fluxo de trabalho de edição de texto do dosya](/files/edit-text)
- [Confira a linha do tempo de versões do arquivo](/files/version-history)
