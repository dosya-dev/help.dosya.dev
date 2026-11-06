---
{
  "articleId": "hc-ai-app-permissions",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira as permissões de apps de IA",
  "summary": "Entenda os rótulos do consentimento de IA, limite a autorização a um espaço de trabalho com acesso de leitura, remova o acesso opcional à conta e recuse destinos de retorno suspeitos.",
  "category": "integrations",
  "articleSlug": "ai-app-permissions",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 com base em apps/web/src/pages/connect/ai.tsx, apps/web/src/lib/ai-brands.ts, apps/api/src/lib/oauth/consent.ts, apps/api/src/lib/oauth/consent.unit.test.ts, apps/api/src/lib/oauth/server.ts, apps/api/src/lib/oauth/server.unit.test.ts, apps/api/src/pages/api/oauth/consent.ts, apps/api/src/pages/api/oauth/consent.unit.test.ts, apps/api/src/mcp-principal.ts, apps/api/src/mcp-gateway.ts, apps/api/src/lib/plans.ts e apps/web/src/pages/profile/ai-apps.tsx. Conferidos código local e contratos de testes unitários. Nenhuma decisão OAuth foi enviada em produção.",
  "related": [
    "hc-ai-app-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "escopos de app de IA",
    "escopo de leitura de arquivos",
    "acesso à conta",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "1043645b4967ed0a1911980cb138a663ce06d188792e51aff74dc5821dbe17ef"
}
---
A tela de consentimento impõe o limite da conexão de IA. O dosya só reconhece `files.read` e `account.read`, vincula a autorização a um espaço de trabalho e descarta escopos desconhecidos pedidos pelo cliente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" alt="Fluxo de conferência: selo do retorno, seletor de espaço de trabalho, escopo obrigatório de leitura de arquivos e escopo opcional da conta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira primeiro o destino. Escolha o espaço de trabalho e mantenha só o acesso opcional necessário ao cliente. <a class="workflow-map-full" href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que cada controle significa

| Controle de consentimento | Acesso autorizado |
| --- | --- |
| **Espaço de trabalho para leitura** | Restringe a identidade do conector a esse único ID de espaço de trabalho. Outros espaços e o Vault ficam fora da autorização. |
| **Find and read files in _workspace_** | Escopo obrigatório `files.read`. Permite descoberta e leitura. O dosya não oferece conexão sem ele. |
| **Ver seu plano e armazenamento** | `account.read` opcional. Permite ler dados de plano e armazenamento. Desmarque se a tarefa só precisar de arquivos. |
| **Allow _name_** | Aprova o destino exibido e o conjunto de escopos escolhido. |
| **Negar** | Conclui o pedido como recusado, sem criar autorização utilizável. |

A página informa duas exclusões permanentes do conector: ele não pode alterar, compartilhar nem excluir conteúdo, nem abrir um espaço de trabalho não escolhido ou dados do Vault. Uma função pode já expor menos arquivos. A permissão OAuth nunca amplia esse acesso como membro.

## Etapas

1. Compare a identidade do app com a ação que acabou de iniciar. Um selo iniciado por **Verified:** depende do host exato do retorno, sem depender do nome declarado pelo app. O dosya reconhece `claude.ai`, `claude.com`, `chatgpt.com` e `chat.openai.com` para verificar marcas.
2. Trate **Not verified · sends to _host_** como aviso do destino. Aprove só se o host pertencer ao cliente que você configurou deliberadamente. Num retorno localhost, continue só enquanto o app local esperado aguardar acesso.
3. Confira **Espaço de trabalho para leitura**. O menu contém espaços de trabalho não E2EE dos quais você é membro elegível. Escolher um não torna você membro nem muda sua função.
4. Mantenha **Find and read files in _workspace_** selecionado. É obrigatório para o servidor de recursos e sempre incluído, mesmo se o cliente não o tiver pedido.
5. Decida se o cliente precisa de dados da conta. Se não precisar, desmarque **Ver seu plano e armazenamento**. O dosya só autoriza escopos opcionais se o cliente os pediu, a página os ofereceu e você os manteve selecionados.
6. Leia **Access goes to _host_** e o e-mail conectado no rodapé. Se algum for inesperado, escolha **Negar**, feche o pedido do cliente e investigue antes de repetir.
7. Após aprovar, abra **Perfil → Apps de IA conectados** e compare o espaço de trabalho e os selos da linha com sua decisão. Os selos usam **Ler arquivos** e **Plano e armazenamento**.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restrições de protocolo, espaço de trabalho e validade de chaves de API que não se aplicam à autorização OAuth de IA." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Estas restrições de chave de API são de credenciais reutilizáveis para desenvolvedores. Uma autorização de IA é só de leitura, limitada ao espaço de trabalho escolhido e gerenciada em Connected AI apps. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A conexão salva cita exatamente um espaço de trabalho e sempre mostra **Ler arquivos**. **Plano e armazenamento** só aparece se você autorizou `account.read`. Uma leitura no espaço escolhido funciona. Tentar gravar, compartilhar, excluir, conferir outro espaço de trabalho ou acessar Espaço E2EE fica fora das permissões do conector.

Você pode reverter a aprovação desconectando a autorização. Isso impede o uso posterior dos tokens, sem recuperar conteúdo de arquivos ou dados da conta já recebidos pelo cliente. Os limites Free são por autorização: **100 leituras de texto** e **25 conversões de imagem**, com reinício à meia-noite UTC. Nos planos pagos, os dois contadores são ilimitados por padrão atualmente.

## Recuse ou recupere com segurança

- Escolha **Negar** se o host do retorno, a identidade do cliente, o e-mail conectado ou o espaço de trabalho diferir do esperado.
- **Nenhum espaço de trabalho disponível para este app ler. Espaços criptografados de ponta a ponta não podem ser conectados.** indica que a conta não tem opção elegível. Tirar dados de um Espaço E2EE só para atender a um conector muda o limite de segurança deles.
- Se **Permitir** estiver indisponível, escolha um espaço de trabalho. O botão fica desativado enquanto o valor do espaço estiver vazio.
- Um pedido de consentimento expirado retorna `410`, e a tela manda começar de novo. O identificador de dez minutos não pode ser estendido nem reutilizado.
- Escopos desconhecidos não aparecem nem são autorizados. Se o cliente disser que recebeu permissão ausente na tela, desconecte a linha e trate como um problema do cliente externo.

## Guias relacionados

- [Conecte um app de IA](/integrations/ai-app-connect)
- [Escolha a permissão da chave de API](/developers/api-key-scopes)
