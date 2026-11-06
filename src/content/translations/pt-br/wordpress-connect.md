---
{
  "articleId": "hc-wordpress-connect",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conecte um site WordPress",
  "summary": "Conecte o dosya Backup pelo wp-admin, escolha um espaço de trabalho permitido, aprove o site e confira a chave de backup restrita, a pasta e o status.",
  "category": "integrations",
  "articleSlug": "wordpress-connect",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14. Nenhum site de produção conectado. Afirmações conferidas em apps/wordpress/README.md, apps/wordpress/src/Wp/Plugin.php, apps/wordpress/src/Wp/Connector.php, apps/wordpress/src/Wp/Admin/Connect.php, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php, apps/web/src/pages/connect/wordpress.tsx, apps/api/src/lib/wp/connect.ts, apps/api/src/lib/plans.ts, apps/api/src/pages/api/wp/connect/authorize.ts e apps/web/src/pages/connect/wordpress.test.tsx. Diagramas de fluxo de trabalho descrevem controles e resultados verificados, não capturas de produção.",
  "related": [
    "hc-cloud-import-connect",
    "hc-contact-support"
  ],
  "keywords": [
    "backup WordPress",
    "conectar WordPress",
    "integração WordPress",
    "envio de arquivo"
  ],
  "sourceRevision": 7,
  "sourceHash": "c0ec17ca9752810ab1a19dba869e4ed76a3b5d2fa929e85f9d12b00974169ce8"
}
---
Conecte a extensão dosya Backup pelo WordPress, escolha onde guardar as cópias fora do servidor e aprove uma credencial feita para esse site. A conexão nunca pede sua senha de administrador do WordPress.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" alt="Mapa de conexão WordPress da aba dosya à aprovação do espaço de trabalho e ao estado Connected to dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comece na tela dosya Backup do site, aprove host e espaço de trabalho exibidos no navegador e volte ao cartão de conexão. <a class="workflow-map-full" href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de conectar

- A extensão exige WordPress 6.0 ou mais recente, PHP 7.4 ou mais recente, PHP de 64 bits e MySQL ou MariaDB por `mysqli`. Não exige a extensão ZIP do PHP.
- Em uma instalação de site único, entre com uma função que tenha a capacidade `manage_options` do WordPress. Em multisite, use um administrador de rede com `manage_network_options`.
- A conta no dosya que aprova deve ser membro sem restrição de pasta no espaço de trabalho escolhido, com `create_folders` e `upload_files`. Um membro restrito a uma pasta não pode colocar a pasta do site na raiz.
- Planos limitam sites conectados, retenção e proteção: Free 1 site / 7 dias / 24 horas, Starter 3 / 30 / 72, Plus 10 / 90 / 168, Pro 25 / 180 / 336, Business ilimitados / 365 / 720. São limites do plano, não configurações atribuídas automaticamente. Novas conexões começam com retenção de 7 dias e proteção de 24 horas, limitadas pelo plano efetivo. Leia **Retention** e **Protection** do site conectado para os valores reais.

## Etapas

1. No wp-admin, abra **dosya Backup**, selecione a aba **dosya** e pressione **Connect to dosya**.
2. Se o dosya pedir login, entre nesse navegador. Não reutilize uma URL de conexão dos favoritos: o WordPress guarda o pedido pendente por 15 minutos e o código único de aprovação vale 5 minutos.
3. Em **Connect _host_ to dosya**, compare o nome e o host do site com a instalação WordPress de onde iniciou.
4. Em **Salvar backups no espaço de trabalho**, escolha o espaço de trabalho desejado. A página mostra contagem de sites, dias de retenção e horas de imutabilidade do plano.
5. Pressione **Permitir**. O dosya cria `WordPress Backups/<site name> (<host>)`. Se já existir, usa `(2)`, `(3)` ou outro sufixo disponível.
6. Ao voltar ao wp-admin, procure **Connected to dosya**. Confirme a conta, o espaço de trabalho, **Folder**, **Retention** e **Protection** antes do backup.

A chave emitida grava na pasta de backup desse site e registra seus backups. Não pode navegar pelo resto do espaço de trabalho, substituir um backup nem excluir uma cópia protegida.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Página de integração Zapier do dosya só para comparação: WordPress cria a chave por Allow, sem colar chave de API." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Outras integrações podem mostrar configuração de chave de API. WordPress usa a aprovação **Connect to dosya** exclusiva e não deve receber chave de acesso total criada manualmente. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cartão do wp-admin diz **Connected to dosya**, identifica o espaço de trabalho e a pasta selecionados e oferece **Open in dosya ↗** e **Disconnect**. O primeiro backup pode ficar no servidor e enviar uma segunda cópia à pasta exibida.

## Se a conexão falhar

- **Your plan's connected site limit is reached.** Desconecte um site sem uso ou escolha um plano com limite maior de sites.
- **You don't have permission to back up a site into this workspace.** Peça ao administrador permissões para criar pastas e enviar ou escolha um espaço de trabalho onde já as tenha.
- **This connect link expired or was already used. Start again.** Volte à aba **dosya** da extensão e inicie um novo pedido.
- **This connect link does not match the request this site started. Start again.** Use a mesma sessão wp-admin e sua aba mais recente. O estado pertence a um pedido.
- **The site's folder in dosya no longer exists. Connect the site again.** Aprovar de novo cria outra pasta e chave restrita. Não restaura a pasta excluída.
- **Connecting was cancelled. Nothing was changed.** Reinicie só quando puder aprovar o site e o espaço listados.

## Guias relacionados

- [Conecte uma conta na nuvem](/integrations/connect-cloud-account)
- [Fale com o suporte](/troubleshooting/contact-support)
