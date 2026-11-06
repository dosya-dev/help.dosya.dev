---
{
  "articleId": "hc-rclone-limit-transfer-concurrency",
  "locale": "pt-br",
  "revision": 1,
  "title": "Limitar transferências simultâneas no rclone",
  "summary": "Reduza arquivos e fluxos de download paralelos no rclone, faça uma cópia WebDAV controlada e use os dados de Retry-After para definir uma simultaneidade estável.",
  "category": "integrations",
  "articleSlug": "rclone-limit-transfer-concurrency",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-download.md, apps/api/src/pages/webdav/[...path].usage-placement.unit.test.ts e apps/api/src/lib/webdav/methods/get.ts. Nenhum teste de carga chegou à produção.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone limitar transferências simultâneas",
    "detalhes de automação rclone",
    "ajuda dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "ba34c926bdcf33183eb78cce71acb8ee83328a6ada195b44e7efb8131ca8a6d4"
}
---
O rclone normalmente transfere quatro arquivos em paralelo. Arquivos acima de 256 MiB baixados da nuvem para o computador podem abrir mais quatro fluxos de intervalos. Assim, só `--transfers 1` não garante um único download ativo no dosya.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho em quatro etapas: confira a direção com simulação, limite transferências e verificadores, desative fluxos paralelos por arquivo e preserve Retry-After." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho em quatro etapas: confira a direção com simulação, limite transferências e verificadores, desative fluxos paralelos por arquivo e preserve Retry-After. <a class="workflow-map-full" href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Comece com uma pasta sem dados confidenciais. Registre o comando atual, a versão do rclone, a direção e qualquer limite de transferências da chave de API ou função.
2. Simule os mesmos caminhos com `--dry-run`. Mudar a simultaneidade não corrige origem e destino invertidos.
3. Para envios ou cópias comuns, comece com `--transfers 1 --checkers 2`. Aumente um valor por vez só após uma execução medida sem erros.
4. Para downloads do dosya para o computador, acrescente `--multi-thread-streams 0` quando um arquivo precisar usar só um fluxo de intervalo: `rclone copy dosya-webdav:All/sample ./sample-download --transfers 1 --multi-thread-streams 0 --progress`.
5. Observe HTTP `429` e guarde seu valor `Retry-After`. Reduzir simultaneidade não contorna limites diários de saída de dados, armazenamento, frequência de requisições ou tamanho por arquivo.
6. Registre o tempo decorrido, os erros finais e o status de saída. Mantenha as menores configurações que cumpram o prazo da tarefa sem recusas repetidas por limite.

Cada fluxo GET WebDAV, inclusive por intervalo, usa uma vaga de transferência simultânea. O tráfego de protocolo não sofre tetos de chamadas/simultaneidade impostos pelo plano, mas limites explícitos de chave e função valem. Envios ainda seguem restrições de armazenamento e políticas de arquivo.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referência de “Limitar transferências simultâneas no rclone”: visão geral do rclone dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Limitar transferências simultâneas no rclone”: visão geral do rclone dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A transferência controlada termina sem `429`, tempo limite ou recusa de vaga sem explicação. As opções registradas limitam arquivos paralelos e, nos downloads, fluxos dentro de um arquivo grande.

Se o servidor fornecer um intervalo de espera, aguarde em vez de sobrepor execuções. Uma amostra sem erros com pouca simultaneidade, seguida de falhas num valor maior, indica que você deve voltar à última configuração estável, sem acrescentar tentativas ilimitadas.

## Guias relacionados

- [Usar rclone com dosya](/integrations/rclone)
- [Simular sync no rclone](/integrations/rclone-sync-dry-run)
