---
{
  "articleId": "hc-wordpress-plugin-install",
  "locale": "pt-br",
  "revision": 1,
  "title": "Instalar a extensão de backup do dosya no WordPress",
  "summary": "Instale a extensão dosya Backup pelo ZIP oficial, confira o agendamento padrão, conecte seu espaço de trabalho e verifique o primeiro backup na nuvem antes de depender dele.",
  "category": "integrations",
  "articleSlug": "wordpress-plugin-install",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado em 2026-10-14. Não houve uso de conta de produção nem instalação de cliente nativo. Afirmações do produto conferidas em src/lib/wordpress-integration.ts, src/pages/integration/wordpress.astro, apps/wordpress/dosya-backup.php, apps/wordpress/bin/build, apps/wordpress/src/Wp/Plugin.php, apps/wordpress/src/Wp/SettingsSchema.php, apps/wordpress/src/Wp/Scheduler.php, apps/wordpress/src/Wp/Connector.php, apps/wordpress/src/Wp/SiteKeyStore.php, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php, apps/wordpress/src/Wp/Admin/templates/partials/status-card.php, apps/wordpress/src/Wp/Admin/AdminPage.php, apps/wordpress/assets/js/backups.js, apps/api/src/lib/wp/connect.ts, apps/api/src/lib/wp/site-auth.ts, apps/api/src/lib/plans.ts, apps/api/src/pages/api/wp/connect/authorize.ts, apps/wordpress/tests/unit/Wp/ConnectorPkceTest.php, apps/wordpress/tests/unit/Wp/SettingsSchemaTest.php, apps/wordpress/src/Wp/Admin/Ajax.php, apps/wordpress/src/Wp/Admin/Connect.php, apps/api/src/pages/api/wp/connect/exchange.ts e apps/wordpress/src/Wp/Admin/ViewModel/RunningCard.php. Procedimento do cliente externo conferido em https://wordpress.org/documentation/article/manage-plugins/ e https://developer.wordpress.org/plugins/cron/. Diagramas claros e escuros mostram controles e resultados documentados, não capturas da interface. Conferência pontual do código em 2026-10-23: apps/wordpress/src/Wp/SiteKeyStore.php::seal retorna valor plain: se sodium_crypto_secretbox não estiver disponível. apps/wordpress/src/Wp/Admin/templates/dosya.php expõe o aviso de chave sem criptografia. O texto sobre armazenamento da chave agora preserva essa condição. A data da revisão completa original foi mantida.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "instalar extensão de backup do WordPress na nuvem",
    "instalador dosya-backup.zip",
    "WordPress 6.0 com PHP 7.4",
    "conectar ao dosya",
    "backup do WordPress verificado",
    "agendamento de backup do WordPress"
  ],
  "sourceRevision": 6,
  "sourceHash": "973039d6af2e1191bb13731a39f0e33ea7b83b7e726e9428af8c17f5c97582d8"
}
---
Instale **dosya Backup 0.3.0** pelo ZIP oficial no WordPress e conecte o site ao dosya se quiser cópias fora do servidor. A instalação, a autorização e o primeiro backup são verificações separadas. Você pode fazer backups locais sem uma conta do dosya. O envio à nuvem exige conectar o site.

## Conferir o site e baixar

A extensão exige **WordPress 6.0+**, **PHP 7.4+**, **PHP de 64 bits** e **conexão MySQL ou MariaDB por mysqli**. Use uma conta de administrador do WordPress autorizada a instalar e ativar extensões. No multisite, instale e gerencie pela administração da rede. A página do dosya usa `manage_network_options` no multisite, em vez de `manage_options` em site único. Se a hospedagem bloquear o envio de extensões, ela precisa liberar essa função antes do procedimento por ZIP.

