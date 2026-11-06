---
{
  "articleId": "hc-cli-review-config",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revise a configuração da CLI do dosya",
  "summary": "Localize a configuração ativa, confira o endpoint de API e o espaço de trabalho sem expor a chave salva e identifique prioridades do ambiente ou das opções antes do comando.",
  "category": "developers",
  "articleSlug": "cli-review-config",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas em 2026-10-14. Chaves de configuração compatíveis, ocultação, local do arquivo, prioridade da base da API, prioridade do espaço de trabalho, ajustes de sincronização e avisos de permissão verificados em apps/cli/src/commands/config-cmd.ts, apps/cli/src/config.ts, apps/cli/src/resolver.ts, apps/cli/src/commands/auth.ts, apps/cli/tests/integration/config.test.ts, apps/cli/tests/unit/resolver.test.ts e apps/cli/README.md. Só evidências locais do repositório. Nenhuma requisição em produção.",
  "related": [
    "hc-cli-auth",
    "hc-cli-workspace",
    "hc-cli-transfer"
  ],
  "keywords": [
    "comando dosya config get",
    "caminho de configuração da CLI do dosya",
    "variável DOSYA_API_BASE",
    "espaço de trabalho padrão default_workspace",
    "configuração da CLI"
  ],
  "sourceRevision": 5,
  "sourceHash": "4cf3268caebe4ba8bd0b66d73055b3d5f6bb75f00ab0bd6d7a64523605b57fb3"
}
---
Revise a configuração da CLI antes de investigar conta, espaço de trabalho ou servidor inesperados. Os comandos seguros ocultam a chave de API salva e mostram a base da API, o espaço de trabalho padrão e as opções de sincronização que afetam operações futuras.

## Etapas

```bash
dosya config path
dosya config get
dosya config get --json
```

`config path` mostra `~/.dosya/config.json`, salvo se `XDG_CONFIG_HOME` redirecionar para `$XDG_CONFIG_HOME/dosya/config.json`. `config get` mostra estes valores compatíveis:

- `api_base`: servidor das requisições REST.
- `default_workspace`: espaço de trabalho herdado por comandos sem contexto explícito.
- `sync_delta`: `true` ativa envios de diferenças em blocos, por escolha, para alterações de sincronização elegíveis.
- `sync_parallel`: transferências simultâneas de sincronização, com padrão de 8 e máximo de 16.

As formas sem argumento e em JSON nunca mostram o token. Retornam `api_key: "<redacted>"` quando existe uma chave salva. Um nome desconhecido falha com `Unknown config key: NAME. Available keys: api_base, default_workspace, sync_delta, sync_parallel`.

<figure class="help-screenshot"><a href="/screenshots/cli-review-config-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-review-config-help-workflow-2026-10-14.webp" alt="Revisão da configuração da CLI do dosya com caminho, valores ocultos, opções do ambiente que têm prioridade e verificação de identidade sem alterações." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira valores compatíveis pelos comandos da CLI. Considere as opções do ambiente e da linha de comando que têm prioridade antes de testar o contexto em uso. <a href="/screenshots/cli-review-config-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Determine o endpoint e a credencial em uso

A base padrão da API é `https://api.dosya.dev`. A prioridade do endpoint em uso é:

1. `DOSYA_API_BASE` no ambiente do processo.
2. O valor `api_base` salvo.
3. O padrão de produção incorporado.

A prioridade das credenciais é diferente:

1. `--key` ou `-k` no comando.
2. `DOSYA_API_KEY` no ambiente.
3. `api_key` no arquivo de configuração.

Confira se as variáveis do shell têm prioridade sobre os valores salvos, sem mostrar o conteúdo:

```bash
if test -n "${DOSYA_API_KEY+x}"; then echo 'DOSYA_API_KEY is set'; else echo 'DOSYA_API_KEY is not set'; fi
if test -n "${DOSYA_API_BASE+x}"; then printf 'DOSYA_API_BASE=%s\n' "$DOSYA_API_BASE"; else echo 'DOSYA_API_BASE is not set'; fi
dosya whoami
```

