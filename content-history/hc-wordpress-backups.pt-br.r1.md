---
{
  "articleId": "hc-wordpress-backups",
  "locale": "pt-br",
  "revision": 1,
  "title": "Gerenciar backups do WordPress",
  "summary": "Inicie backups do WordPress por escopo, confira os estados local e dosya, veja registros e downloads e entenda a retenção antes de excluir uma cópia com segurança.",
  "category": "integrations",
  "articleSlug": "wordpress-backups",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado em 2026-10-14. Nenhum backup, restauração ou exclusão foi executado em produção. Afirmações conferidas em apps/wordpress/src/Wp/Admin/templates/backups.php, apps/wordpress/src/Wp/Admin/templates/partials/status-card.php, apps/wordpress/src/Wp/Admin/templates/partials/backup-row.php, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php, apps/wordpress/src/Wp/Admin/ListAssembler.php, apps/wordpress/src/Wp/Admin/Ajax.php, apps/wordpress/assets/js/backups.js, apps/wordpress/src/Wp/SettingsSchema.php, apps/wordpress/src/Jobs/BackupJob.php e apps/wordpress/tests/e2e/remote.sh. Os diagramas do fluxo de trabalho descrevem comportamentos confirmados no código.",
  "related": [
    "hc-wordpress-connect",
    "hc-storage-usage"
  ],
  "keywords": [
    "histórico de backups do WordPress",
    "desconectar WordPress",
    "backup de site",
    "envio de arquivo"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d634d6fb184ce5b719f02a2739e42b861e366fae254c6df5492044daeebdb21"
}
---
Use a aba **Backups** do WordPress para iniciar uma tarefa de backup de banco de dados e arquivos, só de banco de dados ou só de arquivos e distinguir a cópia no servidor da cópia salva no dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" alt="Mapa de gestão de backups WordPress com seleção de escopo, progresso, indicadores de armazenamento, registros e verificações para exclusão segura." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha o conteúdo do backup, aguarde a tarefa retomável terminar e leia o indicador **Stored** da linha antes de baixar, restaurar ou remover algo. <a class="workflow-map-full" href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. No wp-admin, abra **dosya Backup**. Só um administrador de site único (`manage_options`) ou da rede multisite (`manage_network_options`) pode usar estes controles.
2. Em **Backups**, leia o cartão de status antes de iniciar outra tarefa. **No backup yet**, **Backed up on this server**, **Uploading to dosya**, **Uploaded to dosya, not yet verified** e **Verified restorable** indicam etapas distintas.
3. Clique em **Back up now** e escolha **Database and files**, **Database only** ou **Files only** em **What to back up**.
4. Se quiser, preencha **Note (optional)**. A extensão mantém até 80 caracteres e mostra a nota abaixo da data e hora de criação do backup.
5. Selecione **Start backup**. Pode haver apenas um backup ou uma restauração em execução por vez. A página desativa o início de outras tarefas enquanto a tarefa avança em etapas curtas e retomáveis.
6. Espere o aviso de resultado e encontre a linha por **Created** e **Type**. A tabela também mostra **Contents**, **Size** e **Stored**. São 20 linhas por página, com paginação **Newer backups** e **Older backups**.
7. **local** significa “salvo só neste servidor”. Prefira **dosya · verified** antes de depender da cópia fora do servidor. **dosya · not verified**, **dosya · uploading** e **dosya · upload failed** precisam de mais atenção.
8. Abra **More actions** para **Download manifest**, downloads de volumes numerados `v0001.dosya`, **View log** ou **Delete**. O download de um backup incremental precisa da cadeia anterior. Use um backup completo para migração.

O primeiro backup salvo remotamente é completo. Tarefas posteriores podem ser incrementais se a cadeia já enviada for elegível. A linha mostra `incremental, <size> new`. O volume padrão é de 64 MiB, com valores aceitos de 16 a 256 MiB. A retenção local é de 1–30 backups, mas Schedule oferece 3, 5 e 10, a menos que outro valor já esteja salvo.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Tela de chave de API do Zapier lembra que os controles de backup WordPress ficam no wp-admin, e não nesta página de configuração da integração." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Não gerencie arquivos de backup WordPress por esta referência de configuração do Zapier. Volte a **dosya Backup → Backups** para status da tarefa, downloads, restauração e exclusão local. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A linha concluída identifica o escopo e o tamanho em bytes. O indicador **Stored** informa se a cópia recuperável existe localmente, ainda está em transferência ou foi verificada pelo dosya. O rodapé soma as quantidades de backups e de bytes mantidos neste servidor WordPress.

## Resolver uma ação com falha ou bloqueada

- **Last backup failed: _cause_** mantém o backup válido anterior visível. Escolha **View log**, corrija a causa informada e use **Retry now**. A nova tentativa repete o escopo que falhou.
- **dosya connection lost, uploads paused** indica que o backup local ainda pode existir, mas a transferência para fora do servidor exige **Connect again**.
- **A backup or restore is running.** Espere a tarefa terminar antes de excluir outro backup local.
- **Delete** desativado informa quantos backups incrementais mais recentes dependem da base selecionada. Remova esses dependentes primeiro. Excluir nesta página remove a cópia do servidor e mantém a cópia no dosya.
- Tarefas automáticas podem atrasar em relação ao horário escolhido, pois o WP-Cron é acionado por uma visita ao site. **Backup overdue** só aparece após 1,5 intervalos do agendamento, quando uma execução inteira deixou de ocorrer.

## Guias relacionados

- [Conectar o WordPress](/integrations/wordpress-connect)
- [Entender o uso do armazenamento](/uploading/storage-usage)
