---
{
  "articleId": "hc-cli-separate-profiles",
  "locale": "pt-br",
  "revision": 1,
  "title": "Separe perfis da CLI do dosya",
  "summary": "Isole credenciais da CLI do dosya em raízes de configuração XDG separadas ou chaves de ambiente. Verifique conta e espaço de trabalho de destino antes de cada tarefa.",
  "category": "developers",
  "articleSlug": "cli-separate-profiles",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/cli/src/config.ts, apps/cli/src/parse-args.ts, apps/cli/src/commands/config-cmd.ts e apps/cli/src/commands/whoami.ts. Perfis de produção não foram alterados.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "separar perfis da CLI",
    "detalhes de automação da CLI do dosya",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "6ce28624c74eac3d3d1af501de7c3c582de5e02ecc82644d745569ca5d6dcd61"
}
---
A CLI não tem armazenamento de perfis nomeados nem opção `--profile`. Isole identidades com diretórios `XDG_CONFIG_HOME` diferentes ou injete valores `DOSYA_API_KEY` diferentes por processo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" alt="Quatro painéis: criar raízes XDG privadas, entrar sem uma opção de perfil incompatível, conferir whoami e fixar o espaço de trabalho." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra raízes XDG privadas, login sem uma opção de perfil incompatível, verificação de whoami e espaço de trabalho fixado. <a class="workflow-map-full" href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- O arquivo XDG normal é `$XDG_CONFIG_HOME/dosya/config.json`. Sem configuração XDG, a CLI usa `~/.dosya/config.json`.
- A prioridade da chave é `--key` na linha de comando, depois `DOSYA_API_KEY` e a configuração salva. A URL base no ambiente tem prioridade sobre o valor salvo e o padrão incorporado.
- A CLI cria o diretório de configuração com modo 0700 e o arquivo com 0600. Permissões existentes mais amplas geram aviso.

## Etapas

1. Crie uma raiz privada de configuração por identidade, como `~/.config/dosya-work` e `~/.config/dosya-personal`. Restrinja cada diretório pai ao proprietário da conta.
2. Defina `XDG_CONFIG_HOME` para a identidade desejada. Salve a chave pela entrada padrão, sem argumento literal. Nunca invente `--profile`. A interpretação de argumentos não oferece essa opção.
3. Execute `XDG_CONFIG_HOME=… dosya whoami --json` e exija o identificador de conta esperado antes de qualquer alteração.
4. Passe o espaço de trabalho desejado explicitamente a comandos que o aceitam ou verifique o espaço atual retornado pelo comando de leitura relevante. Isolar a configuração não escolhe o espaço de trabalho por você.
5. Para tarefas temporárias, prefira `DOSYA_API_KEY` do armazenamento de segredos do agendador e uma raiz XDG vazia e isolada. Lembre-se de que `--key` tem prioridade sobre ambos.
6. Registre o nome não secreto do perfil, raiz de configuração, ID da conta verificado e ID do espaço de trabalho. Não execute se qualquer valor diferir da definição da tarefa.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Visão geral da CLI do dosya com referências de instalação e comandos para separar perfis da CLI." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral da CLI fornece as referências de instalação e comandos usadas em “Separe perfis da CLI do dosya”. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Cada processo obtém a chave desejada de uma raiz privada de configuração ou do ambiente, verifica a conta e age só no espaço de trabalho conferido explicitamente. Não é preciso usar uma opção de perfil incompatível.

## Resolva problemas

**A conta errada aparece.** Confira `--key` ou `DOSYA_API_KEY` com prioridade maior antes de editar o arquivo de configuração.

**A CLI avisa sobre permissões.** Restaure 0700 no diretório e 0600 em `config.json`. Depois, confira o proprietário.

**Duas tarefas ainda interferem entre si.** Use valores `XDG_CONFIG_HOME` diferentes e evite exportar uma chave compartilhada no shell pai.

## Guias relacionados

- [Autentique a CLI do dosya](/developers/cli-authenticate)
- [Use a saída JSON da CLI](/developers/cli-json-output)
