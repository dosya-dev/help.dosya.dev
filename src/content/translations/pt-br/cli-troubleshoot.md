---
{
  "articleId": "hc-cli-troubleshoot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas de autenticação e transferência na CLI do dosya",
  "summary": "Use códigos de saída e registros da CLI para identificar erros de instalação, base da API, credenciais, espaço de trabalho, permissão, tempo limite, cota e envio.",
  "category": "troubleshooting",
  "articleSlug": "cli",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14 com base em apps/cli/src/index.ts; apps/cli/src/config.ts; apps/cli/src/client.ts; apps/cli/src/errors.ts; apps/cli/src/output.ts; apps/cli/src/runtime.ts; apps/cli/src/commands/auth.ts; apps/cli/src/commands/whoami.ts; apps/cli/src/commands/workspace.ts; apps/cli/src/commands/ls.ts; apps/cli/src/commands/upload.ts; apps/cli/src/multipart.ts. Os comandos não foram executados com credenciais de produção.",
  "related": [
    "hc-cli-install",
    "hc-cli-auth",
    "hc-cli-workspace"
  ],
  "keywords": [
    "erro de autenticação na CLI do dosya",
    "códigos de saída da CLI do dosya",
    "erro de envio na CLI",
    "configuração de DOSYA_API_BASE"
  ],
  "sourceRevision": 6,
  "sourceHash": "591881bf56f447a83fdff901a5f5b8c671758b9dbdc4b25ba5b696fdb68bb8c2"
}
---
Execute um comando só de leitura antes de repetir uma transferência. A CLI do dosya distingue erros de uso, autenticação, rede, permissão e manutenção por códigos de saída. Guarde a mensagem e `$?`/`%ERRORLEVEL%`, em vez de criar uma chave a cada recusa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-workflow-map-2026-10-14.webp" alt="Diagnóstico da CLI: conferir executável e origem da API, executar whoami, listar espaços de trabalho, selecionar o espaço explicitamente e tentar uma transferência." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Um `whoami` bem-sucedido comprova a credencial e a origem da API. Listar os espaços de trabalho distingue o contexto de uma política específica da transferência. <a class="workflow-map-full" href="/screenshots/cli-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

Execute nesta ordem:

```sh
dosya --version
dosya --help
dosya whoami
dosya workspace list
dosya ls --workspace REPLACE_WITH_WORKSPACE_ID
```

Se `--version` falhar, o executável está ausente, bloqueado ou fora de `PATH`. Se `--help` funcionar, mas `whoami` falhar, o executável inicia e o problema é de configuração, rede ou autorização. `whoami` mostra nome, e-mail, ID da conta autenticada e número de espaços de trabalho. Confira a identidade antes de qualquer gravação.

Use `--debug` para mostrar método da requisição, URL, tentativa e status HTTP em stderr. A chave de API não é mostrada intencionalmente, mas revise a saída antes de compartilhar: comandos, caminhos e mensagens do servidor podem revelar nomes privados. `--json` mantém resultados legíveis por máquina em stdout e o diagnóstico em stderr.

## Corrija credenciais e origem da API

A precedência da credencial é `--key`, depois `DOSYA_API_KEY` e, por fim, a configuração salva. Uma variável de ambiente antiga pode substituir um login recém-salvo. Confira o ambiente e execute `dosya whoami` sem substituições indesejadas.

A base normal da API é `https://api.dosya.dev`. `DOSYA_API_BASE` prevalece sobre a configuração salva e o padrão. Se apontar para o site de divulgação ou outro endpoint HTML, a mensagem 4xx inclui **the API returned a non-JSON response - check DOSYA_API_BASE** e a origem configurada.

Use `dosya auth login` para informar a chave sem exibi-la no terminal ou passe-a por pipe com `dosya auth login --key -`. Informar a chave literal em `--key <key>` a expõe no histórico do shell e na lista de processos. As chaves devem começar com `dos_`. Crie-as em `https://app.dosya.dev/profile/api`.

| Mensagem / saída | Significado | Ação correta |
| --- | --- | --- |
| **Not authenticated. Run: dosya auth login** / saída 3 | Nenhuma chave disponível por opção, ambiente ou configuração salva | Autentique ou defina `DOSYA_API_KEY` para esse processo. |
| **Authentication failed. Run 'dosya auth login' to re-authenticate.** / saída 3 | O servidor retornou 401: chave inválida, vencida ou revogada | Substitua a credencial e teste `whoami`. |
| Mensagem de permissão do servidor / saída 5 | O servidor retornou 403: a credencial é válida, mas uma restrição de escopo, protocolo, IP/horário, participação ou função impediu a operação | Corrija a restrição indicada. Autenticar com a mesma autoridade repetirá o erro. |
| **Cannot reach … Check your internet connection.** / saída 4 | Erro de DNS, conectividade ou transporte | Confira a rede e a base da API. Repita uma requisição só de leitura. |
| **Request timed out after …s.** / saída 4 | A requisição excedeu o tempo limite | Confira serviço e rede. Aumente `--timeout <seconds>` só se a operação precisar de mais tempo. |
| **The dosya CLI is paused for maintenance.** / saída 75 | Um controle administrativo da plataforma desativou requisições da CLI | Nada foi enviado ou alterado. Acompanhe `https://status.dosya.dev` e tente depois. |

