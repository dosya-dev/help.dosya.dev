---
{
  "articleId": "hc-cli-verify-scheduled-job",
  "locale": "pt-br",
  "revision": 2,
  "title": "Verifique uma tarefa agendada da CLI",
  "summary": "Execute uma tarefa da CLI do dosya com caminhos, segredo e espaço de trabalho explícitos. Guarde JSON e código de saída. Verifique o resultado remoto antes de indicar sucesso.",
  "category": "developers",
  "articleSlug": "cli-verify-scheduled-job",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Revisado localmente em 2026-12-11 com base em apps/cli/src/index.ts, apps/cli/src/output.ts, apps/cli/src/commands/verify.ts, apps/cli/src/commands/sync.ts e apps/cli/src/sync/outcome.ts para a CLI 1.2.0. Comandos de produção não foram executados.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "verificar tarefa agendada da CLI",
    "detalhes de automação da CLI do dosya",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "45c782892780da9a3050e8b59bd4cdb2b4654101372d9005e49838fc423fbf0b"
}
---
Agendadores oferecem um ambiente mínimo e podem usar um diretório inesperado. Uma tarefa confiável do dosya usa caminhos absolutos, isolamento explícito de credenciais, saída estruturada e leitura de verificação separada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" alt="Quatro painéis: registrar contexto do agendador, verificar identidade e espaço de trabalho, classificar código de saída original e conferir estado remoto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra como registrar contexto do agendador, verificar identidade e espaço de trabalho, classificar código de saída original e conferir estado remoto. <a class="workflow-map-full" href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Use o caminho absoluto do binário da CLI e da entrada local. O tempo limite padrão de requisição é 30 segundos. Defina um valor positivo para `--timeout` só se a operação precisar de outro limite.
- Injete `DOSYA_API_KEY` pelo agendador ou defina um `XDG_CONFIG_HOME` privado. Não há opção `--profile`.
- Fixe e verifique o espaço de trabalho desejado antes de mudar dados.

## Etapas

1. No início, registre a hora UTC, a versão da CLI, o caminho absoluto do executável, o nome não secreto da tarefa e o espaço de trabalho esperado. Não registre segredos nem o ambiente completo.
2. Execute `whoami --json` com a credencial agendada. Recuse uma conta inesperada. Confirme o espaço de trabalho de destino numa leitura explícita.
3. Chame o comando de negócio com caminhos absolutos, `--json` e tempo limite aprovado. Redirecione stdout e stderr para arquivos protegidos separados.
4. Guarde o código original do processo. Classifique 3 como autenticação, 4 como rede, 5 como falta de permissão, 6 como resultado parcial, 75 como manutenção e 130 ou 143 como cancelamento. Só repita operações seguras.
5. Interprete o comprovante de execução específico e extraia o ID do recurso. Confira falhas parciais de lote, sem presumir sucesso geral.
6. Faça uma verificação remota só de leitura. Depois de enviar ou sincronizar uma pasta local, execute `dosya verify <local-folder> <ws_id:remote/path> --json` e exija a saída 0. Para um único recurso, confira o ID, pai, nome, tamanho ou estado excluído esperado. Marque o agendamento como bem-sucedido só após confirmar essa pós-condição.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Visão geral da CLI do dosya com referências de instalação e comandos para verificar uma tarefa agendada da CLI." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral da CLI fornece as referências de instalação e comandos usadas em “Verifique uma tarefa agendada da CLI”. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O agendador registra identidade, comprovante de execução, código de saída e pós-condição remota só de leitura. Um código local zero, sem o estado remoto esperado, não caracteriza uma execução bem-sucedida.

## Resolva problemas

**Funciona de forma interativa, mas não no agendamento.** Compare caminho do executável, diretório de trabalho, raiz XDG, injeção do segredo e acesso à rede.

**A tarefa atinge o tempo limite.** Aumente o valor de `--timeout`, mantendo-o positivo, só após confirmar que a operação e o prazo do agendador permitem.

**Uma alteração sai com código 4 de rede.** Leia o estado remoto antes de repetir. Falha de transporte não comprova que o servidor recusou a gravação.

**`dosya verify` sai com 6.** As listas `missing` e `different` indicam os arquivos que ainda não estão guardados com segurança no dosya. Repita o envio ou a sincronização e verifique de novo. Um arquivo na lista `size_only` ainda não teve o hash calculado pelo dosya. Acrescente `--strict` quando a tarefa precisar tratar esse caso como falha.

## Guias relacionados

- [Autentique a CLI do dosya](/developers/cli-authenticate)
- [Use a saída JSON da CLI](/developers/cli-json-output)
- [Faça backup de uma pasta com a CLI do dosya](/developers/cli-backup-folder)
