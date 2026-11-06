---
{
  "articleId": "hc-wordpress-site-limit",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver erro de limite de sites WordPress",
  "summary": "Resolva o erro de limite de sites WordPress conectados: conte os ativos, desconecte o site correto que não usa mais ou aumente a capacidade do plano da conta.",
  "category": "integrations",
  "articleSlug": "wordpress-site-limit",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/api/src/lib/plans.ts, apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/connect/authorize.ts, apps/web/src/pages/connect/wordpress.tsx, apps/web/src/pages/integrations/wordpress.tsx e apps/api/src/pages/api/wp/sites/[id]/disconnect.ts. O comportamento em produção de “Resolver erro de limite de sites WordPress” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "limite de sites WordPress",
    "solução de problemas de backup do WordPress",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "53f466dc6924e7c972772098c0598637c06de65da20d6c734e57f819f552721f"
}
---
Uma conexão WordPress ocupa uma vaga de site ativo. A página de autorização verifica o limite do plano numa transação, impedindo que autorizações simultâneas o excedam. Sites desconectados deixam de contar, mas seus backups salvos permanecem.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram como comparar a contagem de sites ativos com o limite do plano, identificar um site sem uso, desconectá-lo mantendo backups e confirmar uma nova conexão." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis mostram como comparar a contagem de sites ativos com o limite do plano, identificar um site sem uso, desconectá-lo mantendo backups e confirmar uma nova conexão. <a class="workflow-map-full" href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. No dosya, abra **Integrações → WordPress** e leia a linha do plano acima de **Seus sites WordPress**. Ela mostra a contagem de ativos e o limite finito. O plano Business não informa um máximo numérico.
2. Use os limites atuais para diagnóstico: Free 1, Starter 3, Plus 10, Pro 25 e Business com sites WordPress ativos ilimitados.
3. Identifique um site sem uso pela URL, pelo status e pelo último backup. A tabela web exibe até 20 linhas e diz **Exibindo 20 de N sites.** se houver mais. Não suponha que o conjunto visível é o total.
4. Se for remover um site, abra suas ações e escolha **Desconectar**. Confirme o site nomeado. Isso revoga a chave de API imediatamente, mas mantém os backups existentes e dados das pastas.
5. Caso contrário, mude o plano da conta antes de repetir a autorização. Na página de conexão, uma conta no limite informa **Seu plano atingiu o limite de sites conectados. Ver planos para conectar mais sites.**
6. Reinicie **Connect to dosya** na instalação WordPress pretendida e autorize uma vez. Confira se o novo site aparece e se a contagem do plano aumentou em um.

Só o navegador com sessão do titular da conta pode autorizar a conexão. Sessões em que outra pessoa assume a identidade do titular são recusadas. O endpoint de autorização também limita a 10 requisições por 15 minutos e informa quanto esperar para repetir ao atingir o limite.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referência de “Resolver erro de limite de sites WordPress”: visão geral da extensão dosya para WordPress." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Resolver erro de limite de sites WordPress”: visão geral da extensão dosya para WordPress. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

O site pretendido se conecta dentro da cota de sites ativos. Desconectar um site libera uma vaga sem apagar seus backups anteriores. Uma autorização recusada por exceder o limite não cria uma chave utilizável nem uma conexão parcial com o site.

## Guias relacionados

- [Conectar o WordPress](/integrations/wordpress-connect)
- [Gerenciar backups](/integrations/wordpress-backups)