`dosya config path` mostra o caminho da configuração salva. No macOS/Linux, costuma ficar em `~/.dosya/config.json` ou `$XDG_CONFIG_HOME/dosya/config.json`, com modo 0600. Se a CLI avisar que outros usuários podem ler o arquivo, aplique o comando `chmod 600` mostrado e substitua uma chave que possa ter sido exposta.

## Corrija o contexto do espaço de trabalho

Execute `dosya workspace list` e copie o ID do espaço de trabalho desejado. `dosya workspace use <id>` salva um padrão sem consultar o servidor para validar o ID. Confirme com:

```sh
dosya ls --workspace ws_example
```

No diagnóstico, prefira `--workspace` explícito a um padrão antigo. **Workspace ID required** encerra com código 2 sem fazer requisição. Um 403 após selecionar um espaço de trabalho real indica um problema de participação/função ou de alcance da chave. Um 404 pode indicar que recurso/caminho não existe mais ou não está visível.

## Identifique erros de envio

Antes de repetir, compare nome/tamanho do arquivo local e destino com regras de envio do espaço de trabalho e armazenamento disponível. Quando o endpoint está disponível, a CLI confere extensões permitidas/bloqueadas, tamanho máximo e espaço restante. A decisão do servidor prevalece.

`dosya upload` usa três arquivos simultâneos por padrão, aceita `--parallel` até 16 e respeita o limite ativo de envios simultâneos do espaço de trabalho. Sem vaga, aguarda 0,5, 1,5, 3, 5 e 8 segundos antes de retornar a recusa do servidor. Outros dispositivos e sessões pendentes dividem essa capacidade.

Em envios pequenos por fluxo, erros de transporte/5xx levam a três novas tentativas, após 1, 3 e 8 segundos, com o fluxo recriado a cada vez. Acima do limiar de envio em várias partes, um arquivo auxiliar `.dosya-upload` permite retomar partes enviadas ao repetir a mesma origem. Mantenha-o ao lado do arquivo inalterado até concluir. Mudar o tamanho da origem ou a origem da API invalida a sessão salva.

Requisições de metadados têm tempo limite padrão de 30 segundos. Envios/downloads usam padrões maiores conforme a operação, como 10 minutos para enviar um arquivo inteiro, salvo substituição global explícita por `--timeout`. Um 4xx é recusa por política/entrada. Repetir os mesmos bytes não a corrige.

O cliente HTTP repete GET, HEAD e PUT após erros elegíveis de transporte/5xx, com esperas de 1, 3 e 8 segundos. Não repete POST indiscriminadamente, pois pode criar duplicatas, nem DELETE, pois repetir a exclusão pode torná-la permanente. Após erro de gravação com resultado incerto, confira o dosya antes de repetir o comando.

## Resultado esperado

1. Confirme que `dosya whoami` informa a conta desejada.
2. Liste o destino com o ID explícito do espaço de trabalho.
3. Tente enviar um arquivo inofensivo com nome único e o menor número viável de envios simultâneos.
4. Abra **Arquivos** no dosya e confira o nome, o tamanho e a pasta. Baixe e compare a amostra quando a integridade for importante.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Lista de chaves de API do dosya para identificar pelo nome a credencial dedicada à CLI antes de revisar, substituir ou revogar." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Nomeie chaves da CLI por máquina ou automação para substituir uma credencial com problema sem revogar clientes não relacionados. <a href="/screenshots/api-key-listed-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Se o mesmo comando mínimo falhar, envie ao suporte privado: versão da CLI, sistema operacional, comando exato sem segredos, código de saída, horário aproximado/fuso, ID do espaço de trabalho, tamanho do arquivo e saída de diagnóstico/erro sem dados sensíveis. Nunca inclua chave completa, cópia do ambiente, arquivo de configuração ou bytes confidenciais.

## Guias relacionados

- [Instale a CLI](/developers/cli-install)
- [Autentique a CLI](/developers/cli-authenticate)
- [Selecione um espaço de trabalho](/developers/cli-workspace)
