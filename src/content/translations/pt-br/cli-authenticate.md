---
{
  "articleId": "hc-cli-auth",
  "locale": "pt-br",
  "revision": 1,
  "title": "Autentique a CLI do dosya com segurança",
  "summary": "Entre de forma interativa, pela entrada padrão ou com DOSYA_API_KEY. Confira a conta, entenda a prioridade das credenciais e revogue o acesso salvo com segurança.",
  "category": "developers",
  "articleSlug": "cli-authenticate",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas em 2026-10-14. Formas de login, validação de chave, prioridade das credenciais, armazenamento de configuração, permissões de arquivo, saída de conta, logout e revogação no servidor verificados em apps/cli/src/commands/auth.ts, apps/cli/src/commands/whoami.ts, apps/cli/src/config.ts, apps/cli/src/output.ts, apps/cli/tests/integration/auth.test.ts, apps/cli/tests/integration/whoami.test.ts e apps/cli/README.md. Só evidências locais do repositório. Nenhuma requisição em produção. Correção revisada localmente em 2026-10-22 com base em apps/cli/src/commands/auth.ts, apps/api/src/pages/api/me/api-keys/current.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts e apps/api/src/lib/kv-defer.ts. Confirmado: a autorrevogação exclui a chave e pede invalidação adiada do cache. A autenticação em cache ativo não é interrompida globalmente de imediato. Nenhuma requisição em produção.",
  "related": [
    "hc-cli-install",
    "hc-cli-workspace",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "login da CLI do dosya",
    "variável DOSYA_API_KEY",
    "autenticação da CLI",
    "comando dosya auth login",
    "revogar chave de API da CLI"
  ],
  "sourceRevision": 7,
  "sourceHash": "c38c6f8211f6421631148a1998b7fe5180342e02e51a0a848042c8857c6d5b53"
}
---
A CLI do dosya autentica com chave de API `dos_`. Use o campo interativo oculto no terminal pessoal, passe a chave pela entrada padrão num script de configuração ou forneça `DOSYA_API_KEY` no ambiente de automação. Evite pôr um segredo reutilizável logo após `--key`. O histórico do shell e a lista de processos podem expor a chave.

## Crie uma chave para esta instalação da CLI

