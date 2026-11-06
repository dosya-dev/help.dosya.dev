---
{
  "articleId": "hc-cli-update-version",
  "locale": "pt-br",
  "revision": 1,
  "title": "Atualize a CLI do dosya",
  "summary": "Confira a versão instalada da CLI do dosya, verifique a soma de verificação da versão confiável e substitua só um binário compilado compatível por uma compilação aprovada.",
  "category": "developers",
  "articleSlug": "cli-update-version",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/cli/src/commands/upgrade.ts, apps/cli/src/commands/upgrade-policy.ts, apps/cli/src/runtime.ts e apps/cli/package.json. Binários de produção não foram substituídos. Correção revisada localmente em 2026-10-22 com base em apps/cli/src/commands/upgrade.ts: a soma de verificação é validada antes de gravar no disco. Divergência recusa o download e mantém o binário instalado inalterado. Binários de produção não foram substituídos.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer"
  ],
  "keywords": [
    "atualizar versão da CLI",
    "fluxos de trabalho avançados da CLI do dosya",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "7b0b9058edb09bf2778a012df4fa96b04eee9a459bd20492bdb56783025ece70"
}
---
`dosya upgrade` serve para um binário compilado instalado, não para uma cópia do código-fonte. As versões compatíveis são Linux x64, macOS arm64 ou x64 e Windows x64.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" alt="Quatro painéis: registrar versão e caminho, atualizar de propósito, verificar o SHA-256 da versão e testar de novo num processo novo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra como registrar versão e caminho, atualizar de propósito, verificar o SHA-256 da versão e testar de novo num processo novo. <a class="workflow-map-full" href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Execute `dosya --version` e registre o caminho do binário atual antes de mudar.
- Use a origem oficial confiável da API. Um host próprio de versões exige permissão explícita para host personalizado e deve ser aprovado pela organização.
- A consulta ao manifesto tem tempo limite de 30 segundos. O tempo limite para baixar o binário é de 300 segundos.

## Etapas

1. Execute `dosya --version` e confirme o executável ativo pela busca de caminhos do sistema operacional. Pare se a tarefa usar uma cópia de desenvolvimento.
2. Execute `dosya upgrade` numa janela de manutenção interativa. Use `--force` só para reinstalar a mesma versão ou instalar uma anterior com aprovação deliberada.
3. Deixe o atualizador escolher o artefato da plataforma. Recuse uma arquitetura incompatível e não use um binário de nome parecido como substituto.
4. Exija que o SHA-256 baixado coincida com o manifesto da versão. Se a soma de verificação divergir, recuse o artefato e mantenha o binário instalado inalterado.
5. Permita que o atualizador prepare um executável temporário com modo 0755 e substitua o destino por renomeação ou cópia alternativa.
6. Execute `dosya --version` de novo num shell novo. Faça uma verificação só de leitura com `whoami --json` antes de reativar tarefas agendadas.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Visão geral da CLI do dosya com referências de instalação e comandos para atualizar a CLI." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral da CLI fornece as referências de instalação e comandos usadas em “Atualize a CLI do dosya”. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O binário compilado compatível só é substituído após a verificação do manifesto e do SHA-256. Uma nova execução informa a versão aprovada e pode se autenticar para uma verificação só de leitura.

## Resolva problemas

**A atualização informa ambiente de execução incompatível.** Instale um binário compilado publicado para o sistema e a arquitetura compatíveis.

**A soma de verificação difere.** Tente de novo pela origem confiável. Nunca ignore a verificação.

**A versão antiga ainda é usada.** Confira a ordem de busca dos comandos e processos de longa duração. Substituir o arquivo com sucesso não muda um processo já em execução.

## Guias relacionados

- [Instale a CLI](/developers/cli-install)
- [Transfira com a CLI](/developers/cli-transfer)
