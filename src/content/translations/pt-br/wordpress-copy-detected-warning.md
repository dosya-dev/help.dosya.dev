---
{
  "articleId": "hc-wordpress-copy-detected-warning",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver aviso de cópia detectada do WordPress",
  "summary": "Resolva o aviso de cópia detectada do WordPress: identifique o clone, interrompa novos backups e conecte a instalação que deve continuar.",
  "category": "integrations",
  "articleSlug": "wordpress-copy-detected-warning",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/api/src/pages/api/wp/sites/[id]/heartbeat.ts, apps/api/src/pages/api/wp/backups/index.ts, apps/wordpress/src/Wp/Connector.php, apps/web/src/pages/integrations/wordpress.tsx e apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php. O comportamento em produção de “Resolver aviso de cópia detectada do WordPress” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "aviso de cópia detectada do WordPress",
    "detalhes de backup do WordPress",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "292a0612b7b9bf3f6210f9109ce9189ea92ac26f0dffb307a435c4beaf64c7a9"
}
---
O dosya reconhece uma instalação do WordPress por um identificador da instalação salvo. Se a mesma credencial informar outra URL do site ou da página inicial, o serviço marca a conexão como **Cópia detectada, confira o site** para impedir que um clone grave na cadeia de backups do site original sem aviso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram como registrar a linha de cópia detectada, distinguir o original do clone, desconectar a credencial copiada e verificar uma pasta separada para o site pretendido." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis mostram como registrar a linha de cópia detectada, distinguir o original do clone, desconectar a credencial copiada e verificar uma pasta separada para o site pretendido. <a class="workflow-map-full" href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. No dosya, abra **Integrações → WordPress** e identifique a linha **Cópia detectada, confira o site**. Registre o nome do site, a URL, o espaço de trabalho e o último backup antes de alterar qualquer instalação.
2. Determine se a URL mudou por migração intencional, clone de testes ou cópia inesperada do banco de dados. Não deixe as duas instalações com a mesma chave do site salva.
3. Pause os backups agendados na cópia que não deve ter a conexão. Um site suspeito de ser clone pode informar status e concluir um backup em andamento, mas a API rejeita todo registro de novo backup.
4. Na instalação que deve continuar, abra **dosya Backup → dosya** e desconecte a credencial copiada se ela ainda puder ser lida. Os backups salvos no dosya são mantidos.
5. Escolha **Connect again**, autorize o espaço de trabalho pretendido e deixe o fluxo criar uma nova conexão restrita. A reconexão pode criar uma pasta do site com um novo sufixo. A reconexão não une a cadeia antiga à nova.
6. Execute um backup manual na instalação pretendida. Confira a nova linha do site e a pasta. Só após confirmar a nova cópia, decida separadamente se vai manter ou remover a conexão antiga.

O aviso de cópia protege a identidade da credencial, sem provar comprometimento. Se a cópia foi inesperada, guarde as duas URLs e as datas e os horários das últimas operações bem-sucedidas.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referência de “Resolver aviso de cópia detectada do WordPress”: visão geral da extensão dosya para WordPress." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Resolver aviso de cópia detectada do WordPress”: visão geral da extensão dosya para WordPress. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Só a instalação do WordPress pretendida pode registrar novos backups com a nova credencial. Os backups remotos anteriores ficam na pasta original, e a nova conexão inicia sua própria cadeia, sem anexar dados do clone ao registro antigo em silêncio.

## Guias relacionados

- [Gerenciar backups do WordPress](/integrations/wordpress-backups)
- [Conferir status de backup](/integrations/wordpress-review-backup-status)