`dosya whoami` testa a credencial em uso. Mostra a identidade da conta alcançada pela chave e pelo endpoint que prevalecem. Um login salvo bem-sucedido não prova que outro shell, sem o mesmo diretório pessoal ou `XDG_CONFIG_HOME`, lerá esse arquivo.

## Revise como o espaço de trabalho é escolhido

```bash
dosya config get default_workspace
dosya ls
```

Em referências normais de caminho, `ws_ID:path` tem prioridade sobre `--workspace`, que tem prioridade sobre `default_workspace`. O padrão afeta só comandos futuros da CLI, sem mudar o espaço de trabalho ativo no navegador. Se a lista for desconhecida, compare `workspace_id` em `dosya ls --json` com o ID retornado por `dosya workspace list`.

## Mude só valores compatíveis

```bash
dosya config set default_workspace ws_REPLACE_ME
dosya config set api_base https://api.dosya.dev
dosya config set sync_delta true
dosya config set sync_parallel 12
```

`config set` exige uma configuração existente. Caso contrário, retorna `Not authenticated. Run: dosya auth login`. Os valores são gravados como strings. Execute `config get KEY` e um comando que não altere dados após mudar o contexto. Use `--workspace` explícito em scripts de implantação se o destino deve ficar fixo mesmo com mudança do padrão da máquina.

Não edite `api_key` manualmente por `config set`. A chave está excluída das opções permitidas de propósito. Use `dosya auth login` para autenticação salva ou `DOSYA_API_KEY` para segredo injetado.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Página de visão geral da CLI do dosya para confirmar a instalação de produção e a documentação de comandos após revisar a configuração local." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Compare a CLI instalada com a visão geral atual da CLI se a configuração local parecer usar um endpoint ou comando obsoleto. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Proteja o arquivo de configuração

O arquivo contém a chave de API salva em texto em claro. Em sistemas Unix, o login o cria com modo `0600` num diretório `0700`. Se um backup, cópia ou arquivo compactado ampliar as permissões, a CLI avisa com o caminho e a correção `chmod 600` recomendada. O Windows não usa essa verificação de modo.

Não anexe o arquivo bruto a um chamado de suporte. Prefira `dosya config get --json`, `dosya whoami --json`, linha de comando sem a chave, código de saída e erro sem dados sensíveis. Registros de depuração nunca devem conter `DOSYA_API_KEY` nem o valor literal de `--key`.

## Resolva divergências

**`config get` informa que não há configuração.** Confira o diretório pessoal atual e `XDG_CONFIG_HOME`. Execute `dosya auth login` para esse ambiente.

**`api_base` mostra produção, mas as requisições chegam a outro servidor.** Confira `DOSYA_API_BASE`, que tem prioridade sobre o arquivo.

**`whoami` mostra outra conta.** Remova a chave passada na linha de comando ou confira qual `DOSYA_API_KEY` o processo herdou.

**A conta certa lista o espaço de trabalho errado.** Confira o prefixo de caminho `ws_ID:` e `--workspace` antes de mudar o padrão salvo.

**Mudar `api_base` impede autenticar.** Chaves de API pertencem ao serviço emissor. Restaure `https://api.dosya.dev`, salvo se um ambiente confiável do dosya forneceu explicitamente outro endpoint.

## Resultado esperado

O caminho da configuração é conhecido e a chave continua oculta. `dosya whoami` e uma listagem só de leitura confirmam endpoint, conta e espaço de trabalho em uso. As opções do ambiente e da linha de comando que prevalecem são deliberadas ou removidas antes dos comandos de produção.

## Guias relacionados

- [Autentique sem expor um token](/developers/cli-authenticate)
- [Escolha e verifique um espaço de trabalho](/developers/cli-workspace)
- [Envie e baixe com a CLI](/developers/cli-transfer)
