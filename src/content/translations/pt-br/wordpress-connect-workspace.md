---
{
  "articleId": "hc-wordpress-connect-workspace",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conecte um site WordPress a um espaço de trabalho do dosya",
  "summary": "Aprove um site WordPress para um espaço de trabalho do dosya, entenda a chave restrita e confirme a pasta, a retenção e a proteção.",
  "category": "integrations",
  "articleSlug": "wordpress-connect-workspace",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/web/src/pages/connect/wordpress.tsx, apps/api/src/lib/wp/connect.ts, apps/api/src/pages/api/wp/connect/authorize.ts, apps/api/src/pages/api/wp/connect/exchange.ts, apps/wordpress/src/Wp/Connector.php, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php e apps/wordpress/readme.txt. O comportamento de “Conecte um site WordPress a um espaço de trabalho do dosya” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress conectar espaço de trabalho",
    "operações de backup WordPress",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "b47995de6f0d65efb97c5758448b8f0000c6dc354f5f760702e0d2edb22786ba"
}
---
A conexão dá a uma instalação WordPress uma chave `wp_site` exclusiva, restrita a uma pasta de site recém-criada. Não dá à extensão acesso geral ao espaço de trabalho.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" alt="Quatro painéis: iniciar Connect to dosya, selecionar entre todos os espaços de trabalho de que é membro com permissões conferidas em Allow, aprovar autorização restrita à pasta e confirmar os dados da conexão." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: iniciar Connect to dosya, selecionar entre todos os espaços de trabalho de que é membro com permissões conferidas em Allow, aprovar autorização restrita à pasta e confirmar os dados da conexão. <a class="workflow-map-full" href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Confirme WordPress 6.0 ou mais recente, PHP 7.4 ou mais recente, conexão MySQL ou MariaDB e PHP de 64 bits. Entre na conta no dosya que participa do espaço de trabalho de destino.
2. No wp-admin, abra **dosya Backup → dosya** e selecione **Connect to dosya**. O pedido de aprovação no navegador vence após 15 minutos no WordPress.
3. Em **Salvar backups no espaço de trabalho**, escolha o espaço desejado. O seletor lista todos os espaços de que é membro. Usa o ativo por padrão, se presente, ou a primeira linha. Não filtra antes por permissões de backup.
4. Leia a autorização e escolha **Permitir** uma vez. A autorização exige separadamente `create_folders` e `upload_files`. Função insuficiente retorna **You don't have permission to back up a site into this workspace** e não cria conexão. A chave aceita fica restrita à nova pasta do site em `WordPress Backups`.
5. Volte ao wp-admin dentro do prazo para a troca única do código. O código vale 5 minutos e não pode ser reutilizado. Tentativa vencida diz **This connect link expired or was already used. Start again.**
6. Confirme **Connected to dosya** e anote **Folder**, **Retention** e **Protection**. Execute um backup manual e espere o indicador de cópia fora do servidor.

O site envia endereço, nome e dados de backup ao dosya. Se PHP sodium não estiver disponível, a extensão avisa que a chave salva fica sem criptografia no banco de dados do WordPress.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referência de “Conecte um site WordPress a um espaço de trabalho do dosya”: visão geral da extensão WordPress do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Conecte um site WordPress a um espaço de trabalho do dosya”: visão geral da extensão WordPress do dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O site tem uma credencial própria restrita e uma pasta exclusiva sob `WordPress Backups`, e a aba dosya identifica a conta e o espaço de trabalho. Conexões atuais começam com retenção de 7 dias e proteção de 24 horas. Valem os dados exibidos, mesmo se a página do plano mostrar limites maiores.

## Guias relacionados

- [Conecte o WordPress](/integrations/wordpress-connect)
- [Gerencie backups WordPress](/integrations/wordpress-backups)
