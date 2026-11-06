---
{
  "articleId": "hc-wordpress-status-load-error",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas ao carregar status de backups WordPress",
  "summary": "Distinga falha ao listar sites WordPress de falha ao listar backups de um site, preserve evidências e tente de novo sem desconectar sites saudáveis.",
  "category": "integrations",
  "articleSlug": "wordpress-status-load-error",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/web/src/pages/integrations/wordpress.tsx, apps/api/src/pages/api/wp/sites/index.ts, apps/api/src/pages/api/wp/sites/[id]/backups.ts, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php. O comportamento de “Resolva problemas ao carregar status de backups WordPress” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress erro ao carregar status",
    "solucionar problemas de backup WordPress",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "982ad96605f6142742f5c2d0c2fe23b5f767fa41521176fd4a209e24d2265f19"
}
---
A página da integração WordPress faz uma requisição de sites e uma de backups por site exibido. Uma falha geral e uma linha com detalhes de backup desconhecidos têm causas diferentes e não devem levar à mesma recuperação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" alt="Quatro painéis: capturar alerta da conta, isolar uma linha de backup Unknown, comparar evidências no wp-admin e guardar resposta com falha sem dados sensíveis." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: capturar alerta da conta, isolar uma linha de backup Unknown, comparar evidências no wp-admin e guardar resposta com falha sem dados sensíveis. <a class="workflow-map-full" href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Entre e abra **Integrações → WordPress**. Copie o alerta exato. **Não foi possível carregar seus sites WordPress. Tente novamente.** indica falha na requisição da lista de sites.
2. Se a tabela carregar, mas uma linha mostrar **Desconhecido** ou detalhes armazenados vazios, anote o ID e a URL do site. Uma falha na requisição de backups desse site deixa a linha com estado desconhecido e mantém os outros sites visíveis.
3. Confirme a conexão do navegador e recarregue uma vez. Não desconecte um site só para atualizar o status. Desconectar revoga sua credencial, não recarrega o status.
4. Confira se a sessão da conta venceu. A rota de sites retorna **Sign in required** sem sessão autenticada, **Site not found** se faltar registro e **You can only view your own sites** para outro proprietário.
5. Compare o site no wp-admin. A aba **dosya** mostra se a chave local está conectada, ilegível ou revogada. A lista Backups continua como referência do arquivo compactado local.
6. Se só uma linha falhar, guarde o status e o corpo da resposta para suporte. Se todas falharem, guarde o alerta geral, a conta, o horário e o navegador antes de entrar de novo.

A página busca detalhes de backups só dos primeiros 20 sites exibidos. **Showing 20 of N sites** indica outros sites ativos, embora seus backups não tenham sido consultados nessa visualização.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referência de “Resolva problemas ao carregar status de backups WordPress”: visão geral da extensão WordPress do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Resolva problemas ao carregar status de backups WordPress”: visão geral da extensão WordPress do dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A página volta a preencher as linhas dos sites ativos da conta e os estados dos backups mais novos, ou as evidências identificam uma falha na requisição geral de sites ou na de backups de um site. Nenhuma conexão saudável é revogada para atualizar.

## Guias relacionados

- [Conecte o WordPress](/integrations/wordpress-connect)
- [Gerencie backups](/integrations/wordpress-backups)