Abra [Perfil → Chaves de API](https://app.dosya.dev/profile/api), selecione **Criar chave de API** e dê um nome para esta máquina ou tarefa de automação. Escolha a menor permissão que permita os comandos desejados:

- **Read only** permite listar e baixar, sem enviar, mover ou excluir.
- **Somente envio** permite adicionar arquivos, sem listar nem baixar arquivos salvos.
- **Acesso total** permite comandos que leem e alteram conteúdo, sujeitos às permissões da função no espaço de trabalho.

Em **Protocolos**, inclua **API REST**. A CLI chama endpoints REST. Restrinja a um espaço de trabalho, faixas de IP, horários, limites de uso ou validade conforme a tarefa. Guarde o token completo exibido uma vez. Depois, a tabela mostra só o prefixo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" alt="Opções de autenticação da CLI do dosya por campo oculto, entrada padrão ou segredo de ambiente, seguidas de verificação de identidade." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha a origem da credencial para o ambiente, verifique com `dosya whoami` e mantenha a revogação disponível pelo registro nomeado da chave de API. <a class="workflow-map-full" href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

Execute o comando interativo e cole a chave quando aparecer o campo oculto:

```bash
dosya auth login
dosya whoami
```

O login bem-sucedido mostra `Authenticated as NAME (EMAIL)`. Depois, `dosya whoami` mostra nome da conta, e-mail, ID do usuário e contagem de espaços de trabalho. `dosya whoami --json` emite o objeto da conta para um script.

A CLI guarda o token e a base da API em `~/.dosya/config.json` ou em `$XDG_CONFIG_HOME/dosya/config.json` se `XDG_CONFIG_HOME` estiver definida. Em sistemas Unix, o diretório é criado com modo `0700` e o arquivo com `0600`. A chave fica em texto em claro nesse arquivo protegido. Se as permissões restauradas permitirem leitura por grupo ou outros usuários, a CLI avisa com um comando `chmod 600` para corrigir.

## Autentique um script sem expor a chave nos argumentos

Passe a chave pela entrada padrão:

```bash
printf '%s\n' "$MY_KEY" | dosya auth login --key -
dosya whoami --json
```

Um pipe vazio falha com `No API key on stdin.` Uma execução não interativa sem `--key -` nem `DOSYA_API_KEY` falha com `Cannot prompt for API key in non-interactive mode.` Valores que não começam com `dos_` são recusados antes da requisição de rede.

Para CI ou contêiner temporário, injete a chave como segredo de ambiente e não a grave no disco:

```bash
export DOSYA_API_KEY="$MY_KEY"
dosya whoami --json
```

A prioridade das credenciais é `--key`, depois `DOSYA_API_KEY` e a configuração salva. A do endpoint de API é `DOSYA_API_BASE`, arquivo de configuração e `https://api.dosya.dev`. Saiba qual origem prevalece antes de investigar uma conta ou um ambiente inesperado.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Lista de chaves de API no Perfil do dosya com credenciais nomeadas separadas, reconhecíveis e revogáveis por instalação da CLI." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Dê a cada credencial da CLI um nome da máquina ou tarefa. Assim, a chave certa pode ser revogada sem mudar outras integrações. <a href="/screenshots/api-key-listed-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Corrija falhas comuns de autenticação

| Saída da CLI | O que fazer |
| --- | --- |
| `Authentication failed: invalid API key.` | Copie o token completo exibido uma vez ou crie outro se o original não estiver mais disponível. |
| `Not authenticated. Run: dosya auth login` | Forneça `DOSYA_API_KEY` ou conclua um login salvo. |
| `Authentication failed. Run 'dosya auth login' to re-authenticate.` | O servidor retornou 401. Confira validade ou revogação e substitua a credencial. |
| `Permission denied. You don't have access to this resource (403).` | A chave ainda é válida, mas escopo, protocolo, condições de origem, espaço de trabalho fixado ou função atual recusou a ação. |
| Uma chave funciona localmente, mas falha no CI | Compare a chave injetada, `DOSYA_API_BASE`, lista de IPs de origem permitidos, fuso dos horários ativos e participação no espaço de trabalho selecionado. |

Código de saída **3** indica falha de autenticação, **5** indica credencial válida sem permissão, **4** indica falha de rede e **2** indica uso inválido da CLI. A automação não deve responder ao código 5 repetindo o login.

## Saia ou revogue a chave

`dosya auth logout` remove só o arquivo de configuração local. A chave de API continua funcionando em outros lugares até expirar ou ser revogada:

```bash
dosya auth logout
```

Para destruir a chave salva no servidor e depois limpar o arquivo local, execute:

```bash
dosya auth logout --revoke
```

A revogação no servidor é irreversível. Exclui a chave e pede invalidação do cache. A autenticação em cache pode continuar aceita até o cache ser limpo ou expirar. Pare os clientes antigos e verifique a recusa antes de considerar o acesso encerrado. Se a revogação falhar, a CLI mantém a credencial local para tentar de novo. Um 401 indica que a chave salva já é inválida. A CLI a remove com segurança. A credencial de `DOSYA_API_KEY`, quando fornecida só no ambiente, não é gerenciada pelo logout. Revogue essa credencial em **Perfil → Chaves de API**.

## Resultado esperado

`dosya whoami` identifica a conta desejada sem mostrar a chave. A origem da credencial e o endpoint são conhecidos. Quando usado, o arquivo salvo só permite leitura pelo proprietário. A chave pode ser revogada à parte ao desativar esta instalação da CLI.

## Guias relacionados

- [Instale a CLI do dosya](/developers/cli-install)
- [Escolha o espaço de trabalho padrão da CLI](/developers/cli-workspace)
- [Escolha a permissão da chave de API](/developers/api-key-scopes)
