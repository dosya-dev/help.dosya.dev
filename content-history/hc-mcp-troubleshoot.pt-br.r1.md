---
{
  "articleId": "hc-mcp-troubleshoot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas de conexão do MCP do dosya",
  "summary": "Diferencie erros de transporte MCP, OAuth, escopo, visibilidade do espaço de trabalho, limite de requisições e conversão de arquivos. Confira com uma ferramenta só de leitura.",
  "category": "troubleshooting",
  "articleSlug": "mcp",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14 com base em apps/mcp/src/index.ts; apps/mcp/src/server.ts; apps/mcp/src/tools/result.ts; apps/mcp/src/tools/read-file.ts; apps/mcp/src/tools/list-folder.ts; apps/api/src/mcp-gateway.ts; apps/api/src/mcp-principal.ts; apps/api/src/lib/oauth/consent.ts; apps/api/src/lib/oauth/token-cache.ts; apps/api/src/lib/oauth/connections.ts; apps/web/src/pages/connect/ai.tsx; apps/web/src/pages/profile/ai-apps.tsx. Nenhum cliente MCP externo foi conectado. Só evidências do repositório local, sem requisição em produção.",
  "related": [
    "hc-mcp-connect",
    "hc-ai-app-disconnect",
    "hc-contact-support"
  ],
  "keywords": [
    "erro do MCP do dosya",
    "MCP OAuth não autorizado",
    "ferramentas MCP ausentes",
    "arquivo não visível no MCP"
  ],
  "sourceRevision": 6,
  "sourceHash": "2f97b34c68469e20eb4172c5b31f7cbe2725319af10c5776a542566d17749fba"
}
---
Comece pela mensagem exata e pela primeira etapa que falha. Se o cliente não descobre o servidor, há um problema de transporte. Se lista ferramentas, mas não as executa, confira autorização, escopo, espaço de trabalho, visibilidade, uso ou conversão. Reconectar a cada erro pode descartar estado útil e não corrige uma indisponibilidade temporária do serviço.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mcp-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-workflow-map-2026-10-14.webp" alt="Diagnóstico do MCP: descoberta do servidor remoto, OAuth, lista de ferramentas, visibilidade do espaço de trabalho e uma chamada list_workspaces para conferir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use uma chamada inofensiva a list_workspaces para distinguir uma concessão de acesso válida de uma recusa específica de arquivo antes de pedir leitura de conteúdo ao cliente. <a class="workflow-map-full" href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mcp-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

O servidor usa a URL `https://mcp.dosya.dev/mcp`, HTTPS remoto com **Streamable HTTP** e OAuth no navegador. Não configure `/sse`, comando stdio local, chave de API `dos_…`, token do celular ou sua senha do dosya.

O cliente precisa ter suporte a descoberta OAuth, código de autorização com PKCE, registro dinâmico de cliente e transporte remoto. Se só aceitar comando local ou cabeçalho Bearer estático, esse modo não conclui a autorização do dosya. Confira se o plano do cliente ou administrador da organização permite conectores remotos.

Ao abrir o consentimento, confira a conta, o destino do retorno de autenticação e **Espaço de trabalho para leitura**. **Ler arquivos e pastas** (`files.read`) é obrigatório. **Ver seu plano e armazenamento** (`account.read`) é opcional e só necessário para `get_account_info`. A transação de consentimento vence em 10 minutos. Reinicie pelo cliente se a página do navegador ficar aberta por mais tempo.

## Escolha a correção pela mensagem recebida

