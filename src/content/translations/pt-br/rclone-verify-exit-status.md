---
{
  "articleId": "hc-rclone-verify-exit-status",
  "locale": "pt-br",
  "revision": 1,
  "title": "Verificar o status de saída de uma automação com rclone",
  "summary": "Capture o status do processo rclone imediatamente, guarde os erros finais e compare os bytes do destino antes de a automação registrar sucesso na transferência.",
  "category": "integrations",
  "articleSlug": "rclone-verify-exit-status",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-download.md, apps/api/src/lib/webdav/methods/get.ts e apps/api/src/lib/webdav/methods/put.ts. Tratamento do status de saída documentado sem transferência em produção.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone verificar status de saída",
    "detalhes de automação rclone",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e762cef8cc557fe63084afede6f878882108761d5fe2c829e4b9833f052818a"
}
---
Capture o status do rclone logo após o comando, antes que outro comando do shell o substitua. O status de saída `0` indica que a execução não relata erros restantes, mas pode significar que não havia transferências a fazer. Não comprova o conteúdo.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho em quatro etapas: copie com registro, capture o status imediato, compare os bytes separadamente e exija sucesso nos dois status." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho em quatro etapas: copie com registro, capture o status imediato, compare os bytes separadamente e exija sucesso nos dois status. <a class="workflow-map-full" href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Execute a cópia agendada ou manual com registro persistente e estatísticas, mantendo origem e destino explícitos.
2. Em shells POSIX, atribua `status=$?` na linha seguinte. No PowerShell, atribua `$status = $LASTEXITCODE` antes de listar ou conferir qualquer outra coisa.
3. Guarde o resumo final da transferência e cada erro anterior. Uma falha com vários arquivos pode deixar os arquivos anteriores salvos com sucesso.
4. Se `status` for diferente de zero, marque a tarefa como falha e confira o destino antes de repetir. Não apague o registro nem repita todo o lote automaticamente.
5. Quando a cópia tiver status zero, faça uma comparação separada, só de leitura, como em `rclone check SOURCE DESTINATION --download`. Capture o status desse comando de forma independente.
6. Informe sucesso só se ambos os status forem zero e os bytes representativos do destino corresponderem. Guarde o horário da execução, os caminhos, a versão do rclone e as contagens com o comprovante de execução.

No WebDAV do dosya, um PUT bem-sucedido com o mesmo nome cria uma nova versão do arquivo. Um erro posterior não desfaz essa versão. `copy` também mantém arquivos exclusivos do destino. Sua presença não prova que esta execução processou a origem.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referência de “Verificar status de saída de uma automação rclone”: visão geral do rclone dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Verificar status de saída de uma automação rclone”: visão geral do rclone dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A automação só registra sucesso após a transferência e a comparação independente terminarem sem erros, com registros que identifiquem a execução exata. Qualquer status diferente de zero mantém suas evidências e bloqueia ações posteriores de sucesso.

Uma sequência de processos no shell pode ocultar o código do rclone com o de outro processo se o status não for capturado corretamente. Teste o programa intermediário com origem inexistente de propósito antes de confiar nos alertas. Depois remova esse caminho de teste.

## Guias relacionados

- [Usar rclone com o dosya](/integrations/rclone)
- [Simular sync no rclone](/integrations/rclone-sync-dry-run)
