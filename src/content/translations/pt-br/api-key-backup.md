---
{
  "articleId": "hc-api-key-backup",
  "locale": "pt-br",
  "revision": 1,
  "title": "Crie uma chave de API de backup",
  "summary": "Crie uma chave Backup para backups automáticos: ela lê, envia e adiciona novas versões, e é recusada ao excluir, renomear, mover ou compartilhar.",
  "category": "developers",
  "articleSlug": "api-key-backup",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Revisado localmente em 2026-12-11 com base em apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.backup.unit.test.ts, apps/api/src/pages/webdav/methods/backup-scope.unit.test.ts, apps/api/src/lib/s3/operations/backup-scope.unit.test.ts e apps/api/migrations/0553_api_key_backup_scope.sql. Status em produção: a permissão Backup está ativa. Os exemplos não foram executados no serviço ao vivo nesta revisão.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "chave de API de backup",
    "permissão Backup da chave de API",
    "chave que só acrescenta",
    "backup automático",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 1,
  "sourceHash": "da9b6b7aae729cd49689af492af405bf4247387823aefb90b786c7f3462908fe"
}
---
Uma chave **Backup** foi pensada para tarefas que rodam sem ninguém acompanhando: um `dosya sync` noturno, uma rotina num NAS ou um script próprio. Ela lê, envia e adiciona novas versões de arquivos, então a tarefa consegue mandar os arquivos alterados e depois conferir o próprio trabalho. Ela não exclui, não move para a lixeira, não renomeia, não move, não copia e não compartilha nada. Assim, uma credencial de tarefa com defeito ou roubada não consegue apagar nem vazar o que já está armazenado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-light-href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" alt="Quatro painéis: escolher Backup no formulário da chave, limitar a chave ao espaço de trabalho do backup, fazer um envio e uma listagem e confirmar que uma exclusão é recusada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra como escolher Backup, limitar a chave, comprovar que a tarefa consegue enviar e ler e comprovar que ela não consegue excluir. <a class="workflow-map-full" href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-light-href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Quando escolher Backup

No formulário da chave, o cartão diz **Permite ler, enviar e adicionar novas versões, mas não excluir, renomear, mover nem compartilhar.** Compare com as opções vizinhas:

- **Somente envio** adiciona arquivos novos, mas não lista nada e recusa um envio que substituiria um arquivo ativo. Uma tarefa com essa chave não consegue pular arquivos que já estão lá nem conferir o resultado.
- **Backup** lista e baixa, envia arquivos novos, reenvia um arquivo alterado como nova versão e cria pastas. As rotas de `dosya sync` e o comando `dosya upload --skip-existing` funcionam com ela.
- **Acesso total** também exclui, renomeia, move e compartilha. Reserve essa opção para pessoas e ferramentas que gerenciam arquivos, não para uma tarefa agendada de cópia.

## Etapas

1. Abra **Perfil → Chaves de API**, selecione **Criar chave de API** e dê à chave o nome da tarefa e da máquina onde ela roda, por exemplo `nas-nightly-backup`.
2. Em **O que ela pode fazer?**, escolha **Backup**. O formulário começa em **Acesso total**, então confirme que o cartão selecionado é Backup.
3. Abra **Restrições e validade**. Fixe o espaço de trabalho em que o backup grava, permita só os protocolos que a tarefa usa e adicione uma lista de IPs permitidos quando a máquina tiver endereço fixo.
4. Selecione **Gerar chave**, copie o segredo enquanto ele aparece na tela e guarde-o onde a tarefa vai lê-lo, como `dosya auth login` nessa máquina ou o cofre de segredos da tarefa.
5. Faça um envio real com a chave. Depois liste a pasta de destino com a mesma chave e confirme que o novo arquivo aparece com o tamanho esperado.
6. Tente uma remoção inofensiva, como `DELETE /api/files/<test-file-id>` num arquivo de teste, e exija a recusa `This credential's scope is 'backup' and cannot perform DELETE …`. Em seguida, exclua o arquivo de teste com a sua própria conta.

## O que a chave pode e não pode fazer

Em REST, uma chave Backup pode chamar todas as rotas de leitura, todas as rotas `/api/upload/*`, `POST /api/folders` e as rotas de sincronização `/api/sync/manifest`, `/api/sync/commit`, `/api/folders/batch` e `/api/sync/chunks/*`. Em WebDAV e S3, ela pode ler e gravar objetos. Uma gravação num caminho existente vira uma nova versão. SFTP segue as regras de REST.

Ela é recusada para excluir e mover para a lixeira, esvaziar a lixeira, restaurar uma versão antiga por cima da atual, renomear, mover e copiar (incluindo MOVE e COPY do WebDAV e CopyObject do S3), bloquear ou ocultar arquivos, links de compartilhamento, membros, funções, convites, configurações do espaço de trabalho, cobrança e gerenciamento de chaves de API. Uma rota que o dosya acrescentar no futuro é tratada como Acesso total até ser classificada, então um recurso novo nunca amplia em silêncio o alcance de uma chave Backup.

## Histórico de versões

Cada reenvio de um arquivo alterado mantém os bytes anteriores no histórico de versões do arquivo. Cada espaço de trabalho guarda um número limitado de versões por arquivo, então uma tarefa que reenvia o mesmo arquivo muitas vezes acaba descartando a versão mais antiga. Uma chave Backup não restaura versões. Para isso, use a sua própria conta no histórico do arquivo.

## Resultado esperado

A tarefa envia e lista com a nova chave, a exclusão de teste é recusada com a mensagem de escopo, e nada no espaço de trabalho pode ser removido ou compartilhado por meio dessa credencial.

## Resolva problemas

**`This credential's scope is 'backup' and cannot perform …`.** A tarefa tentou algo de que um backup não precisa, como remover arquivos que foram apagados no computador local. Use um modo de sincronização que nunca exclui no dosya, como `push-safe`, ou deixe essa etapa para uma pessoa com uma chave Acesso total.

**Um envio com o mesmo nome criou uma nova versão em vez de um novo arquivo.** Esse é o comportamento da chave Backup. Use uma chave Somente envio quando cada envio precisar criar um arquivo separado.

## Guias relacionados

- [Crie e gerencie uma chave de API](/developers/api-key)
- [Escolha escopos da chave](/developers/api-key-scopes)
- [Faça backup de uma pasta com a CLI do dosya](/developers/cli-backup-folder)
