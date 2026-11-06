---
{
  "articleId": "hc-cli-parse-json-output",
  "locale": "pt-br",
  "revision": 1,
  "title": "Interprete o JSON da CLI do dosya num script",
  "summary": "Preserve o código de saída da CLI do dosya, interprete JSON válido específico do comando mesmo com falhas parciais e só inicie trabalho dependente após verificar o sucesso.",
  "category": "developers",
  "articleSlug": "cli-parse-json-output",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/cli/src/output.ts, apps/cli/src/commands/whoami.ts, apps/cli/src/commands/ls.ts, apps/cli/src/commands/rm.ts, apps/cli/src/commands/mv.ts, apps/cli/src/commands/download.ts e apps/cli/src/commands/sync.ts. Comandos de produção não foram executados.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "interpretar saída JSON da CLI",
    "detalhes de automação da CLI do dosya",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "83c48c0a7a3c2f939082c7189a59d212d463438c04b3c654de42fea04091c68d"
}
---
Um script de shell robusto preserva o código de saída do processo dosya antes de executar `jq`. A saída JSON é específica por comando. Comandos em lote normalmente emitem comprovantes de execução com sucessos e falhas antes de sair com 1 se algum item falhar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" alt="Quatro painéis: separar saídas, preservar a classe de saída da CLI, validar JSON específico e conferir comprovantes de execução de lotes com falhas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra como separar saídas, preservar a classe de saída da CLI, validar JSON específico e conferir comprovantes de execução de lotes com falhas antes do trabalho dependente. <a class="workflow-map-full" href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Use arquivos temporários com permissões restritas para saídas que possam conter nomes ou IDs.
- Mantenha `set -o pipefail` ao usar pipe ou evite pipes para que o interpretador não oculte o código da CLI.
- Escolha uma verificação `jq -e` precisa para a resposta documentada do comando.

## Etapas

1. Crie arquivos separados para stdout e stderr. Execute o comando com `--json`, como `dosya whoami --json >result.json 2>result.err`.
2. Capture `status=$?` imediatamente e classifique-o sem substituí-lo pelo código de `jq`. Guarde stderr junto com o número original.
3. Se stdout não estiver vazio, execute `jq -e . result.json` mesmo após saída diferente de zero. Guarde a saída válida. Se a interpretação falhar, informe isso à parte sem perder o código do dosya.
4. Use um seletor específico, como o ID obrigatório do usuário de `whoami` ou a coleção esperada de itens de `ls`. Não há envelope universal de resposta.
5. Em lotes de `mv`, `rm`, download recursivo, lixeira, favoritos ou sincronização, confira entradas `failures` e contagens de sucesso. Trabalho parcial normalmente gera JSON válido e sai com 1.
6. Só inicie trabalho dependente com código 0 do dosya e pós-condição do comando verificada. Guarde um comprovante de execução parcial sem dados sensíveis para recuperação posterior. Remova arquivos temporários sensíveis depois.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Visão geral da CLI do dosya com referências de instalação e comandos para interpretar JSON da CLI num script." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral da CLI fornece as referências de instalação e comandos usadas em “Interprete o JSON da CLI do dosya num script”. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O script preserva a classe de falha da CLI, extrai comprovantes de execução úteis de JSON válido mesmo com código diferente de zero e só inicia trabalho dependente após obter código 0 e verificar a pós-condição do comando.

## Resolva problemas

**O arquivo JSON está vazio.** Leia stderr e o código salvo do processo. Não deixe a falha de `jq` substituir a falha original informada.

**Um lote sai com 1 e JSON válido.** Guarde contagens de sucesso e falhas. Corrija ou relate cada item com falha e mantenha a tarefa geral como malsucedida.

**Avisos impedem interpretar.** Devem estar em stderr. Remova a união de fluxos e confirme que o script usa o binário atual da CLI.

## Guias relacionados

- [Autentique a CLI do dosya](/developers/cli-authenticate)
- [Use a saída JSON da CLI](/developers/cli-json-output)
