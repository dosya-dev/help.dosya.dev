---
{
  "articleId": "hc-wordpress-backup-protection-window",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entender backups protegidos do WordPress",
  "summary": "Confira o prazo exato de bloqueio de um backup do WordPress, entenda qual chave do site está restrita e aguarde antes de excluir dados protegidos na nuvem.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-protection-window",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/backups/[id]/complete.ts, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Admin/Ajax.php, apps/wordpress/src/Jobs/LocalStore.php, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php e apps/api/src/pages/api/wp/connect/exchange.ts. O comportamento em produção de “Entender backups protegidos do WordPress” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "período de proteção de backups do WordPress",
    "detalhes de backup do WordPress",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "7a9b4ad07083365bcb7dd8d6fed02a91334a2ceef5195da30994e4d65e235ba7"
}
---
Todo backup remoto concluído do WordPress recebe um horário `locked_until`. Até esse horário, a chave do site não pode excluir nem alterar a cópia protegida, e a linha em Backups mostra **🔒 until …**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram como localizar uma linha salva, conferir o indicador dosya, separar o prazo de bloqueio da pasta remota das restrições contínuas às rotas da chave do site e distinguir a exclusão local." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis mostram como localizar uma linha salva, conferir o indicador dosya, separar o prazo de bloqueio da pasta remota das restrições contínuas às rotas da chave do site e distinguir a exclusão local. <a class="workflow-map-full" href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Abra **dosya Backup → Backups** no wp-admin e localize a linha remota pela data e hora de criação e pela nota.
2. Confira se a linha está salva fora do servidor: deve mostrar **dosya · not verified** ou **dosya · verified**. Uma linha **local** não tem período de proteção do dosya.
3. Leia **🔒 until …** e sua dica de ferramenta. O prazo usa o fuso horário do site WordPress e indica só quando expira o bloqueio da pasta do backup remoto. As restrições de rotas da chave do site continuam depois. A expiração não libera rotas de alteração ou exclusão.
4. Esse prazo é um controle da nuvem do dosya. Não bloqueia o arquivo de backup separado no servidor WordPress, e o indicador nada afirma sobre pastas de backups anteriores referenciados.
5. Se o prazo ainda não chegou, mantenha a cópia. Desconectar o site revoga sua chave, mas mantém os backups salvos e não reduz um bloqueio existente.
6. Distinga **Delete** no wp-admin do bloqueio na nuvem. A ação remove o diretório local do backup e só verifica dependentes locais mais recentes. Não espera o prazo do indicador nem exclui a pasta remota protegida.

Uma nova conexão começa atualmente com 24 horas de proteção. O modelo de planos prevê limites maiores, mas o prazo da linha e o valor de **Protection** da aba dosya são os valores oficiais desta conexão.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referência de “Entender backups protegidos do WordPress”: visão geral da extensão dosya para WordPress." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Entender backups protegidos do WordPress”: visão geral da extensão dosya para WordPress. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A linha exibe o prazo exato do bloqueio da pasta do backup remoto, e a credencial do site não pode alterar essa pasta na nuvem antes desse prazo. A exclusão local no wp-admin continua separada, regida pelas dependências incrementais locais, e não pelo prazo de proteção remota.

## Guias relacionados

- [Gerenciar backups do WordPress](/integrations/wordpress-backups)
- [Conferir status de backup](/integrations/wordpress-review-backup-status)
