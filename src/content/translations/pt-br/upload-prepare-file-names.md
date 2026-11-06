---
{
  "articleId": "hc-upload-prepare-file-names",
  "locale": "pt-br",
  "revision": 1,
  "title": "Preparar nomes de arquivos antes de enviar",
  "summary": "Prepare os nomes considerando a normalização do dosya, o limite de 255 caracteres, as regras de extensão e a criação de versões com o mesmo nome antes de enviar um lote grande.",
  "category": "uploading",
  "articleSlug": "upload-prepare-file-names",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-15. O comportamento em produção não foi testado nesta revisão. Verificado com base em apps/web/src/lib/upload-limits.ts, apps/web/src/lib/validation-policy.generated.ts, apps/web/src/lib/dropped-entries.ts, apps/api/src/pages/api/upload/init.ts e apps/api/src/lib/workspace-do/durable-object.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "preparar nomes de arquivos para envio",
    "preparação e verificação prévia do envio",
    "ajuda do dosya",
    "envio de arquivo"
  ],
  "sourceRevision": 5,
  "sourceHash": "4d4cdaab75b1c862bf45c7ed9e22c8636e4f0f6383d02b10fca6cbdabac42411"
}
---
O envio web normaliza os nomes antes de validá-los. Remove espaços no início e no fim, troca `/` e `\\` por `_`, remove caracteres de controle ASCII e troca os nomes completos `.` ou `..` por `_`. O resultado deve ter no máximo 255 caracteres.

As regras de envio do espaço de trabalho podem permitir ou bloquear extensões. O dosya extrai a extensão do sufixo final em minúsculas. Um arquivo de mesmo nome no mesmo destino normalmente vira uma nova versão do existente. Renomeie um dos originais antes se ambos precisarem continuar como itens ativos separados.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" alt="Verificação prévia de nomes de arquivo em quatro etapas: nomes repetidos, limite de 255 caracteres, regras de extensão do espaço de trabalho e nome de uma amostra armazenada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira nomes repetidos, tamanho dos nomes e extensões antes do lote. Envie uma amostra e confirme o nome armazenado em <strong>View file</strong>. <a class="workflow-map-full" href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Abra a pasta final no dosya e compare os nomes de origem com os arquivos ativos. Escolha novos nomes se não quiser criar uma nova versão.
2. Mantenha cada nome com até 255 caracteres após remover espaços nas pontas, incluindo a extensão. Nomes maiores são recusados com **Name too long (max 255)**.
3. Substitua os separadores de caminho e caracteres de controle ASCII se a grafia exata armazenada for importante. Caso contrário, o envio os normaliza automaticamente.
4. Mantenha aspas comuns, apóstrofos, `<` e `>` se a plataforma local permitir. A regra atual do dosya para nomes de um só segmento não recusa esses caracteres.
5. Confirme que cada sufixo final respeita a lista de extensões permitidas ou bloqueadas do espaço de trabalho. Arquivos sem extensão são indicados como **(no extension)** quando a lista exige uma.
6. Envie uma amostra, aguarde **Concluído** e escolha **Ver arquivo** para conferir o nome armazenado. Se a normalização mudou o nome pretendido, renomeie o original local antes do lote maior.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Visualização Files do dosya com nomes de arquivos existentes e o botão Upload destacado para uso após conferir nomes repetidos." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Confira os nomes existentes no destino antes de usar <strong>Upload</strong>, pois um nome exatamente igual é tratado como criação de versão. <a href="/screenshots/files-upload-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Cada linha aceita na fila tem um nome reconhecível e válido, além de uma extensão permitida. Nomes de origem distintos criam itens ativos distintos. Uma correspondência exata intencional atualiza o histórico de versões do item existente.

Envios de pastas ignoram automaticamente `.DS_Store`, `Thumbs.db`, `desktop.ini` e nomes AppleDouble iniciados por `._`. Um arquivo com sufixo bloqueado aparece em uma linha com erro **File type .ext is not allowed in this workspace**. Se o sufixo não estiver na lista permitida, aparece **is not in the allowed list**. Corrija o nome local, remova a linha recusada e adicione o original renomeado como novo envio, em vez de clicar em Repetir sem mudar a entrada.

## Guias relacionados

- [Enviar arquivos e pastas ao dosya](/uploading/files-and-folders)
- [Ler os estados de recusa e conclusão de arquivos renomeados](/uploading/progress-and-states)
