---
{
  "articleId": "hc-wordpress-disconnect-site",
  "locale": "pt-br",
  "revision": 1,
  "title": "Desconecte um site WordPress com segurança",
  "summary": "Revogue a chave restrita de um site WordPress, interrompa envios futuros para fora do servidor, preserve backups armazenados e saiba reconectar com segurança.",
  "category": "integrations",
  "articleSlug": "wordpress-disconnect-site",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14. Nenhum site de produção desconectado. Afirmações conferidas em apps/web/src/pages/integrations/wordpress.tsx, apps/web/src/pages/integrations/wordpress.test.tsx, apps/api/src/pages/api/wp/sites/[id]/disconnect.ts, apps/api/src/pages/api/wp/sites/[id]/disconnect.unit.test.ts, apps/wordpress/src/Wp/Connector.php, apps/wordpress/src/Wp/Admin/AdminPage.php, apps/wordpress/assets/js/dosya.js e apps/wordpress/src/Wp/SiteKeyStore.php. Ilustrações mostram o fluxo de decisão confirmado. Verificação restrita em 2026-10-23: apps/wordpress/assets/js/dosya.js usa window.confirm no wp-admin, enquanto apps/web/src/pages/integrations/wordpress.tsx exibe botões Cancel e Disconnect. Redação da confirmação agora distingue as interfaces. Data da revisão completa original mantida.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress desconectar site",
    "operações de backup WordPress",
    "revogar chave de site WordPress",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "b4cbdf67ff31ed04a3f2c6af9c79d3f774e39eef64753b8adec26ca670c5e1a7"
}
---
Desconectar revoga a chave restrita do site no dosya e impede envios posteriores para fora do servidor. Os backups já no dosya, a pasta, os registros no banco de dados e os bloqueios de proteção ativos permanecem.

<figure class="help-screenshot"><a href="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp" alt="Fluxo seguro para desconectar WordPress: identificar site, conferir backups mantidos, confirmar e revogar acesso." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira cópias recuperáveis antes de confirmar. Desconectar remove acesso do site escolhido, mas mantém deliberadamente os backups já enviados. <a href="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Escolha o controle conforme seu acesso. A conta que conectou o site pode usar **Integrações → WordPress** no dosya. Um administrador do WordPress pode usar **dosya Backup → dosya** nessa instalação.
2. Confira o nome e o host exatos antes de desconectar. Abra a pasta e confirme ao menos uma cópia armazenada utilizável se precisar de recuperação fora do servidor.
3. No dosya, abra **Ações para _site_**, escolha **Desconectar** e leia **Desconectar _site_ do dosya? Os backups já armazenados no dosya são mantidos.** No wp-admin, pressione **Disconnect** e leia o aviso equivalente do site.
4. No app web, escolha **Cancelar** para manter a conexão ou pressione **Desconectar** para prosseguir. No wp-admin, cancele ou aceite a confirmação nativa do navegador. Os botões são do navegador, não da extensão.
5. No app web, espere **Site desconectado** e `_site_ is no longer connected. Its backups are kept.` A linha sai da lista ativa.
6. No wp-admin, a página recarrega após a requisição. O cartão volta a **Store copies in dosya** com **Connect to dosya**.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Visão geral da integração WordPress, com ação Disconnect no menu da linha de um site." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A rota web desconecta a linha nomeada. O wp-admin também pode desconectar o próprio site usando a credencial dele. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A chave de API é excluída, sua entrada no cache é invalidada e o registro do site passa a indicar que ele está desconectado. Registros de backup, arquivos, pastas e bloqueios remotos permanecem. Backups locais no servidor WordPress não mudam.

A revogação não pode ser desfeita. Reconectar autoriza uma chave nova e pode criar uma pasta com outro sufixo exclusivo. Confirme o novo valor de **Folder** em vez de presumir que a pasta mantida foi reutilizada.

## Falhas e recuperação

- **Não foi possível desconectar** no dosya indica que o servidor não confirmou a revogação. Mantenha o estado do diálogo e tente de novo após conferir a conexão.
- Pelo wp-admin, a extensão tenta cancelar um envio remoto aberto e desconectar remotamente. Depois apaga a chave local, mesmo se a chamada falhar. Se a página voltar a **Store copies in dosya**, reconecte antes de esperar outra cópia fora do servidor.
- Se o dosya depois informar **This site was disconnected from dosya.dev**, selecione **Connect again**. Backups no dosya ficam seguros enquanto envios estão parados.
- Desconectar não cancela o agendamento local do WordPress. Tarefas podem continuar criando backups só no servidor até que você defina **Automatic backups** como **Off** na aba **Schedule**.

## Guias relacionados

- [Conecte o WordPress](/integrations/wordpress-connect)
- [Gerencie backups do WordPress](/integrations/wordpress-backups)
