---
{
  "articleId": "hc-rclone-retry-timeout",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver novas tentativas e tempo limite no rclone",
  "summary": "Classifique falhas WebDAV de autenticação, bloqueio, limites e tempo limite no rclone. Limite as tentativas e confira antes de repetir uma execução possivelmente parcial.",
  "category": "integrations",
  "articleSlug": "rclone-retry-timeout",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/auth.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/backup-lock.unit.test.ts e apps/help/src/content/articles/rclone-copy.md. Apenas contratos locais de falha foram revisados. Nenhuma nova tentativa ou transferência em produção foi executada.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone nova tentativa tempo limite",
    "fluxos de trabalho avançados com rclone",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "ed14436df1533ad63b451387b46b1451e0defc74a8012c16b6a4a1ee3cd611b6"
}
---
Separe recusas permanentes WebDAV de falhas transitórias. Autenticação, escopo, permissões, caminho e bloqueios exigem correção. `429` e certas falhas de serviço podem justificar nova tentativa com espera e limite.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho em quatro etapas: registre a falha detalhada, corrija recusas permanentes, respeite Retry-After e confira o destino antes de repetir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho em quatro etapas: registre a falha detalhada, corrija recusas permanentes, respeite Retry-After e confira o destino antes de repetir. <a class="workflow-map-full" href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Repita uma vez o comando com falha usando `-vv --log-file /protected/path/rclone.log`. Registre o primeiro status HTTP e a mensagem sem expor credenciais.
2. Pare de repetir `401 Unauthorized`, `403`, `404 Resource not found` ou `423 Locked`. Corrija primeiro chave/e-mail, permissão de protocolo ou função, caminho ou bloqueio do dosya.
3. Para `429`, respeite `Retry-After` e confirme que outra instância do agendador não está em execução. Reduza `--transfers` e `--checkers` se requisições paralelas causaram o limite.
4. Para tempo limite de transporte ou erros transitórios do servidor, escolha controles finitos como `--retries 3 --low-level-retries 3 --timeout 1m`. Guarde o registro e o status de saída final.
5. Antes de repetir uma gravação, liste o destino. A substituição WebDAV pode já ter criado uma nova versão do arquivo, mesmo que o cliente tenha perdido a resposta.
6. Repita só o menor subconjunto com falha. Compare nomes, tamanhos e bytes representativos. Não considere a tarefa concluída só porque um item posterior teve sucesso.

O dosya retorna `503` com `Retry-After: 5` quando uma alteração WebDAV esgota o limite de tentativas por ocupação do repositório. `429` pode indicar política de requisições, transferências ou saída de dados. Aumentar o tempo limite não corrige chave vencida, item bloqueado ou cota diária esgotada.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referência de “Resolver novas tentativas e tempo limite no rclone”: visão geral do rclone dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Resolver novas tentativas e tempo limite no rclone”: visão geral do rclone dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A execução corrigida limita as tentativas, respeita os intervalos do servidor, evita repetições paralelas sem pausa e termina com o conteúdo do destino conferido. Recusas permanentes continuam sem novas tentativas até que a restrição que as causa seja alterada.

Uma execução com saída diferente de zero pode deixar arquivos ou versões anteriores gravados, pois uma operação com vários arquivos não é transacional. Guarde registros e confira o destino antes de tentar de novo, sobretudo após atingir o tempo limite em um PUT.

## Guias relacionados

- [Copiar com rclone](/integrations/rclone)
- [Baixar com rclone](/integrations/rclone-download)
