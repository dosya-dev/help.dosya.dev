---
{
  "articleId": "hc-cli-workspace",
  "locale": "pt-br",
  "revision": 1,
  "title": "Selecione e verifique um espaço de trabalho na CLI do dosya",
  "summary": "Liste IDs de espaços de trabalho, defina o padrão da CLI ou escolha outro, entenda a prioridade dos caminhos e verifique o destino antes de enviar, mover ou excluir.",
  "category": "developers",
  "articleSlug": "cli-workspace",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas em 2026-10-14. Comandos workspace list/use de espaços de trabalho, configuração salva, prioridade da resolução, sintaxe de caminhos, comportamento da listagem e erros exatos de contexto ausente verificados em apps/cli/src/commands/workspace.ts, apps/cli/src/commands/config-cmd.ts, apps/cli/src/commands/ls.ts, apps/cli/src/resolver.ts, apps/cli/src/config.ts, apps/cli/tests/integration/workspace.test.ts, apps/cli/tests/unit/resolver.test.ts e apps/cli/README.md. Só evidências locais do repositório. Nenhuma requisição em produção.",
  "related": [
    "hc-cli-auth",
    "hc-cli-review-config",
    "hc-switch-workspaces"
  ],
  "keywords": [
    "espaço de trabalho na CLI do dosya",
    "espaço de trabalho: dosya workspace use",
    "espaço de trabalho padrão default_workspace",
    "ID do espaço de trabalho na CLI",
    "prefixo de caminho do espaço de trabalho"
  ],
  "sourceRevision": 6,
  "sourceHash": "d1d9ad2bead972d9288e9eaa5436c36df992726feb96d6e914ebae239fe50b38"
}
---
A maioria dos caminhos da CLI é relativa a um espaço de trabalho. Defina um padrão para comandos de rotina, passe `--workspace` para escolher outro numa execução ou use o prefixo `ws_ID:` se a referência deve identificar seu próprio espaço. Confira o contexto resultante antes de enviar, mover, copiar ou excluir.

## Etapas

Autentique primeiro. Depois, liste os espaços de trabalho visíveis à credencial:

```bash
dosya workspace list
```

A tabela mostra **ID**, **NAME** e **STORAGE**. Use o valor que começa com `ws_`. Nomes de exibição não são aceitos como identificadores de espaço de trabalho. Para scripts, `dosya workspace list --json` retorna a resposta do servidor com um array `workspaces`.

Uma chave de API restrita a um espaço de trabalho só pode mostrar esse espaço. Uma chave de toda a conta ainda só vê espaços onde o proprietário é membro. Se faltar a linha esperada, confira **Alcance** da chave, participação atual e endpoint antes de definir o padrão.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" alt="Seleção de espaço de trabalho na CLI do dosya: liste IDs, use padrão ou contexto de um comando e verifique o destino sem alterações." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Copie um ID de espaço de trabalho retornado, escolha quão explícito será no comando e compare uma pasta conhecida antes de gravar dados. <a class="workflow-map-full" href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Defina e confira o padrão

Salve o ID escolhido:

```bash
dosya workspace use ws_REPLACE_ME
dosya config get default_workspace
dosya ls
```

`workspace use` grava `default_workspace` na configuração da CLI e mostra `Default workspace set to …`. Não consulta a API nem valida se o ID existe. O próximo `dosya ls` é a verificação decisiva. Compare uma pasta ou arquivo conhecido da raiz com o mesmo espaço de trabalho no app web.

Use `dosya config path` para localizar a configuração ativa. Normalmente é `~/.dosya/config.json` ou `$XDG_CONFIG_HOME/dosya/config.json`. Entrar de novo combina os valores de autenticação com esse arquivo e mantém o espaço de trabalho padrão.

## Escolha outro contexto de propósito

Em comandos que interpretam caminhos, a prioridade do espaço de trabalho é:

1. Prefixo `ws_ID:path/to/item` explícito na referência.
2. `--workspace ws_ID` ou `-w ws_ID` no comando.
3. `default_workspace` salvo.

Exemplos:

```bash
# Uses the saved default.
dosya info reports/q3.pdf

# Overrides the default for this command.
dosya info reports/q3.pdf --workspace ws_OTHER

# The prefix belongs to the reference and wins over --workspace.
dosya info ws_EXPLICIT:reports/q3.pdf --workspace ws_OTHER
```

IDs brutos de arquivo, como `file_…`, podem ser endereçados globalmente e não exigem espaço de trabalho para consulta. IDs brutos de pasta e nomes em comandos que precisam de um espaço ainda podem exigir contexto. Se um caminho não tiver contexto, o resolvedor informa `No workspace for "PATH". Use ws_id:path, --workspace <id>, or set a default workspace.`

`dosya ls` tem forma posicional própria. `dosya ls ws_ID` dá prioridade ao primeiro argumento sobre `--workspace` e o padrão salvo. Prefira um mecanismo de contexto por comando para evitar que quem revisa precise comparar valores concorrentes.

## Confira antes de gravar ou excluir

Faça uma leitura sem alterações com o mesmo contexto que pretende usar:

```bash
TARGET_WORKSPACE='ws_REPLACE_ME'
dosya ls --workspace "$TARGET_WORKSPACE" --json > workspace-check.json
```

Confira `workspace_id`, nomes de pastas conhecidas e IDs de arquivo retornados. Passe o mesmo valor `--workspace` para a gravação:

```bash
dosya upload ./sample.txt --workspace "$TARGET_WORKSPACE" --folder fld_REPLACE_ME
```

Na automação, usar `--workspace` explícito ou o prefixo `ws_ID:` é mais fácil de auditar que herdar um padrão mutável da máquina. Mudar o padrão afeta comandos futuros por caminho, sem mover arquivos existentes nem mudar o espaço de trabalho ativo do app web.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Lista de chaves de API do dosya para comparar o alcance da credencial com o espaço de trabalho selecionado na CLI." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>O espaço de trabalho da CLI não amplia o alcance salvo da chave de API. Confira ambos se um espaço esperado não aparecer ou for recusado. <a href="/screenshots/api-key-listed-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resolva contextos inesperados

**`Workspace ID required.`** Forneça `dosya ls ws_ID`, adicione `--workspace ws_ID` ou defina `default_workspace`.

**Um caminho aponta para o espaço de trabalho errado.** Confira primeiro o prefixo `ws_ID:`, depois as opções do comando e `dosya config get default_workspace`.

**O padrão foi aceito, mas a listagem falha.** `workspace use` salva texto localmente, sem validar. Copie o ID atual de `dosya workspace list` e defina-o de novo.

**O espaço de trabalho é listado, mas uma operação retorna 403.** A seleção funcionou. Compare permissão da chave, acesso ao protocolo, função no espaço, restrição a pasta, bloqueios e condições de origem para a operação tentada.

**Dois espaços têm o mesmo caminho de arquivo.** Use `ws_ID:path` ou um ID bruto de arquivo em scripts repetíveis. Nomes de pasta e arquivo não são identificadores de toda a conta.

## Resultado esperado

A listagem sem alterações e o app web identificam o mesmo espaço de trabalho e conteúdo conhecido. Comandos posteriores passam o espaço desejado explicitamente ou herdam um padrão verificado, sem consulta ambígua por nome de exibição.

## Guias relacionados

- [Autentique a CLI](/developers/cli-authenticate)
- [Revise endpoint e configuração da CLI](/developers/cli-review-config)
- [Troque de espaço de trabalho no app web](/account/switch-workspaces)
