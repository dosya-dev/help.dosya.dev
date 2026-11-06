---
{
  "articleId": "hc-rclone-schedule-copy-job",
  "locale": "pt-br",
  "revision": 1,
  "title": "Agendar uma cópia com rclone",
  "summary": "Agende uma cópia rclone já testada com caminhos absolutos, configuração protegida, registros persistentes e status de saída explícito. Confira a primeira execução sem supervisão.",
  "category": "integrations",
  "articleSlug": "rclone-schedule-copy-job",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-copy-vs-sync.md, apps/web/src/pages/integrations/webdav.tsx e apps/api/src/lib/webdav/auth.ts. O comportamento em produção de “Agendar uma cópia com rclone” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone agendar tarefa de cópia",
    "detalhes de automação rclone",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "9bd706ffd82233559a7a83025a12972acf31a1a8ab71dc6b5aabc5c5c31ae3f3"
}
---
Agende só um comando `rclone copy` já verificado. `copy` mantém caminhos exclusivos do destino, mas pode substituir um arquivo do dosya de mesmo nome por uma nova versão. Isole o destino e guarde os registros.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho em quatro etapas: confira uma cópia manual, use caminhos absolutos protegidos, agende sem sobreposição e confira a primeira execução." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho em quatro etapas: confira uma cópia manual, use caminhos absolutos protegidos, agende sem sobreposição e confira a primeira execução. <a class="workflow-map-full" href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Execute manualmente o comando exato com `--dry-run` e depois sem essa opção, num arquivo inofensivo. Confira o destino antes de usar um agendador.
2. Encontre os caminhos absolutos do executável rclone, da origem, do arquivo de configuração e do diretório de registros. O agendador pode ter PATH, diretório pessoal e diretório de trabalho diferentes do terminal.
3. Coloque o comando testado num script protegido com caminhos absolutos do rclone, da origem, da conexão remota, da configuração e do arquivo de registro.
4. Impeça a sobreposição com a execução anterior usando bloqueio ou instância única da plataforma. Guarde a chave de API na configuração restrita, não no crontab ou histórico de comandos.
5. Adicione a entrada cron POSIX ou a ação no Windows Task Scheduler na conta de serviço desejada, com caminho absoluto do script e diretório de trabalho definido explicitamente.
6. Acione o agendamento uma vez agora. Registre o status de saída, leia o novo registro, liste o destino no dosya e compare uma amostra baixada antes de esperar o intervalo normal.

Um script POSIX pode executar `/usr/local/bin/rclone copy /srv/export dosya-webdav:All/nightly --config /etc/rclone/dosya.conf --log-file /var/log/rclone/nightly.log --log-level INFO`.

Uma chave restrita a uma pasta ou a um espaço de trabalho reduz o alcance do agendador, sem exceder as permissões do membro. Revogá-la impede execuções futuras, mas não exclui arquivos já copiados. Substituir um arquivo de mesmo nome acrescenta histórico de versões e usa armazenamento.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referência de “Agendar uma cópia com rclone”: página de visão geral do rclone dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Agendar uma cópia com rclone”: página de visão geral do rclone dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A primeira execução sem supervisão usa a configuração e os caminhos desejados, gera um registro persistente e termina com o destino verificado. Registra falha sempre que a transferência ou seu comando de verificação falha.

`Unknown remote`, `config file not found` e erros locais de origem costumam indicar outro ambiente da conta de serviço. Corrija esse ambiente em vez de copiar o segredo para um local legível por todos.

## Guias relacionados

- [Usar rclone com o dosya](/integrations/rclone)
- [Simular sync no rclone](/integrations/rclone-sync-dry-run)
