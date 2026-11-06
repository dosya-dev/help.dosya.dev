---
{
  "articleId": "hc-mcp-connect",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conecte um cliente MCP ao dosya",
  "summary": "Conecte um cliente MCP com OAuth ao dosya, autorize um espaço de trabalho e verifique ferramentas só de leitura. Veja escopos, limites, prazos de tokens e desconexão.",
  "category": "developers",
  "articleSlug": "mcp-connect",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado em 2026-10-14. Não se acessou conta em produção nem se instalou cliente nativo. Afirmações do produto conferidas com src/pages/integration/mcp.astro, apps/mcp/src/index.ts, apps/mcp/src/server.ts, apps/mcp/src/tools/index.ts, apps/mcp/src/tools/simple-tools.ts, apps/mcp/src/tools/list-folder.ts, apps/mcp/src/tools/paging.ts, apps/mcp/src/tools/listing-tools.unit.test.ts, apps/mcp/src/tools/read-file.ts, apps/mcp/src/tools/result.ts, apps/mcp/src/cache.ts, apps/api/src/mcp-gateway.ts, apps/api/src/mcp-principal.ts, apps/api/src/lib/oauth/server.ts, apps/api/src/lib/oauth/consent.ts, apps/api/src/lib/oauth/token-cache.ts, apps/api/src/lib/oauth/connections.ts, apps/api/src/lib/plans.ts, apps/web/src/pages/connect/ai.tsx, apps/web/src/pages/profile/ai-apps.tsx, apps/mcp/src/tools/research.ts, apps/mcp/src/tools/index.unit.test.ts, apps/mcp/src/cache.unit.test.ts, apps/api/src/mcp-principal.unit.test.ts, apps/api/src/mcp-gateway.meter.unit.test.ts, apps/api/src/lib/oauth/token-cache.unit.test.ts, apps/api/src/lib/download-ttl.ts. Procedimento externo conferido com https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization e https://modelcontextprotocol.io/specification/2025-06-18/basic/transports. Diagramas claros e escuros mostram controles e resultados documentados, sem capturas da interface.",
  "related": [
    "hc-ai-app-permissions",
    "hc-mcp-test-read-only-operation"
  ],
  "keywords": [
    "conectar cliente MCP ao armazenamento na nuvem",
    "transporte Streamable HTTP",
    "OAuth do MCP do dosya",
    "ferramenta list_workspaces",
    "apps de IA conectados",
    "ferramentas MCP só de leitura"
  ],
  "sourceRevision": 6,
  "sourceHash": "f4edf31f543bc93888f9799022b7c12a67f58ba7963b3075f2d8729561433ae4"
}
---
Conecte o cliente remoto **Model Context Protocol (MCP)** do seu app de IA a **https://mcp.dosya.dev/mcp**. O dosya usa **Streamable HTTP com autorização OAuth**, sem chave de API. O conector atual é só de leitura: pode buscar e ler arquivos permitidos e fornecer links de download, mas não pode enviar, alterar, compartilhar nem excluir arquivos.

## Confira a compatibilidade do cliente e acesso

O cliente precisa de HTTPS remoto com Streamable HTTP, descoberta OAuth, código de autorização com PKCE e registro dinâmico de cliente. Um cliente que só aceite servidores locais de comando/stdio ou cabeçalhos estáticos de chave de API não conclui a conexão. Planos e administradores do cliente podem controlar a disponibilidade de conectores remotos. Confira as instruções oficiais atuais do app. A tela de consentimento do dosya reconhece domínios de retorno do Claude e ChatGPT, mas isso não certifica toda versão de cliente nem torna confiável um cliente pelo nome que ele próprio informa.

Use uma conta do dosya que seja membro do espaço de trabalho que deseja expor. **Espaços** criptografados de ponta a ponta e **Vault** não são conectados. A autorização fica vinculada a um único espaço escolhido. Em cada chamada de ferramenta, o acesso ainda depende da participação, da pasta de acesso restrito, do conteúdo oculto ou bloqueado e da função. Uma conexão de IA não revela um arquivo que sua conta não pode ler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-connect-process-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-connect-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-connect-process-2026-10-14.webp" alt="OAuth do MCP do dosya: adicionar servidor HTTPS remoto, conferir retorno, autorizar um espaço de trabalho e testar list_workspaces sem ler arquivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O OAuth fixa o espaço de trabalho na aprovação. list_workspaces verifica essa autorização sem fornecer chave de API nem alterar arquivos. <a class="workflow-map-full" href="/screenshots/mcp-connect-process-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-process-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas: autorize o servidor remoto