Baixe [dosya-backup.zip](https://dosya.dev/downloads/wordpress/dosya-backup.zip). Use o pacote oficial de instalação manual, sem escolher resultados de busca com nome parecido. Mantenha o ZIP compactado para enviar ao WordPress. Sua pasta principal é `dosya-backup`, com `dosya-backup.php` e o agendador de tarefas incluído.

Uma ativação nova habilita backup **diário às 03:00** no fuso horário do site WordPress. Confira **Schedule** logo se quiser só backups manuais. Os padrões também mantêm **3 backups locais**, usam volumes do arquivo de backup de **64 MiB**, ativam a cópia de segurança antes de restaurar e os e-mails de falha e deixam e-mails de sucesso desativados. A retenção aceita **1–30** backups locais, e os volumes aceitam **16–256 MiB**. Essas configurações locais são separadas da retenção na nuvem.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" alt="Configuração de backup WordPress: enviar e ativar dosya-backup.zip, conferir Schedule, conectar ao dosya e verificar o primeiro backup na nuvem." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A ativação inicia o agendamento padrão. Um cartão Connected to dosya é uma verificação separada de um backup dosya · verified. <a class="workflow-map-full" href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas: instalar e ativar

1. No wp-admin, abra **Plugins → Add New Plugin** (**Add New** em algumas versões do WordPress) e **Upload Plugin**.
2. Escolha `dosya-backup.zip`, clique em **Install Now**, espere a instalação terminar e escolha **Activate Plugin**. No multisite, use o controle de ativação de rede correspondente.
3. Abra o menu **dosya Backup**. Se quiser conectar antes de qualquer backup, confira primeiro **Schedule** e desative backups automáticos até concluir a configuração. Caso contrário, um backup só local pode ser executado antes da conexão.
4. Confira a versão na lista de extensões. Se a ativação falhar, resolva o requisito exato em vez de reinstalar o mesmo pacote repetidamente.

Dois erros de ativação são **dosya Backup needs 64-bit PHP.** e **dosya Backup needs a MySQL or MariaDB database connection.** Eles desativam a extensão, sem deixá-la utilizável. Peça à hospedagem que corrija a arquitetura PHP ou a configuração do banco. Substitua um ZIP corrompido/incompleto ou uma dependência do agendador com falha por um pacote oficial novo.

## Conectar o site ao armazenamento na nuvem

1. Em **dosya Backup → dosya**, clique em **Connect to dosya**. Entre na página do dosya no navegador e confira URL/nome do site e o espaço de trabalho.
2. Escolha um espaço de trabalho onde você tenha permissões para **Criar pastas** e **Enviar arquivos**. Membros restritos a uma pasta não podem criar a pasta do site na raiz do espaço de trabalho. Um endereço local ou privado não é uma URL válida para um site conectado à nuvem.
3. Autorize o site e volte ao wp-admin. A autorização usa um código de uso único protegido pelo desafio PKCE do site. Você não cola uma chave de API da conta no WordPress. Com PHP sodium disponível, o site criptografa sua credencial exclusiva usando as chaves de segurança do site. Sem sodium, a extensão salva a chave sem criptografia e avisa sobre esse estado.
4. Confira **Connected to dosya**, conta/espaço de trabalho e **Folder** no cartão de conexão. **Open in dosya ↗** permite inspecionar o destino.

O WordPress mantém a conexão pendente por **15 minutos**. Após a autorização, o código de troca dura **5 minutos** e só pode ser usado uma vez. Se interromper o fluxo, reinicie por Connect to dosya, sem reenviar o retorno de autenticação antigo. O dosya recebe o endereço e o nome do site e os backups que você faz. Eles podem incluir conteúdo do banco e arquivos do site. Configure exclusões ou criptografia antes de salvar dados que não pretende enviar.

Cada site recebe uma credencial sem permissão de excluir e restrita à pasta de backup. Ela não dá ao servidor WordPress acesso REST comum de toda a conta, WebDAV ou S3. Os backups ficam em **WordPress Backups** no espaço de trabalho autorizado e consomem armazenamento no dosya. O plano efetivo da conta limita conexões e retenção/proteção na nuvem conforme abaixo. O cartão da conexão atual mostra os valores configurados.

| Plano | Sites conectados | Retenção máxima | Bloqueio máximo após envio |
| --- | ---: | ---: | ---: |
| Free | 1 | 7 dias | 24 horas |
| Starter | 3 | 30 dias | 72 horas |
| Plus | 10 | 90 dias | 168 horas |
| Pro | 25 | 180 dias | 336 horas |
| Business | Ilimitados | 365 dias | 720 horas |

Bloqueios na nuvem impedem a substituição e a exclusão até expirarem, inclusive pela sua conta. Não envie um teste com dados confidenciais se espera excluí-lo logo. A mensagem **Your dosya plan does not allow another connected site.** exige liberar uma vaga de conexão ou mudar de plano antes de repetir.

## Verificar o resultado com um primeiro backup

Em **Backups**, escolha **Back up now**, selecione **Database and files** para conferir o site inteiro e clique em **Start backup**. Mantenha a página aberta ao conferir o progresso. O trabalho em segundo plano usa o Action Scheduler incluído. A página de administração aberta também pode avançar tarefas se a execução em segundo plano/loopback estiver indisponível. Uma tarefa na fila não prova que bytes chegaram ao dosya.

Espere uma linha concluída e confira seu status **Stored**. **dosya · verified** significa que o dosya confirmou todos os volumes. **dosya · not verified** indica que o envio foi feito, mas que a confirmação dos volumes está pendente. Uma linha só local fica no servidor. Se o envio falhou ou o armazenamento lotou, não é uma cópia de recuperação fora do servidor. Use Open in dosya para conferir o destino e guarde um backup baixado para um teste independente de restauração antes de depender dele.

Em **Schedule**, escolha off, daily ou weekly e confira a próxima execução. O agendamento do WordPress depende de a hospedagem/cron acionar o agendador. Assim, 03:00 é o horário previsto, sem garantia de conclusão. Confira exclusões, retenção local e entrega de e-mails de falha. O agendamento pula uma execução se houver outra tarefa em execução. Restaurar é uma operação separada e destrutiva que pode substituir o banco de dados ou os arquivos atuais do site. Não use Restore só para verificar a instalação.

## Resolver problema de configuração

| Mensagem/estado | Recuperação |
| --- | --- |
| **This connect link expired or was already used. Start again.** | Inicie outra conexão no wp-admin e volte logo após autorizar. |
| **This connect link does not match the request this site started. Start again.** | Use a mesma requisição do site/navegador e abandone o retorno de autenticação antigo. |
| **Could not reach dosya to finish connecting. Please try again.** | Confira o HTTPS de saída da hospedagem e reinicie. |
| **Connection to dosya lost** após mudar chaves de segurança do site | Clique em Connect again. A credencial criptografada antiga não pode ser lida com novos sais criptográficos. Backups existentes na nuvem continuam seguros. |
| **The site's folder in dosya no longer exists. Connect the site again.** | Investigue quem removeu a pasta e reconecte. |
| **Session expired** numa ação de administração | Recarregue/entre no wp-admin para obter uma nova sessão e nonce de ação. |
| Tarefa travada ou envio com falha | Leia **Log**, confira o disco local, o agendador/cron e a rede e inspecione a linha real do backup antes de iniciar outra tarefa. |

## Atualizar, desativar e remover

Para atualizar manualmente por ZIP, salve antes um backup que funcione. Envie o ZIP oficial novo pela mesma tela Plugins e confirme a substituição da extensão existente no WordPress. O código atualiza as tabelas de tarefas por versão e mantém as configurações e a conexão. Uma instalação antiga sem configurações salvas não ganha o agendamento diário de instalação nova só com essa atualização.

A desativação remove backups agendados e etapas na fila, mas mantém as configurações da extensão, os dados de tarefas e a conexão. Reativar habilita de novo o agendamento salvo. **Disconnect** revoga a conexão remota se ela estiver acessível e esquece a credencial local. A ação tenta abortar envios abertos, sem garantia. A confirmação diz **Backups already stored in dosya are kept.** Se a revogação remota não alcançou o dosya, confira o site conectado lá também.

Excluir o código da extensão não aciona limpeza personalizada de desinstalação para configurações salvas, tabelas de tarefas ou backups. Distinga a remoção da extensão da exclusão dos dados: desconecte antes, guarde cópias de recuperação e gerencie explicitamente os backups locais e na nuvem e seus bloqueios. Backups só locais não sobrevivem à perda do servidor só porque a extensão já esteve ativa.

## Resultado esperado

O WordPress lista a extensão dosya Backup como ativa, o agendamento configurado corresponde à sua intenção e a primeira cópia na nuvem está verificada no espaço de trabalho escolhido. Instalar, por si só, não equivale a um backup verificado.

## Guias relacionados

- [Conectar um site WordPress](/integrations/wordpress-connect)
- [Gerenciar backups do WordPress](/integrations/wordpress-backups)
