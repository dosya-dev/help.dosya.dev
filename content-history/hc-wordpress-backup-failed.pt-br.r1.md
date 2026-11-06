---
{
  "articleId": "hc-wordpress-backup-failed",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver falha de backup do WordPress",
  "summary": "Leia o erro exato do backup do WordPress, distinga um backup local de um envio à nuvem com falha, corrija a causa e tente de novo no mesmo escopo com segurança.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-failed",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php, apps/wordpress/src/Wp/Admin/ListPayload.php, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Remote/RemoteStage.php e apps/wordpress/assets/js/api.js. O comportamento em produção de “Resolver falha de backup do WordPress” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "backup do WordPress com falha",
    "solução de problemas de backup do WordPress",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "287526476d58e2169d2470738b745374ea65f59f6553c4c044a582651834684d"
}
---
Uma execução pode falhar antes de existir um backup utilizável ou concluir o arquivo de backup local e falhar só ao enviá-lo ao dosya. O cartão de status de **Backups** e os indicadores das linhas distinguem os casos. Guarde o texto do erro antes de repetir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram o título da falha, classificação por View log, correção da causa preservando o último backup válido e uma nova tentativa no mesmo escopo que termina com indicador de conclusão." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis mostram o título da falha, classificação por View log, correção da causa preservando o último backup válido e uma nova tentativa no mesmo escopo que termina com indicador de conclusão. <a class="workflow-map-full" href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. No wp-admin do WordPress, abra **dosya Backup → Backups**. É preciso ser administrador num site único ou administrador da rede num multisite. Outras funções não podem executar nem inspecionar tarefas.
2. Leia o título do status e escolha **View log**. Registre o horário do backup, o escopo solicitado e o erro exato. **Failed · …** indica que não há arquivo de backup restaurável. **dosya · upload failed** indica que o arquivo local existe e só a cópia fora do servidor falhou.
3. Corrija a causa antes de repetir. Libere espaço em disco para erros do arquivo de backup, restabeleça o HTTPS de saída para erros do dosya ou reconecte se a aba dosya disser **Connection to dosya lost** ou **This site was disconnected from dosya.dev**.
4. Se o armazenamento estiver quase cheio, confira as exclusões ou a capacidade primeiro. A extensão avisa ao atingir 90% de uso. Quando o armazenamento está cheio, pula o próximo envio e o backup fica só neste servidor.
5. Escolha **Retry now** uma vez. O cartão repete o escopo `full`, `db` ou `files` da execução com falha, sem mudar o conteúdo solicitado em silêncio.
6. Mantenha a página aberta enquanto a tarefa avança. As consultas ocorrem aproximadamente a cada 300 ms, passam a 3 segundos enquanto a tarefa está ocupada e repetem as tentativas após uma perda de conexão após 1 segundo, 3 segundos e 10 segundos antes de indicar a falha.

Não exclua o último backup válido ao investigar. Diretórios de trabalho incompletos com mais de 24 horas podem ser limpos. Backups locais concluídos seguem a configuração separada **Keep on this server**.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referência de “Resolver falha de backup do WordPress”: visão geral da extensão dosya para WordPress." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Resolver falha de backup do WordPress”: visão geral da extensão dosya para WordPress. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A nova linha é concluída com **local**, **dosya · not verified** ou **dosya · verified**, sem indicador de falha. Uma falha só no envio ainda deixa o backup local disponível para baixar e restaurar. Repita após a conexão voltar. Um backup posterior bem-sucedido limpa o status persistente de falha.

## Guias relacionados

- [Conectar WordPress](/integrations/wordpress-connect)
- [Gerenciar backups](/integrations/wordpress-backups)