1. Na configuração de servidor remoto ou conector do cliente, dê um nome reconhecível à conexão e insira a URL completa `https://mcp.dosya.dev/mcp`. Se houver escolha de transporte, selecione HTTP/Streamable HTTP. Não configure comando de shell nem troque `/mcp` por `/sse`.
2. No cliente, inicie a conexão ou autorização. Ele descobre o recurso protegido no host MCP e o servidor de autorização em `https://api.dosya.dev`. O cliente cuida do registro dinâmico, da troca de tokens e da renovação. Não cole chaves de API `dos_…`, tokens de celular nem a senha da conta num campo de cabeçalho Bearer.
3. Na tela de consentimento do dosya no navegador, confira a conta e o destino do retorno. Um cliente hospedado reconhecido mostra **Verified: …**. Um retorno local ou desconhecido mostra **Not verified · sends to …**. Clientes locais em loopback não são verificados por padrão. Aprove só se acabou de iniciar esse app. O nome registrado é uma declaração do próprio cliente.
4. Em **Espaço de trabalho para leitura**, escolha o espaço de trabalho desejado. **Ler arquivos e pastas** (`files.read`) é obrigatório. **Ver seu plano e armazenamento** (`account.read`) é opcional quando solicitado. Deixe essa opção desmarcada, salvo se o cliente precisar do uso da conta. O consentimento também lista ações excluídas: alterar, compartilhar, excluir e abrir seus outros espaços de trabalho ou o Vault.
5. Escolha **Permitir** (ou **Allow Claude/ChatGPT** para clientes reconhecidos), volte ao cliente em que iniciou o processo e aguarde a conclusão. **Negar** abandona a autorização. Transações de consentimento expiram após **10 minutos**. Reinicie uma autorização expirada pelo cliente.

Estes são os valores de conexão. Não há um esquema JSON universal para todos os clientes:

```text
Server URL: https://mcp.dosya.dev/mcp
Transport: Streamable HTTP
Authorization: OAuth through the browser
Required scope: files.read
Optional scope: account.read
Workspace: selected on the Dosya consent page
```

## Verifique com uma chamada só de leitura

Peça ao cliente para executar **list_workspaces** com o objeto de argumentos vazio `{}` e mostrar ID e nome do espaço de trabalho retornado. O campo `structuredContent.workspaces` deve identificar só o espaço autorizado. Isso verifica a conexão sem ler conteúdo de arquivo. Se mostrar o espaço errado, desconecte essa autorização e autorize de novo. Adicionar outro ID de espaço de trabalho aos argumentos não amplia o acesso.

Depois, se quiser, execute **list_folder** com `{"page":1,"per_page":5}`. Omitir a pasta usa a raiz acessível. Um membro com acesso restrito tem como raiz sua pasta permitida. Compare os nomes retornados com Arquivos do dosya. As listagens usam **25 entradas** por página por padrão e aceitam **1–100**. Não peça conteúdo confidencial ao modelo só para comprovar o login.

## O que o cliente pode receber

| Ferramenta | Resultado ou capacidade |
| --- | --- |
| `list_workspaces` | IDs e nomes do espaço de trabalho autorizado. |
| `list_folder`, `search_files` | Pastas e arquivos permitidos, com paginação. A busca usa nome ou consulta, sem permitir uma varredura irrestrita de todas as contas. |
| `get_file_info` | Nome, tamanho em bytes, tipo, versão atual, pasta, espaço de trabalho e URL web, sem ler conteúdo. |
| `read_file` | Texto extraído ou descrição de imagem, metadados de origem e versão e cursor de continuação se houver corte. |
| `get_download_link` | URL válida por **300 segundos** e `expires_in_seconds` para baixar o original. Quem a tiver pode usá-la até expirar. |
| `get_account_info` | Plano e uso de armazenamento da conta, com escopo opcional account.read. |
| `search`, `fetch` | Busca por nome e leitura de texto de documentos, compatíveis com clientes de pesquisa e com links para os arquivos de origem. |

Há **9 ferramentas**, sem ferramentas para gravar, enviar nem excluir. A emissão de links de download e a conversão de texto ainda geram atividades de acesso e uso, embora não alterem arquivos armazenados. O cliente recebe conteúdo legível que você escolhe expor. Esse conteúdo pode entrar na conversa ou no histórico do app de IA, conforme as configurações dele. Desconectar depois não recupera bytes nem transcrições já recebidos. Mantenha URLs de download assinadas fora de conversas e registros públicos.

