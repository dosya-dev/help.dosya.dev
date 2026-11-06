---
{
  "articleId": "hc-wordpress-open-backup-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abrir a pasta de backup de um site WordPress",
  "summary": "Abra a pasta no dosya do site conectado certo, confira o caminho gerado e os arquivos de backup salvos e saiba agir com segurança se faltar o controle da pasta.",
  "category": "integrations",
  "articleSlug": "wordpress-open-backup-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado em 2026-10-14. Nenhuma pasta ou backup foi alterado em produção. Afirmações conferidas em apps/web/src/pages/integrations/wordpress.tsx, apps/web/src/pages/integrations/wordpress.test.tsx, apps/api/src/pages/api/wp/sites/index.ts, apps/api/src/pages/api/wp/connect/authorize.ts, apps/api/src/lib/wp/names.ts, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php e apps/wordpress/src/Wp/Admin/templates/partials/connect-card.php. As imagens são diagramas das tarefas e ilustrações gerais, não dados reais de armazenamento.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "abrir pasta de backup do WordPress",
    "operações de backup do WordPress",
    "pasta de backup do WordPress",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f9625c1221b8312e624346babc19f130289b72d54c00df90562a00d8b5a8b4a"
}
---
Cada conexão WordPress autorizada recebe sua própria pasta em `WordPress Backups`. Abra a pasta pela linha do site conectado para que sites de nomes parecidos não levem ao conjunto de backups errado.

<figure class="help-screenshot"><a href="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp" alt="Sequência de abertura da pasta, da linha conferida do site WordPress até seu diretório de backup em Arquivos do dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira primeiro o nome e o host do site. **Open folder** leva direto à pasta raiz registrada para essa conexão. <a href="/screenshots/wordpress-open-backup-folder-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Use a conta do dosya que autorizou o site originalmente e abra **Integrações → WordPress**.
2. Em **Seus sites WordPress**, confira tanto o nome do site em negrito quanto o host em texto menor. Isso evita confundir instalações de produção, testes e clones.
3. Selecione **Abrir pasta** nessa linha. O controle só existe se o registro do site conectado tiver `root_folder_id`. Ele abre Arquivos do dosya com essa pasta selecionada.
4. Confira o caminho de navegação e o nome da pasta. A conexão cria `WordPress Backups/<site name> (<host>)`. Se o nome já existir, a pasta recebe `(2)`, `(3)` ou o próximo sufixo livre, sem reutilizar o diretório de outro site.
5. Inspecione os arquivos comuns nesse local. Compare as datas, os horários e os tamanhos dos backups com a aba **Backups** do WordPress antes de baixar ou restaurar um conjunto.
6. Para ir ao mesmo destino pelo wp-admin, abra **dosya Backup → dosya** e escolha **Open in dosya ↗**. O valor de **Folder** deve corresponder ao destino no app web.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Visão geral da integração WordPress, de onde se acessa a ação da pasta do site conectado." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Comece na visão geral da integração WordPress e use o destino da linha, em vez de buscar por um título de site que pode se repetir. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A página Arquivos do dosya abre a raiz atribuída ao site WordPress escolhido, e o caminho visível da pasta corresponde à conexão conferida. Abrir a pasta, por si só, é uma ação de leitura. Não inicia um backup, não restaura o WordPress nem altera a retenção.

## Se Abrir pasta não aparecer ou levar ao lugar errado

- Se **Abrir pasta** não aparecer, a lista de sites não recebeu o ID da pasta raiz. Atualize a página e confira **dosya Backup → dosya** no wp-admin para ver se mostra **The site's folder in dosya no longer exists. Connect the site again.**
- Se você entrou com outro membro do espaço de trabalho, o site pode não aparecer: a página lista os sites da conta do dosya que os conectou.
- Se a pasta foi excluída, a reconexão cria uma nova chave restrita e um diretório novo com nome único. Não reconstrói os arquivos removidos.
- Se o host ou o nome do site for inesperado, pare antes de baixar ou restaurar algo e resolva um possível aviso de clone na tabela de sites conectados.

## Guias relacionados

- [Conectar o WordPress](/integrations/wordpress-connect)
- [Gerenciar backups do WordPress](/integrations/wordpress-backups)
