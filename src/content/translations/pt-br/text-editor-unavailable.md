---
{
  "articleId": "hc-text-editor-unavailable",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas ao abrir um arquivo de texto para edição",
  "summary": "Investigue a ausência de Editar ou o aviso Editor indisponível: confira o limite de 2 MiB, o tipo, o bloqueio, o acesso aos bytes brutos e as regras de envio.",
  "category": "files",
  "articleSlug": "text-editor-unavailable",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts e apps/api/src/pages/api/upload/init.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação. Verificação pontual do código em 2026-10-23 com base em apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts e no processo de início de envios: distinção entre o editor de texto simples/Markdown em página inteira e o editor sobre a prévia, incluindo carregamento do conteúdo atual, controles para salvar, rascunhos e verificações de conflito no cliente. Data original da revisão completa mantida. Produção não consultada.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "editor de texto indisponível",
    "edição de texto no navegador",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "506d03c09a99a62f220f82e86e73bc31ad30600257779c01cdca32abb3c579a0"
}
---
A ausência de **Editar** costuma indicar incompatibilidade do texto, tamanho ou modo de bloqueio do arquivo. Erros de carregamento aparecem de formas diferentes: texto simples e Markdown usam uma tela de erro em página inteira. Outros textos legíveis usam o aviso **Editor indisponível** do editor sobre a prévia.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" alt="Mapa de quatro etapas com tema claro e escuro: conferir se o texto é compatível, o limite de 2 MiB, o bloqueio do arquivo e o erro de carregamento Editor unavailable." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa separa as condições para abrir o editor dos erros após selecionar Edit. <a class="workflow-map-full" href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Confirme o tamanho do arquivo em **Detalhes**. A prévia de texto e **Editar** têm limite exato de 2 × 1024 × 1024 bytes. Arquivos maiores precisam ser baixados e editados localmente.
2. Confira a extensão do nome ou o tipo MIME. Formatos binários incompatíveis não têm editor de texto, mesmo que o nome contenha caracteres legíveis.
3. Confira o modo de bloqueio do próprio arquivo. Um arquivo `full_lock` não tem **Editar** para texto, mesmo após ser desbloqueado com uma senha válida.
4. Se **Editar** aparecer, selecione-o uma vez. Para `.txt`, `.md` e `.markdown` abertos em **Arquivos**, um erro mantém a tela de erro da página inteira com **Tentar novamente**. O editor sobre a prévia de outros textos fecha e informa **Editor indisponível — Não foi possível abrir o editor de texto.** se a busca dos bytes brutos ou a inicialização falhar.
5. Atualize a prévia e tente de novo após restabelecer a conexão. Se a prévia normal também falhar, teste **Baixar**. Regras de acesso, itens ocultos, bloqueios em pastas ancestrais ou arquivo não encontrado podem impedir o acesso aos bytes brutos.
6. Se o editor abrir, mas não salvar, trate isso separadamente. A mensagem **Não foi possível salvar o arquivo.** na página inteira ou **Não foi possível salvar** sobre a prévia pode indicar regras de `upload_files`, armazenamento, extensões, envios simultâneos, destino ou backups bloqueados.

**Regra do bloqueio completo.** Desbloquear dá acesso aos bytes sem mudar o modo `full_lock` armazenado, que continua impedindo o uso do editor. Se tiver autorização, remova ou altere o bloqueio completo antes de reabrir a prévia. Caso contrário, baixe o arquivo e edite-o localmente.

**O que a interface não diagnostica.** O aviso **Editor indisponível** do editor sobre a prévia reúne erros de busca e de inicialização em uma mensagem. O editor em página inteira mostra o erro de carregamento e um controle para tentar de novo. Nenhum desses erros comprova que o arquivo está corrompido. Não há botão para limpar o cache do editor.

## Resultado esperado

Você abre o arquivo no CodeMirror ou identifica o impedimento exato: tipo de texto incompatível, mais de 2 MiB, bloqueio completo do arquivo ainda mantido, erro de acesso aos bytes ou problema temporário ao carregar o editor.

## Guias relacionados

- [Edite arquivos de texto legíveis](/files/edit-text)
- [Use o histórico de versões após um problema ao salvar](/files/version-history)
