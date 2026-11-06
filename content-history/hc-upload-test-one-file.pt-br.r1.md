---
{
  "articleId": "hc-upload-test-one-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Fazer uma verificação prévia de envio com um arquivo",
  "summary": "Envie uma amostra com nome único à pasta final, aguarde Concluído e use Ver arquivo e Detalhes para verificar destino, nome e tamanho.",
  "category": "uploading",
  "articleSlug": "upload-test-one-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-15. O comportamento em produção não foi testado nesta revisão. Verificado com base em apps/web/src/router.tsx, apps/web/src/pages/uploads.tsx, apps/web/src/lib/upload-runner.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/body-pipeline.ts e apps/web/src/components/file-detail-panel.tsx.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "testar envio com um arquivo",
    "preparação e verificação prévia do envio",
    "ajuda do dosya",
    "envio de arquivo"
  ],
  "sourceRevision": 5,
  "sourceHash": "93d09dc9f537b292895d1a27f65eb4862ae97bc45affadfb89cabcabbf4f5d8b"
}
---
Uma verificação prévia com um arquivo confere espaço de trabalho, pasta, função, cota de armazenamento, regra de extensão, caminho da transferência e confirmação de conclusão antes de um envio grande. Use uma amostra pequena e representativa, com nome único. Um nome exatamente igual no destino pode criar uma nova versão do item existente.

A rota **Envios** exige `access_upload`, e a área de envio exige `upload_files`. As configurações do espaço de trabalho também podem restringir extensão, tamanho, armazenamento por membro, envios simultâneos ou pasta de destino. Arquivos acima de 50 MiB usam partes retomáveis de 10 MiB. Um teste pequeno não verifica esse caminho em várias partes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" alt="Verificação prévia com um arquivo em quatro etapas: amostra sem nome repetido, seleção final de Folder, acompanhamento de Queued a Done e conferência do caminho de destino e dos bytes baixados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use um arquivo representativo no destino final e pare se houver Error. Confira o caminho armazenado e os bytes baixados antes de ampliar o envio. <a class="workflow-map-full" href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Crie ou escolha um arquivo original pequeno, com extensão igual à do lote maior e nome que ainda não exista no destino.
2. Abra **Envios**, confirme o espaço de trabalho ativo e defina **Pasta** em **Opções de envio** para o local final exato.
3. Escolha **Escolher arquivos**, adicione só a amostra e confirme que a **Fila de envios** mostra um arquivo com nome e tamanho esperados.
4. Mantenha a aba aberta enquanto a linha passa de **Na fila** para progresso em porcentagem e, ao final, **Concluído**. Investigue um **Erro** antes de adicionar mais originais.
5. Escolha **Ver arquivo** na linha concluída, abra **Detalhes** e compare nome armazenado e tamanho exibido com a amostra local.
6. Escolha **Abrir local de destino** e confirme que o arquivo está na pasta final. Baixe-o e abra-o se a verificação prévia também precisar testar a recuperação dos bytes.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Visualização Files do dosya com conteúdo do destino visível e botão Upload destacado antes da verificação prévia com um arquivo." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Confira se o nome já existe no destino antes de usar a ação <strong>Upload</strong> destacada. <a href="/screenshots/files-upload-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A amostra chega a **Concluído**, pode ser aberta pela linha concluída e aparece na pasta escolhida do espaço de trabalho com nome e tamanho esperados. O arquivo local de origem permanece sem alterações.

**Esta função não permite enviar arquivos** indica que a página está visível, mas falta `upload_files`. Peça ajuda ao proprietário ou administrador. Uma recusa do espaço de trabalho por tamanho ou extensão cita a configuração exata. Uma verificação prévia pequena bem-sucedida comprova o caminho comum de um arquivo, o destino e as permissões. Porém, para um lote de produção acima de 50 MiB por arquivo, teste também uma amostra grande de envio em várias partes antes de uma transferência sem supervisão.

## Guias relacionados

- [Enviar arquivos e pastas ao dosya](/uploading/files-and-folders)
- [Interpretar os estados da amostra na fila](/uploading/progress-and-states)
