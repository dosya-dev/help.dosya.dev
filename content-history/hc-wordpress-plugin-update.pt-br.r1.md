---
{
  "articleId": "hc-wordpress-plugin-update",
  "locale": "pt-br",
  "revision": 1,
  "title": "Atualizar a extensão do dosya no WordPress",
  "summary": "Atualize a extensão do dosya no WordPress com segurança, confira a conclusão da atualização do banco e teste o agendamento preservado e a conexão com o espaço de trabalho.",
  "category": "integrations",
  "articleSlug": "wordpress-plugin-update",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/wordpress/dosya-backup.php, apps/wordpress/src/Wp/Plugin.php, apps/wordpress/src/Wp/SettingsSchema.php, apps/wordpress/readme.txt e apps/web/src/pages/integrations/wordpress.tsx. O comportamento em produção de “Atualizar a extensão dosya no WordPress” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "atualização da extensão do WordPress",
    "solução de problemas de backup do WordPress",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "08b723e6491dbd3ca8bd029508f91a3bec9a407503bdf612cbe1bb2d2af65ae6"
}
---
A versão atual do repositório se identifica como dosya Backup 0.3.0. Ao mudar de versão, a extensão instala ou atualiza a tabela de tarefas e mantém as configurações existentes. Sites que nunca salvaram configurações ficam com agendamento automático desativado, sem ganhar backups diários inesperados.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram como registrar configurações e dados da conexão, instalar o pacote oficial, conferir o agendamento e o espaço de trabalho preservados e concluir um backup de teste do banco de dados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis mostram como registrar configurações e dados da conexão, instalar o pacote oficial, conferir o agendamento e o espaço de trabalho preservados e concluir um backup de teste do banco de dados. <a class="workflow-map-full" href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Antes de atualizar, abra **dosya Backup → Schedule** e registre o agendamento, o horário, a quantidade local a manter, as exclusões, a opção de cópia de segurança e as opções de e-mail. Registre o espaço de trabalho e a pasta conectados na aba **dosya**.
2. Confira se o servidor ainda atende aos requisitos de WordPress 6.0+, PHP 7.4+, PHP de 64 bits e MySQL ou MariaDB. Faça um backup utilizável do site antes de mudar o código da extensão.
3. Use **Plugins → Add New → Upload Plugin** com o `dosya-backup.zip` oficial ou o controle normal de atualização do WordPress se esse controle oferecer o mesmo pacote. Não exclua dados da extensão para atualizar.
4. Distinga ativação de migração posterior de versão. Falhas de ativação, incluindo PHP sem 64 bits com `PHP_INT_SIZE < 8`, banco não compatível ou problemas na instalação da tabela de tarefas, desativam a extensão e interrompem o processo com `wp_die`. Na inicialização normal `plugins_loaded`, uma falha da tabela na migração de versão registra um erro de inicialização e deixa a extensão inativa nessa requisição.
5. Reabra **dosya Backup** e confira o agendamento salvo e os dados da conexão. Se aparecer **Connection to dosya lost**, reconecte em vez de colar ou copiar a chave do site.
6. Faça um backup manual do banco e confira o indicador final e o registro. O teste usa poucos dados para testar o acesso à tabela de tarefas, a criação do arquivo de backup e a credencial remota existente.

Desativar remove ações agendadas e na fila do Action Scheduler. Não deixe a extensão inativa se espera backups automáticos. A atualização, por si só, não verifica se um backup antigo pode ser restaurado. Guarde a cópia anterior à atualização.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referência de “Atualizar a extensão dosya no WordPress”: visão geral da extensão dosya para WordPress." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Atualizar a extensão dosya no WordPress”: visão geral da extensão dosya para WordPress. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A extensão atualizada carrega, mantém a configuração salva pretendida e conclui um backup controlado. A migração de versão só registra a nova versão do banco da extensão após instalar a tabela de tarefas com sucesso.

## Guias relacionados

- [Conectar o WordPress](/integrations/wordpress-connect)
- [Gerenciar backups](/integrations/wordpress-backups)
