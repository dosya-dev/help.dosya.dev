---
{
  "articleId": "hc-cli-backup-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Faça backup de uma pasta com a CLI do dosya",
  "summary": "Configure um par de sincronização que só envia, execute-o num agendamento, leia o código de saída e o resultado JSON e comprove o backup com dosya verify.",
  "category": "developers",
  "articleSlug": "cli-backup-folder",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Revisado localmente em 2026-12-11 com base em apps/cli/src/commands/sync.ts, apps/cli/src/commands/verify.ts, apps/cli/src/sync/outcome.ts, apps/cli/src/sync/engine.ts, apps/cli/src/compare.ts e apps/cli/tests/unit/backup-ready-2026-12-11.test.ts para a CLI 1.2.0. Comandos de produção não foram executados.",
  "related": [
    "hc-api-key-backup",
    "hc-cli-handle-exit-codes",
    "hc-cli-verify-scheduled-job",
    "hc-cli-upload-directory"
  ],
  "keywords": [
    "backup com a CLI do dosya",
    "backup agendado",
    "sincronização push-safe",
    "dosya verify",
    "backup com cron no armazenamento na nuvem",
    "ajuda do dosya"
  ],
  "sourceRevision": 1,
  "sourceHash": "5a1e575ad1640a918cd3f26b816d6c9f5dce91b0dc62e5dea0252fd7622dea8e"
}
---
A CLI do dosya pode manter, num agendamento, uma cópia de uma pasta fora do seu computador. A configuração abaixo usa um par de sincronização no modo **push-safe**, que envia arquivos novos e alterados e nunca exclui nada no dosya. Depois, a cópia é conferida com `dosya verify`. É preciso ter a CLI 1.2.0 ou mais recente. Para conferir, execute `dosya --version`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" alt="Quatro painéis: adicionar um par de sincronização push-safe, agendar dosya sync run, ler os códigos de saída 0, 6 e 1 e comprovar a cópia com dosya verify." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra como adicionar um par push-safe, agendar a execução, ler o código de saída e comprovar a cópia com <code>dosya verify</code>. <a class="workflow-map-full" href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Na máquina que guarda a pasta, entre na CLI com uma [chave de API Backup](/developers/api-key-backup). Ela envia e confere arquivos, mas não consegue excluí-los nem compartilhá-los.
- Escolha a pasta de destino no dosya, por exemplo `ws_example:Backups/Archive`. O par copia o conteúdo da pasta local para dentro dela.
- Defina com que frequência a tarefa roda. Uma execução por noite serve para a maioria das pastas. A primeira demora mais, porque todos os arquivos são novos.

## Etapas

1. Adicione o par com `dosya sync add ~/Archive ws_example:Backups/Archive --mode push-safe` e anote o ID do par que `dosya sync list` mostra.
2. Execute `dosya sync run --dry-run` para ver o plano. Depois execute `dosya sync run` uma vez manualmente e espere o primeiro envio terminar.
3. Agende `dosya sync run --json` com cron, launchd ou o Agendador de Tarefas, usando o caminho absoluto do binário `dosya` e gravando stdout num arquivo de log.
4. Faça a tarefa agir conforme o código de saída: 0 significa que tudo foi enviado, 6 significa que parte da execução falhou e deve ser repetida, e 1 significa que nada pôde ser feito.
5. Execute `dosya verify --pair <pair-id>` depois da primeira execução completa e, a partir daí, toda semana. O comando compara cada arquivo local com a cópia no dosya por SHA-256.
6. Considere incompleto o backup quando o verify sair com 6: execute `dosya sync run` de novo e verifique outra vez até obter a saída 0.

## Exemplos de agendamento

No Linux ou no macOS com cron, uma execução noturna às 02:30 fica assim:

```sh
30 2 * * * /usr/local/bin/dosya sync run --json >> "$HOME/dosya-backup.log" 2>> "$HOME/dosya-backup.err"; echo "exit $?" >> "$HOME/dosya-backup.log"
```

No macOS, o launchd pode rodar o mesmo comando a partir de um LaunchAgent com `StartCalendarInterval`. No Windows, o Agendador de Tarefas pode iniciar `dosya.exe sync run --json` e registrar o último resultado da tarefa, que é o código de saída.

## O que o modo push-safe faz

Um par push-safe envia os arquivos que são novos no computador local e envia um arquivo alterado como nova versão da cópia no dosya. Ele nunca exclui, renomeia nem move nada no dosya, então um arquivo que você apagar ou renomear localmente continua no backup com o nome antigo. Um arquivo que outra pessoa excluiu no dosya é enviado de novo na próxima execução, desde que a pasta dele ainda exista lá. Se a pasta inteira tiver sido removida, a execução informa esses arquivos em vez de recriar a pasta. Se você também quiser espelhar as exclusões locais, use o modo **push**, que exige uma chave capaz de excluir.

Para caches e arquivos temporários, use `--exclude '<glob>'` ao adicionar o par ou um arquivo `.dosyaignore` na pasta. Acrescente `--one-file-system` quando a pasta for um disco inteiro, para pular unidades montadas e pastas do sistema.

## Como ler o resultado

Com `--json`, a execução imprime um objeto por par. O `status` é `ok`, `partial` ou `failed`, `failures` lista cada problema com o motivo informado pelo servidor e `files` lista cada ação planejada com o caminho e `done` ou `failed`. Para listar os arquivos que não foram enviados:

```sh
jq -r '.[].files[] | select(.status=="failed") | .path' run.json
```

`dosya verify` classifica os arquivos como idênticos, só com o mesmo tamanho (o dosya ainda não calculou o hash desse arquivo), diferentes, ausentes no dosya ou existentes só no dosya. Arquivos que existem só no dosya são normais no modo push-safe, porque as exclusões locais são mantidas. Acrescente `--strict` quando a tarefa também precisar falhar em correspondências só por tamanho e em arquivos extras.

## Resultado esperado

A execução agendada sai com 0, o JSON mostra `"status": "ok"` e `dosya verify --pair <pair-id>` sai com 0, com todos os arquivos locais informados como idênticos.

## Resolva problemas

**A execução sai com 6 toda noite.** Leia `failures` no JSON. Um arquivo que muda enquanto está sendo lido, ou que as regras de envio do espaço de trabalho recusam, falha toda vez até a causa ser corrigida.

**`dosya verify` mostra muitos arquivos só com o mesmo tamanho.** Alguns envios, como arquivos grandes em várias partes, têm o hash calculado em segundo plano depois de chegarem. Execute o verify de novo mais tarde. O número cai conforme o cálculo termina.

**A execução agendada não encontra a credencial.** A tarefa roda com outro usuário ou com outra pasta pessoal. Entre na CLI com esse usuário ou passe a chave pela variável de ambiente `DOSYA_API_KEY` a partir do cofre de segredos do agendador.

**Um arquivo foi sobrescrito por engano.** Abra o arquivo no dosya e restaure a versão anterior pelo histórico de versões, usando a sua própria conta.

## Guias relacionados

- [Crie uma chave de API de backup](/developers/api-key-backup)
- [Trate os códigos de saída da CLI do dosya](/developers/cli-handle-exit-codes)
- [Verifique uma tarefa agendada da CLI](/developers/cli-verify-scheduled-job)
- [Envie um diretório com a CLI do dosya](/developers/cli-upload-directory)
