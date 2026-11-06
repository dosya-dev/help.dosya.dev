---
{
  "articleId": "hc-wordpress-backup-retention",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entender a retenção de backups do WordPress",
  "summary": "Compare o número de backups locais com a data de expiração remota, preserve dependências incrementais e saiba qual cópia do WordPress continuará disponível.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-retention",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/wordpress/src/Wp/SettingsSchema.php, apps/wordpress/src/Wp/Admin/templates/schedule.php, apps/wordpress/src/Jobs/LocalStore.php, apps/wordpress/src/Jobs/BackupJob.php, apps/wordpress/src/Remote/RemoteStore.php, apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/backups/[id]/complete.ts e apps/api/src/pages/api/wp/connect/exchange.ts. O comportamento em produção de “Entender a retenção de backups WordPress” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "retenção de backups do WordPress",
    "detalhes de backup do WordPress",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "d714f9bd0ac27c0c5a5b69c33bc3c3b78e3e5955016798009a163bfec143b5fb"
}
---
O WordPress mantém backups locais por quantidade e remotos por data e hora de expiração. São políticas independentes: a limpeza local não prova que a cópia no dosya expirou, e a expiração remota não muda a quantidade local da extensão.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram quantos backups manter localmente, a retenção remota do site conectado, a limpeza após backup bem-sucedido e as condições automáticas que reiniciam uma cadeia com backup completo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis mostram quantos backups manter localmente, a retenção remota do site conectado, a limpeza após backup bem-sucedido e as condições automáticas que reiniciam uma cadeia com backup completo. <a class="workflow-map-full" href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Abra **dosya Backup → Schedule** e leia **Keep on this server**. A quantidade local permitida vai de 1 a 30. O padrão de uma nova instalação é 3.
2. Abra a aba **dosya** e confira o valor de **Retention** do site conectado. Nesta versão, novas conexões começam com 7 dias, mesmo se o plano da conta permitir retenção maior.
3. Volte a **Backups** e compare cada data e hora de criação com as duas políticas. A conclusão remota define `expires_at` com base no número de dias de retenção salvo para o site.
4. Execute um backup bem-sucedido antes de esperar a limpeza local. Ela ocorre após o sucesso e mantém qualquer backup antigo ainda referenciado por um incremental mantido.
5. Não exclua um backup completo antigo só porque sua data ficou fora da contagem simples. A interface recusa a exclusão se um ou mais backups recentes dependerem dele e informa quantos são.
6. Se uma linha posterior for de backup completo, a cadeia reiniciou automaticamente. A extensão escolhe um backup completo se não houver manifesto remoto anterior utilizável, a cadeia base tiver pelo menos 30 dias, a lista anterior estiver indisponível, faltarem volumes locais necessários ou o limite de referências for excedido. O wp-admin não tem um controle para forçar um backup completo.

A configuração local só remove backups antigos já concluídos, após uma execução bem-sucedida. A revisão do código encontrou a atribuição de `expires_at` pela API, mas nenhum contrato local de rotina de limpeza em produção que garanta exclusão imediata naquele segundo.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referência de “Entender a retenção de backups WordPress”: visão geral da extensão dosya para WordPress." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Entender a retenção de backups WordPress”: visão geral da extensão dosya para WordPress. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Você distingue as cópias regidas pela quantidade local das que têm expiração remota. As bases incrementais necessárias ficam no servidor enquanto referenciadas, e o registro remoto mostra sua data de expiração sem prometer um minuto exato de exclusão física.

## Guias relacionados

- [Gerenciar backups do WordPress](/integrations/wordpress-backups)
- [Conferir status de backup](/integrations/wordpress-review-backup-status)
