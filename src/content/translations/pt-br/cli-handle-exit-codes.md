---
{
  "articleId": "hc-cli-handle-exit-codes",
  "locale": "pt-br",
  "revision": 1,
  "title": "Trate os códigos de saída da CLI do dosya",
  "summary": "Direcione scripts pelos códigos de saída da CLI do dosya, preserve stderr e distinga falhas de uso, autenticação, rede, permissão e manutenção.",
  "category": "developers",
  "articleSlug": "cli-handle-exit-codes",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/cli/src/index.ts, apps/cli/src/output.ts, apps/cli/src/errors.ts, apps/cli/src/client.ts, apps/cli/src/commands/rm.ts, apps/cli/src/commands/mv.ts, apps/cli/src/commands/download.ts e apps/cli/src/commands/sync.ts. Comandos de produção não foram executados.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "tratar códigos de saída da CLI",
    "detalhes de automação da CLI do dosya",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b7330c2bfd19550370d46d3a48f6924867223838f6b151ec34d2cf6544cde19"
}
---
A CLI do dosya usa códigos de saída estáveis na automação: 0 sucesso, 1 falha geral, 2 uso, 3 autenticação, 4 rede, 5 sem permissão e 75 manutenção. Saídas por sinal continuam 130 para SIGINT e 143 para SIGTERM.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" alt="Quatro painéis: capturar fluxos e código de saída, interpretar comprovante de execução em lote com --json e saída 1, classificar uso ou autenticação e reagendar manutenção." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra como capturar fluxos e código de saída, interpretar o JSON específico de lote de uma execução `--json` com saída 1 por falha parcial, classificar uso ou autenticação e reagendar manutenção. <a class="workflow-map-full" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Capture stdout, stderr e `$?` à parte. Texto normal e JSON usam stdout. Diagnósticos, avisos, depuração e progresso usam stderr.
- Decida quais classes de falha permitem repetir a tarefa. Falhas de autenticação e permissão precisam de correção, sem repetição em ciclo curto.
- Uma resposta 503 com código `surface_disabled` corresponde diretamente à saída 75 de manutenção.

## Etapas

1. Execute o comando sem passar stdout direto a outro processo por pipe. Preserve os dois fluxos e o código de saída original primeiro.
2. Trate 0 como sucesso do comando. Num comando em lote com `--json`, um ou mais itens com falha normalmente geram JSON específico e saída 1. Interprete esse comprovante de execução para guardar contagens de sucesso e detalhes de falha.
3. Trate 2 como sintaxe ou argumentos inválidos, 3 como credencial ausente ou recusada e 5 como acesso autenticado sem permissão.
4. Trate 4 como falha de transporte ou conexão. Limite as novas tentativas e só repita se o comando for seguro.
5. Trate 75 como manutenção temporária, incluindo `surface_disabled`. Reagende após um intervalo aprovado pela operação, sem tratar a manutenção como um erro permanente de configuração.
6. Registre stderr e o código numérico. Preserve 130 e 143 como cancelamentos para que o agendador não classifique uma tarefa interrompida como falha do app.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Visão geral da CLI do dosya com referências de instalação e comandos para tratar códigos de saída." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral da CLI fornece as referências de instalação e comandos usadas em “Trate os códigos de saída da CLI do dosya”. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A automação decide pelo código numérico original, mantém diagnósticos legíveis de stderr e nunca interpreta mensagens de erro para adivinhar se a falha foi de uso, autenticação, rede, permissão ou manutenção.

## Resolva problemas

**Um pipe informa o código de saída do interpretador.** Guarde o código do processo dosya antes de chamar `jq` ou ative deliberadamente o tratamento de códigos de saída de pipes no shell.

**A saída 1 tem pouco detalhe.** Confira stderr. É a classe geral para falhas sem código mais específico.

**Repetir pode mudar os dados duas vezes.** Confira o estado remoto primeiro. O código de saída identifica a classe da falha, sem dizer se o servidor efetivou a operação antes de a conexão terminar.

## Guias relacionados

- [Autentique a CLI do dosya](/developers/cli-authenticate)
- [Use a saída JSON da CLI](/developers/cli-json-output)
