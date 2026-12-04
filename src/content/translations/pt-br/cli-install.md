---
{
  "articleId": "hc-cli-install",
  "locale": "pt-br",
  "revision": 2,
  "title": "Instale a CLI do dosya",
  "summary": "Instale a CLI do dosya no macOS, Linux ou Windows, verifique o executável, autentique com segurança e entenda como atualizar e remover.",
  "category": "developers",
  "articleSlug": "cli-install",
  "status": "published",
  "lastReviewed": "2026-12-04",
  "verification": "Fontes revisadas em 2026-10-14: src/pages/developer/cli.astro, apps/cli/package.json, .github/workflows/cli-release.yml, apps/api/src/pages/api/cli/install.ts, apps/api/src/pages/api/cli/latest.ts, apps/api/src/pages/api/cli/latest.unit.test.ts, apps/api/src/middleware.ts, apps/cli/src/index.ts, apps/cli/src/config.ts, apps/cli/src/commands/auth.ts, apps/cli/src/commands/workspace.ts, apps/cli/src/commands/upgrade.ts, apps/cli/src/commands/upgrade-policy.ts, apps/cli/src/commands/uninstall.ts, apps/cli/tests/unit/upgrade-host-guard.test.ts, apps/cli/tests/unit/upgrade-manifest-guard.test.ts e apps/web/src/components/api-keys/create-key-dialog.tsx. Imagem não relacionada do Zapier removida. Ilustração existente de instalação da CLI, clara e escura, refeita porque a primeira etapa citava um controle CLI inexistente em Integrações. Nenhuma instalação ou autenticação em produção foi feita. Revisão local do repositório. Comandos conferidos sem credenciais de produção.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key"
  ],
  "keywords": [
    "instalar CLI",
    "linha de comando",
    "versão da CLI",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "dbba81a88a75abd511c9cdc71bd04bf69c4854f45f96960c12f26954e98cd3db"
}
---
Instale a CLI do dosya pelo serviço oficial de download. Execute `dosya --version` e `dosya --help` antes de conectar sua conta. A versão é um executável independente. O binário instalado não exige Node.js, npm nem Bun.

## Plataformas compatíveis e pré-requisitos

| Computador | Seletor da versão | Instalação |
| --- | --- | --- |
| Linux x86-64 | `linux` | Instalador shell ou binário baixado |
| macOS Apple Silicon | `mac-arm64` | Instalador shell ou binário baixado |
| macOS Intel | `mac-x64` | Instalador shell ou binário baixado |
| Windows x64 | `windows` | Baixe `dosya.exe` com PowerShell |

O instalador e o atualizador recusam outras combinações de sistema e arquitetura. Essa configuração de versão não oferece compilações Linux ARM64 nem Windows ARM64. Você precisa de conexão HTTPS e permissão de escrita no diretório de instalação. Instalar ou ler a ajuda não exige conta do dosya. Operações com arquivos exigem chave de API e as permissões do espaço de trabalho.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-install-workflow-map-2026-10-14.webp" alt="Instalação: escolha o download oficial para sua plataforma, coloque o executável no PATH, execute dosya --version e autentique no campo de chave oculta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Instalação: escolha o download oficial para sua plataforma, coloque o executável no PATH, execute dosya --version e autentique no campo de chave oculta. <a class="workflow-map-full" href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

A ilustração resume a sequência de instalação. Os comandos abaixo vêm do instalador e da referência atuais da CLI. Não é uma gravação de terminal de instalação concluída.

## Etapas: instale no macOS ou Linux

Execute no terminal que você usa normalmente:

```sh
curl -fsSL https://api.dosya.dev/api/cli/install | sh
```

O script detecta a plataforma, baixa o binário correspondente em `/tmp/dosya`, torna-o executável e o move para `/usr/local/bin/dosya`. Se não puder gravar em `/usr/local/bin`, pede a `sudo` que faça a mudança. No macOS, também tenta remover o atributo de quarentena do binário baixado. A saída final inclui **dosya CLI installed successfully!** e executa o comando de versão.

Se preferir inspecionar o script antes de executá-lo, baixe-o primeiro em um arquivo:

```sh
curl -fsSL https://api.dosya.dev/api/cli/install -o dosya-install.sh
less dosya-install.sh
sh dosya-install.sh
```

Revise o script antes do último comando. A instalação substitui qualquer executável em `/usr/local/bin/dosya`. Guarde um binário antigo confiável à parte se precisar voltar à versão anterior localmente. O instalador não guarda backup nem oferece opção para escolher versão.