## Limites, prazos e nova autorização

O Free permite **100 leituras de arquivo** e **25 conversões de imagem por conexão por dia UTC**. Planos pagos não têm limite diário de contagem de leituras ou imagens MCP. Continuam valendo os limites de requisições, de saída de dados de download e os outros limites da API do plano. Listagens e metadados não leem o texto. Cada janela de texto pedida pode contar como leitura, inclusive com extração em cache. A contagem diária zera às **00:00 UTC**. Aguarde o horário de reinício informado ao atingir o limite, sem repetir a tentativa em ciclo.

A janela padrão é de **100.000 caracteres**. A conversão normalmente aceita originais de até **26.214.400 bytes (25 MiB)**, com prazo de **45 segundos**. A configuração da implantação pode mudar esses limites. Tipos incompatíveis ou arquivos grandes demais ainda podem usar get_download_link se permitido. `read_file` retorna `truncated`, `cursor`, `offset`, `total_chars`, `file_version` e dados do arquivo de origem. Continue com o cursor recebido. Se a versão do arquivo mudar, reinicie sem ele. Misturar janelas de versões diferentes é recusado.

Tokens de acesso OAuth duram **1 hora**. O cliente os renova. A conexão expira após **30 dias sem uso** e, no máximo, **180 dias** no total antes de exigir nova autorização. Não há sessão MCP persistente para gerenciar no lugar da autorização OAuth. Banimento, exclusão e mudanças de plano da conta são conferidos nas chamadas. Perder a participação no espaço de trabalho bloqueia os próximos acessos.

## Resolva falhas de autorização e ferramentas

| Resposta ou estado | Próxima ação correta |
| --- | --- |
| Consentimento não abre no navegador | Confira o suporte a HTTP remoto/OAuth/DCR e acesso de rede aos hosts MCP e API. Chave de API não é alternativa. |
| **Nenhum espaço de trabalho disponível para este app ler. Espaços criptografados de ponta a ponta não podem ser conectados.** | Use um espaço de trabalho comum no qual sua participação permita o acesso, sem ser um Espaço criptografado. |
| **This connection is not authenticated. Sign in to dosya again to reconnect.** | Reinicie a autorização do cliente após conferir validade ou revogação. |
| **dosya could not be reached just now. This is temporary: try again in a moment. Do not reconnect.** | Aguarde e tente de novo. Indisponibilidade de infraestrutura difere de autorização revogada. |
| Falta permissão account.read | Permita o escopo opcional numa nova autorização pelo cliente se quiser get_account_info. As outras ferramentas de arquivo usam files.read. |
| **Not visible to this connection.** | Confira espaço de trabalho, pasta de acesso restrito, função e estado do arquivo no dosya. Não tente um ID de outra conta. |
| **dosya is rate limiting this connection right now. Wait a minute, then try again.** | Reduza chamadas paralelas e aguarde ao menos o minuto indicado. |
| Conversão, tipo ou tamanho recusado | Use o link do original se precisar ou forneça um documento menor compatível. |
| Cursor de continuação inválido ou antigo | Reinicie read_file sem o cursor antigo, usando a versão atual do arquivo. |

## Desconecte e troque de espaço de trabalho

Abra **Configurações → Apps de IA conectados** no dosya, identifique a linha exata do cliente e do espaço de trabalho e clique em **Desconectar**. Remova também o conector do cliente de IA se não quiser mais vê-lo. A revogação impede novas validações, mas um token já validado pode funcionar por até **60 segundos**, pois validações bem-sucedidas ficam em cache. Desconectar não apaga bytes já baixados, texto exposto nem URLs de download já emitidas.

Para mudar o espaço de trabalho escolhido, revogue a autorização antiga e conecte de novo com a nova seleção. Autorizar, negar ou desconectar o app de IA não muda o armazenamento dos arquivos.

## Resultado esperado

O cliente descobre as ferramentas só de leitura do dosya, list_workspaces identifica a autorização desejada e uma listagem permitida corresponde ao app web. Você pode conferir e revogar essa conexão em Apps de IA conectados sem gerenciar uma chave de API.

## Guias relacionados

- [Confira as permissões de apps de IA](/integrations/ai-app-permissions)
- [Teste uma operação MCP só de leitura](/developers/mcp-test-read-only-operation)