| Mensagem ou sintoma | Significado e próximo passo |
| --- | --- |
| A página de consentimento nunca abre no navegador | Confira URL exata do servidor, suporte a HTTP/OAuth remoto e acesso de rede a `mcp.dosya.dev` e `api.dosya.dev`. Chave de API não é transporte alternativo. |
| **Nenhum espaço de trabalho disponível para este app ler. Espaços criptografados de ponta a ponta não podem ser conectados.** | Entre em um espaço de trabalho comum que permita leitura ou selecione um. Vault e Spaces criptografados ficam fora deste conector por definição. |
| **This connection is not authenticated. Sign in to dosya again to reconnect.** | O token de acesso ou a concessão de acesso é inválido, venceu ou foi revogado. Inicie uma nova autorização no cliente. |
| **dosya could not be reached just now. This is temporary: try again in a moment. Do not reconnect.** | Mantenha a concessão de acesso e tente após o serviço se recuperar. Autorizar de novo não corrige a falha da dependência. |
| O cliente lista ferramentas, mas `get_account_info` é recusado | Renove a autorização com `account.read` só se precisar de dados de plano/armazenamento. Ferramentas de arquivo continuam usando `files.read`. |
| **Not visible to this connection.** | Confira espaço de trabalho selecionado, participação atual, restrição de pasta, função, estado oculto/bloqueado e ID atual do arquivo no dosya. Outro ID de espaço de trabalho no argumento não amplia a concessão de acesso. |
| **dosya is rate limiting this connection right now. Wait a minute, then try again.** | Pare chamadas paralelas e aguarde ao menos o minuto indicado. Reconectar não aumenta a cota. |
| A cota de leitura/imagem do dia acabou | Conexões gratuitas permitem 100 leituras de arquivo e 25 conversões de imagem por dia UTC. Aguarde 00:00 UTC ou use um plano pago aplicável. Chamadas de metadados/listagem são separadas. |
| Cursor de continuação inválido ou antigo | Reinicie `read_file` sem cursor e use a versão atual do arquivo. Não combine trechos de versões diferentes. |

## Resultado esperado

Peça ao cliente para executar `list_workspaces` com `{}`. A resposta correta identifica exatamente o espaço de trabalho fixado no consentimento. Se for o espaço errado, abra **Configurações → Apps de IA conectados** no dosya, desconecte a linha exata de cliente/espaço de trabalho e autorize de novo com a seleção desejada.

Depois, execute `list_folder` com `{"page":1,"per_page":5}`, sem ID de pasta. O tamanho padrão de página é 25, com intervalo permitido de 1–100. Um membro com acesso restrito começa na pasta permitida. Compare os nomes retornados com a visualização de arquivos do dosya na mesma conta, em vez de pedir ao modelo que leia um arquivo confidencial.

O dosya oferece nove ferramentas só de leitura. Não há ferramenta MCP de envio, edição, compartilhamento ou exclusão. Se nenhuma aparecer após concluir a autorização OAuth, remova e adicione a definição do conector ou atualize a descoberta de ferramentas. Ampliar permissões de arquivo não cria ferramentas de gravação inexistentes.

## Identifique erros de leitura de arquivo e link de download

`read_file` pode retornar trechos de texto de até 100.000 caracteres por padrão. A conversão normalmente aceita arquivos de origem compatíveis de até 26.214.400 bytes (25 MiB), com prazo de 45 segundos. As configurações de implantação podem reduzir esses valores. Para tipos incompatíveis ou grandes demais, use metadados ou `get_download_link` se o acesso for permitido.

A URL gerada para o arquivo original vale por 300 segundos. Quem a tiver pode baixar durante a validade. Não a cole em registros públicos ou mensagens de suporte. Emitir um link ou converter conteúdo pode registrar atividade de acesso/uso, embora o conector não altere arquivos armazenados.

Tokens de acesso OAuth duram uma hora e devem ser renovados pelo cliente. Autorize a conexão de novo após 30 dias sem uso ou 180 dias no total. Perda de participação, estado da conta e mudanças de plano são conferidos nas chamadas. A desconexão pode levar até 60 segundos para afetar um token já aceito pelo cache de validação. A desconexão não remove conteúdo, transcrições ou URLs de download já recebidos pelo app externo.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restrições de chave de API do dosya, mostradas só para diferenciar credenciais de API da concessão de acesso OAuth exigida pelo MCP." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>O MCP não usa o formulário de chave de API mostrado aqui. Remova do cliente qualquer chave de API colada e reinicie a conexão OAuth. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Peça ajuda com evidências seguras

Se `list_workspaces` continuar falhando, registre nome/versão do cliente, URL do servidor, horário aproximado e fuso, etapa alcançada, mensagem exata sem segredos e se o consentimento aparece em **Apps de IA conectados**. Não inclua tokens Bearer, códigos de autorização, URLs assinadas de download ou conteúdo de arquivos no chamado.

## Guias relacionados

- [Conecte o MCP](/developers/mcp-connect)
- [Desconecte um app de IA](/integrations/disconnect-ai-app)
- [Fale com o suporte](/troubleshooting/contact-support)