Para baixar manualmente, use `https://api.dosya.dev/api/cli/latest?platform=linux` e troque `linux` pelo seletor da tabela. Renomeie o arquivo para `dosya`, torne-o executável no Unix e coloque-o num diretório já no PATH. A [página pública da CLI](https://dosya.dev/developer/cli/) é a referência de instalação, em vez de um controle **Integrações → CLI** no app.

## Instale no Windows

No PowerShell, baixe o executável x64 e mova-o para a pasta de usuário documentada no PATH:

```powershell
curl.exe -fsSL -o dosya.exe "https://api.dosya.dev/api/cli/latest?platform=windows"
Move-Item dosya.exe "$env:LOCALAPPDATA\Microsoft\WindowsApps\"
dosya --version
dosya --help
```

Use `curl.exe`, que chama o executável em vez do alias `curl` do PowerShell. Esse diretório de usuário evita uma instalação como administrador. Se `dosya` não for encontrado, confira se está no PATH. Se `Move-Item` informar destino existente, identifique o binário atual e guarde uma cópia antes de substituir de propósito. Não sobrescreva um executável desconhecido sem verificar.

## Confirme qual executável é usado

```sh
dosya --version
dosya --help
dosya upload --help
```

A saída de versão começa com `dosya`, seguido do número instalado. A ajuda lista comandos e opções sem login. No macOS/Linux, `command -v dosya` mostra o executável escolhido pelo shell. No PowerShell, use `Get-Command dosya`. Um binário antigo que apareça antes no PATH pode ter prioridade mesmo após instalar com sucesso.

Para **command not found**, abra outro terminal após mudar o PATH e confira o diretório de instalação. `/usr/local/bin/dosya --version` no Unix ou `& "$env:LOCALAPPDATA\Microsoft\WindowsApps\dosya.exe" --version` no Windows testa direto o local documentado. Se funcionar, corrija o PATH, sem reinstalar repetidamente.

## Conecte sua conta e espaço de trabalho

1. Abra [Perfil → Chaves de API](https://app.dosya.dev/profile/api), selecione **Criar chave de API**, dê um nome específico para a CLI e escolha as permissões necessárias. Para navegar e enviar, use **Acesso total**. Esse escopo também permite ações destrutivas onde sua função permitir.
2. Em **Restrições e validade**, permita **API REST** se selecionar protocolos individuais. Deixe **Pasta** sem definir. Uma chave comum restrita a pasta não pode usar as requisições REST da CLI e é recusada com **This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway**. Revise espaço de trabalho, validade e limites de uso. Selecione **Gerar chave**. Guarde a chave `dos_` completa enquanto aparece. O prefixo da linha não autentica.
3. Execute `dosya auth login` e cole a chave em **Enter API key:**. O campo interativo oculta a chave. A autenticação bem-sucedida mostra **Authenticated as** com seu nome de conta e e-mail.
4. Execute `dosya workspace list` e depois `dosya workspace use ws_example` com um ID de espaço de trabalho realmente retornado. Isso define o padrão para comandos futuros. `--workspace` explícito tem prioridade.

A CLI guarda uma configuração local, sem perfis de login nomeados. O padrão é `~/.dosya/config.json`. Definir `XDG_CONFIG_HOME` a coloca no subdiretório `dosya` desse diretório. O login mantém o espaço de trabalho padrão existente. O arquivo contém a chave e é gravado com permissões só do proprietário no Unix. Para automação, use `DOSYA_API_KEY` fornecida de forma privada ou passe o segredo por um pipe para `dosya auth login --key -`. Evite a chave literal nos argumentos ou no histórico do shell. `DOSYA_API_BASE` tem prioridade sobre o endereço de API salvo, normalmente `https://api.dosya.dev`.

## Atualize, volte à versão anterior e desinstale

Execute `dosya upgrade` pelo binário instalado. Ele consulta o manifesto mais recente, verifica o SHA-256 publicado e substitui o executável no local atual. **Already on latest version** indica que não foi preciso substituir. A atualização recusa soma de verificação ausente ou malformada. Se os bytes diferirem, informa **Checksum mismatch - refusing to install**. Pode exigir permissão de escrita no local. A consulta do manifesto tem tempo limite de **30 segundos**. O download do binário tem **5 minutos**.

Um host de API configurado sem confiança é recusado, salvo permissão explícita. Restaure a API oficial antes da atualização normal. `--force` permite reinstalar ou instalar versão anterior informada pelo servidor configurado, mas não escolhe uma versão histórica. Guarde um binário confiável à parte para voltar. Substituir o executável não migra nem remove a configuração local. Downloads mais recentes podem ficar em cache por até **1 hora** após o lançamento. Confirme a versão real após atualizar.

`dosya uninstall` pede confirmação e remove o executável e todo o diretório de configuração da CLI, incluindo login salvo e espaço de trabalho padrão. Não há comando para desfazer. Não exclui arquivos na nuvem nem revoga a chave de API no servidor. Revogue em Perfil se o computador deve perder acesso. Desinstalar a partir do código-fonte remove só a configuração. `dosya upgrade` recusa execução a partir do código-fonte.

**Unsupported platform** indica que não há versão para o sistema detectado. **No CLI build found for** um seletor indica que o arquivo não está disponível. Tente o download oficial depois. **Authentication failed: invalid API key.** exige conferir chave completa, validade e revogação, sem baixar a CLI de novo.

## Resultado esperado

O shell escolhe o executável oficial, que mostra versão e ajuda e autentica a conta desejada. Instalar não cria arquivos no espaço de trabalho. O espaço de trabalho padrão salvo só se aplica após você selecioná-lo.

## Guias relacionados

- [Envie um diretório com a CLI](/developers/cli-upload-directory)
- [Gerencie chaves de API](/developers/api-key)
