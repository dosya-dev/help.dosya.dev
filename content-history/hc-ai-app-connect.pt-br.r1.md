---
{
  "articleId": "hc-ai-app-connect",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conecte um app de IA ao dosya",
  "summary": "Conecte um cliente de IA a um espaço de trabalho com leitura permitida, confira o destino verificado e os escopos e confirme a autorização salva antes de usar arquivos privados.",
  "category": "integrations",
  "articleSlug": "ai-app-connect",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 com base em apps/web/src/pages/connect/ai.tsx, apps/web/src/pages/profile/ai-apps.tsx, apps/api/src/pages/authorize.ts, apps/api/src/pages/api/oauth/consent.ts, apps/api/src/pages/api/oauth/consent.unit.test.ts, apps/api/src/lib/oauth/consent.ts, apps/api/src/lib/oauth/consent.unit.test.ts, apps/api/src/lib/oauth/server.ts, apps/api/src/mcp-principal.ts, apps/api/src/mcp-gateway.ts, apps/api/src/lib/plans.ts e apps/api/src/lib/oauth/connections.ts. Conferidos contratos de UI, OAuth e permissões no repositório, sem pedidos de autorização em produção nem credenciais reais.",
  "related": [
    "hc-ai-app-permissions",
    "hc-ai-app-disconnect",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "conectar app de IA",
    "conexão do ChatGPT",
    "conexão do Claude",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "f45368bcff031d6289b9945c053429d53317fd0e5b2d36c5ad8f38de0858e5e5"
}
---
Um cliente de IA se conecta ao dosya por OAuth em `https://mcp.dosya.dev/mcp`. A aprovação dá acesso de leitura a um espaço de trabalho. Não dá ao app sua senha nem chave de API.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" alt="Fluxo de conexão de app de IA: pedido do cliente, aprovação do espaço de trabalho e dos escopos e autorização salva no dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comece pelo cliente de IA, autorize um espaço de trabalho elegível no dosya e confira a linha resultante em Connected AI apps. <a class="workflow-map-full" href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de conectar

- Comece pelo cliente que deseja usar e insira nele a URL do servidor MCP do dosya. Só visitar a URL no navegador não é um pedido de conexão.
- Entre na conta do dosya que participa do espaço de trabalho de destino. A transação de consentimento dura **10 minutos**. Se expirar, reinicie o pedido pelo cliente de IA.
- Tokens de acesso emitidos duram **1 hora**. A renovação só mantém a conexão se ela for usada pelo menos uma vez a cada **30 dias**. Toda autorização exige reconexão após, no máximo, **180 dias**.
- Use um arquivo inofensivo na primeira leitura. Depois que um app externo lê conteúdo, desconectar não exclui cópias que ele já tem.
- Um espaço de trabalho comum pode aparecer se você for membro. Espaços criptografados de ponta a ponta ficam de fora porque o servidor não pode ler seus arquivos. A aprovação não exige plano pago nem contorna a participação no espaço de trabalho.
- O catálogo de origem dá a cada conexão Free **100 leituras de arquivos de texto** e **25 conversões de imagem** por dia UTC. Nos planos pagos, os padrões atuais são ilimitados nesses dois contadores. Mudanças de plano são verificadas na próxima chamada.

## Etapas

1. No Claude, ChatGPT ou outro cliente MCP, adicione `https://mcp.dosya.dev/mcp` como servidor e inicie o fluxo de conexão.
2. Conclua o login no dosya se solicitado. Se aparecer **Esse link não é válido**, volte ao cliente e comece de novo. Não reutilize nem edite a URL.
3. Leia o selo de identidade. Claude e ChatGPT só aparecem como verificados se o código de autorização voltar a um host reconhecido dessas marcas. Outro cliente remoto mostra **Not verified · sends to _host_**. Um retorno de loopback avisa **This sends access to an app on your computer**.
4. Em **Espaço de trabalho para leitura**, selecione o espaço de trabalho desejado. Se houver só um espaço de trabalho elegível, o dosya o seleciona automaticamente. Se houver vários, **Permitir** fica desativado até você escolher um. Se nenhum servir, aparece **Nenhum espaço de trabalho disponível para este app ler. Espaços criptografados de ponta a ponta não podem ser conectados.**
5. Confira os escopos. **Find and read files in _workspace_** é obrigatório e não pode ser desmarcado. Se o cliente pediu `account.read`, **Ver seu plano e armazenamento** aparece como permissão opcional marcada, que você pode desmarcar.
6. Confirme as exclusões da tela: a autorização não permite alterar, compartilhar nem excluir nada, nem abrir outros espaços de trabalho ou seu Vault.
7. Selecione **Allow _app name_**. Para abandonar o pedido sem criar autorização, selecione **Negar**. O dosya devolve o resultado da autorização ao host de retorno mostrado na tela.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Diálogo de restrições de chave de API do dosya, sistema de credenciais separado dos apps de IA conectados por OAuth." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>A aprovação de app de IA não usa este formulário de chave de API. Gerencie a autorização OAuth em Connected AI apps, sem criar nem expor segredo de API reutilizável. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cliente continua o processo após a autorização e só pode buscar e ler arquivos no espaço de trabalho escolhido. Abra o menu da conta, escolha **Perfil** e **Apps de IA conectados**. A linha mostra nome do cliente, espaço de trabalho, hora da conexão e selos de permissão, como **Ler arquivos** e, se autorizado, **Plano e armazenamento**.

Teste uma leitura de item sem dados confidenciais. Arquivos de outro espaço de trabalho, Espaço E2EE ou Vault devem continuar indisponíveis. O conector não tem permissão para gravar, compartilhar nem excluir.

## Se a conexão falhar

- **Esta solicitação expirou. Volte ao app de IA e faça a conexão novamente.** indica que o identificador de consentimento de dez minutos não pode mais ser usado.
- **Não foi possível conectar o app. Tente novamente.** cobre falha inesperada do cliente ou da rede. Reinicie pelo cliente se tentar de novo não retomar o mesmo pedido.
- **O servidor retornou um destino inesperado** indica que o host retornado difere do mostrado antes da aprovação. Pare e inicie uma nova conexão. Não siga um endereço substituto manualmente.
- Uma resposta `401` no fluxo leva ao login do dosya. A aprovação ainda precisa pertencer ao mesmo usuário conectado que abriu o pedido de consentimento.
- Se não puder conferir a linha, **Connected apps could not be loaded. Try again in a moment.** informa falha ao listar. Não comprova que nenhuma autorização existe.

## Guias relacionados

- [Confira permissões de apps de IA](/integrations/ai-app-permissions)
- [Desconecte um app de IA](/integrations/disconnect-ai-app)
- [Reaja a atividade suspeita](/account/suspicious-activity)
