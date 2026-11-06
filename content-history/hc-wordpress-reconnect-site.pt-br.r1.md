---
{
  "articleId": "hc-wordpress-reconnect-site",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reconecte um site WordPress desconectado",
  "summary": "Reconecte um site WordPress após revogação ou perda das chaves locais, preserve backups na nuvem e confira com segurança um novo caminho de envio restrito.",
  "category": "integrations",
  "articleSlug": "wordpress-reconnect-site",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php, apps/wordpress/src/Wp/Connector.php, apps/api/src/pages/api/wp/connect/authorize.ts, apps/api/src/pages/api/wp/connect/exchange.ts, apps/api/src/pages/api/wp/sites/[id]/disconnect.ts. O comportamento de “Reconecte um site WordPress desconectado” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress reconectar site",
    "solucionar problemas de backup WordPress",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "d997d122569300700e23c20c9e33b5327f9fd51e85ccdc33fff178326f15d51e"
}
---
Reconecte se a chave salva do site foi revogada ou não pode mais ser descriptografada após mudança nas chaves de segurança do WordPress. Backups existentes no dosya ficam seguros, mas os envios param até concluir uma nova aprovação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" alt="Quatro painéis: identificar chave ilegível ou revogada, aprovar Connect again, anotar a nova pasta do site e confirmar que um backup manual chega ao dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: identificar chave ilegível ou revogada, aprovar Connect again, anotar a nova pasta do site e confirmar que um backup manual chega ao dosya. <a class="workflow-map-full" href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **dosya Backup → dosya** e identifique o estado. **Connection to dosya lost** indica mudança nas chaves locais. **This site was disconnected from dosya.dev** indica revogação da chave remota.
2. Anote a pasta antiga, o último envio, a retenção e a proteção, se ainda visíveis. Não exclua backups antigos ao recuperar acesso.
3. Escolha **Connect again**, entre na conta desejada no dosya e selecione **Salvar backups no espaço de trabalho** para o espaço de trabalho correto.
4. Escolha **Permitir** uma vez e volte logo. O código é de uso único e vence em 5 minutos. O pedido pendente do WordPress vence após 15 minutos.
5. Confirme o novo cartão **Connected to dosya**. O fluxo cria uma credencial nova e pode criar uma pasta de site com sufixo exclusivo. Não presuma que reassocia a cadeia remota anterior.
6. Inicie um backup manual e espere **dosya · not verified** ou **dosya · verified**. Use **Open in dosya ↗** para confirmar a nova pasta antes de alterar a cópia antiga preservada.

Se o navegador retornar **This connect link expired or was already used. Start again.**, inicie uma nova aprovação pelo wp-admin. Não reutilize a URL nem o código de outra sessão do navegador.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referência de “Reconecte um site WordPress desconectado”: visão geral da extensão WordPress do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Reconecte um site WordPress desconectado”: visão geral da extensão WordPress do dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Os envios voltam com uma credencial nova restrita à pasta do site. Backups anteriores ficam no dosya e não são excluídos ao desconectar ou reconectar. A nova conexão começa com seu próprio backup completo atual.

## Guias relacionados

- [Conecte o WordPress](/integrations/wordpress-connect)
- [Gerencie backups](/integrations/wordpress-backups)
