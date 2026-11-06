---
{
  "articleId": "hc-cli-json-output",
  "locale": "pt-br",
  "revision": 1,
  "title": "Use a saída JSON da CLI do dosya",
  "summary": "Use --json para comprovantes de execução específicos da CLI do dosya. Mantenha avisos fora de stdout e confira o objeto documentado de cada comando, sem presumir esquema único.",
  "category": "developers",
  "articleSlug": "cli-json-output",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/cli/src/parse-args.ts, apps/cli/src/output.ts, apps/cli/src/commands/whoami.ts e apps/cli/src/commands/config-cmd.ts. Comandos de produção não foram executados.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer"
  ],
  "keywords": [
    "saída JSON da CLI",
    "fluxos de trabalho avançados da CLI do dosya",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "1758e5edbd8d91a48c892e2b97f47fcdbb7f6c8fd0dfc9b53961b56ea9a568b1"
}
---
Passe `--json` ou `-j` para obter JSON formatado em stdout. O dosya não usa um esquema universal `{ok,data}` para a saída de todos os comandos. `whoami` emite o objeto do usuário, comandos de listagem mantêm a estrutura da API e o de uso monta o próprio relatório.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" alt="Quatro painéis: pedir JSON com fluxos separados, guardar o código do processo, interpretar a estrutura específica e validar campos obrigatórios." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra como pedir JSON com fluxos separados, guardar o código do processo, interpretar a estrutura específica e validar campos obrigatórios. <a class="workflow-map-full" href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Confirme que o comando oferece os campos necessários ao script. Execute uma vez com dados descartáveis ou em uma operação só de leitura.
- Capture stderr à parte. Avisos e depuração continuam lá, mesmo em modo JSON.
- `config get` oculta a chave de API salva. O JSON serve ao diagnóstico, sem permitir reproduzir a credencial.

## Etapas

1. Faça uma consulta só de leitura, como `dosya whoami --json`, redirecionando stdout e stderr para arquivos separados.
2. Guarde o código de saída antes de interpretar. Um comando com saída diferente de zero pode deixar stdout vazio ou incompleto, mesmo se stderr explicar a falha.
3. Interprete a estrutura real no nível superior. Em `whoami`, leia os campos de usuário diretamente. Em `ls`, confira o objeto que envolve a listagem, sem esperar as mesmas chaves.
4. Selecione só valores obrigatórios com `jq -e` para que um campo ausente faça o script falhar. Evite guardar a resposta inteira de uma conta ou arquivo se um ID basta.
5. Mantenha stderr no registro da tarefa e o JSON de stdout no comprovante de execução para o script. Nunca junte com `2>&1` antes de interpretar JSON.
6. Valide o significado do resultado, como o ID do espaço de trabalho desejado ou o ID do arquivo retornado, antes de iniciar um comando dependente.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Visão geral da CLI do dosya com referências de instalação e comandos para usar a saída JSON da CLI." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral da CLI fornece as referências de instalação e comandos usadas em “Use a saída JSON da CLI do dosya”. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Um comando bem-sucedido grava um documento JSON válido e específico em stdout. Progresso e avisos ficam em stderr. O script confere o código de saída e os campos obrigatórios.

## Resolva problemas

**`jq` informa JSON inválido.** Confirme que stdout e stderr não foram unidos. Confira o código de saída original.

**Falta um campo de outro comando.** Leia a estrutura de saída deste comando. Não há envelope universal de resultado.

**O valor da chave está oculto.** É esperado em `config get`. Obtenha segredos do armazenamento que os forneceu, não da saída de diagnóstico da CLI.

## Guias relacionados

- [Instale a CLI](/developers/cli-install)
- [Transfira com a CLI](/developers/cli-transfer)
