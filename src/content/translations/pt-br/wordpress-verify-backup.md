---
{
  "articleId": "hc-wordpress-verify-backup",
  "locale": "pt-br",
  "revision": 1,
  "title": "Verificar backup concluído do WordPress",
  "summary": "Confirme a conclusão local de um backup do WordPress, distinga envio de verificação remota e, se quiser, confira a integridade dos volumes locais.",
  "category": "integrations",
  "articleSlug": "wordpress-verify-backup",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Cli.php, apps/wordpress/src/Archive/VolumeReader.php, apps/api/src/pages/api/wp/backups/[id]/complete.ts e apps/wordpress/src/Wp/Admin/ListPayload.php. O comportamento em produção de “Verificar backup concluído do WordPress” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "verificar backup do WordPress",
    "detalhes de backup do WordPress",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "b4925cd8c4b95dbbbfc303d8ed6d7c8a470362a8bf135077b666b59a2962e6f7"
}
---
Um arquivo de backup concluído, um envio bem-sucedido e a verificação remota são três estados distintos. Veja primeiro as ações disponíveis e o indicador de armazenamento da linha. Use o WP-CLI se precisar validar os bytes dos volumes locais.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram como localizar a linha concluída, distinguir indicadores remotos, conferir cada volume local com wp dosya verify e testar a restauração num site descartável." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis mostram como localizar a linha concluída, distinguir indicadores remotos, conferir cada volume local com wp dosya verify e testar a restauração num site descartável. <a class="workflow-map-full" href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Abra **dosya Backup → Backups** e localize a linha pela data e hora de criação, pela nota, pelo tipo e pelo conteúdo. Uma linha com falha não tem as ações Restore ou Download e não é um backup concluído.
2. Confirme a conclusão local: uma linha normal concluída informa o tamanho e lista os downloads dos volumes e oferece **Restore**. **local** significa que a cópia só existe neste servidor WordPress.
3. Leia o indicador remoto. **dosya · uploading** está incompleto. **dosya · not verified** indica que a conclusão do envio foi aceita, mas o dosya ainda não confirmou todos os volumes. **dosya · verified** comprova a verificação remota.
4. Se houver acesso à linha de comando, execute `wp dosya list` para copiar o ID exato do backup e depois `wp dosya verify <backup-id>`. Isso lê cada volume local e confere seu SHA-256 e a estrutura do arquivo de backup.
5. **N volumes verified.** só comprova a integridade local. **Volume N is missing or damaged.** identifica o primeiro volume local com falha, sem alterar o indicador remoto.
6. Para ter confiança na recuperação, mantenha a linha e suas dependências e faça um teste controlado de restauração numa instalação descartável. A verificação não prova que o app restaurado funciona corretamente.

A conclusão remota valida até 2.000 volumes e 2.000 referências, confere se os arquivos estão ativos, nas pastas corretas e com os tamanhos certos e só aceita referências a backups enviados ou verificados do mesmo site.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referência de “Verificar backup concluído do WordPress”: visão geral da extensão dosya para WordPress." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Verificar backup concluído do WordPress”: visão geral da extensão dosya para WordPress. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

O backup tem uma linha local concluída e utilizável, um estado remoto bem identificado e, se o WP-CLI foi executado, uma comprovação de integridade dos volumes locais. Você sabe se a cópia é só local, foi enviada e aguarda verificação ou foi verificada remotamente.

## Guias relacionados

- [Gerenciar backups do WordPress](/integrations/wordpress-backups)
- [Conferir status de backup](/integrations/wordpress-review-backup-status)
