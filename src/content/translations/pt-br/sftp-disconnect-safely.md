---
{
  "articleId": "hc-sftp-disconnect-safely",
  "locale": "pt-br",
  "revision": 1,
  "title": "Desconectar um cliente SFTP com segurança",
  "summary": "Conclua todas as transferências SFTP na fila, espere a resposta final de fechamento, desconecte a sessão e remova ou revogue com segurança a chave de API salva.",
  "category": "integrations",
  "articleSlug": "sftp-disconnect-safely",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 contra apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/web/src/components/api-keys/api-keys-section.tsx e apps/help/src/content/articles/sftp-connect.md. Nenhuma sessão SFTP de produção foi desconectada nem credencial revogada. Correção específica do código conferida em 2026-10-23 contra apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts e apps/api/src/lib/kv-cache.ts. Distingue TTLs do cache SFTP da propagação separada do cache de autorização da API. Qualifica a latência configurável de listagem e a substituição de versões quando aplicável. A data de revisão do artigo completo e as capturas de tela mantêm seu escopo original. Nenhuma ação de produção foi executada.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "SFTP desconectar com segurança",
    "detalhes de confiabilidade da conexão SFTP",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "e55d92ff90b1fae31d48b3f7164eeacc0d64fcddbbfd2903f061ec5cf13e0c45"
}
---
Uma transferência não está concluída com segurança só porque a barra chegou a 100% pela primeira vez. O dosya mantém envios SFTP temporariamente em memória até o cliente fechar o identificador do arquivo. Só uma resposta CLOSE de sucesso confirma a gravação na nuvem. Fechar a conexão antes pode não deixar arquivo remoto. Um download interrompido pode deixar uma cópia local incompleta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: esperar o fechamento das transferências na fila, desconectar identificadores SFTP abertos, remover a credencial salva no dispositivo e revogar a chave dedicada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: esperar o fechamento das transferências na fila, desconectar identificadores SFTP abertos, remover a credencial salva no dispositivo e revogar a chave dedicada. <a class="workflow-map-full" href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Antes de desconectar, veja se a fila tem envios, downloads ou só entradas concluídas. Um envio ainda pode falhar em CLOSE porque o acesso ao espaço de trabalho mudou, o armazenamento ou uma política recusou o arquivo, ou o serviço retornou erro de API. Um download só acaba quando o cliente local grava a contagem de bytes esperada.

## Etapas

1. Pare de adicionar tarefas à fila SFTP. Espere até todas as transferências necessárias saírem do estado ativo ou de nova tentativa. Guarde mensagens de falha que citem `close`, `read`, `write`, status 2, 3 ou 4.
2. Para envio, atualize ou liste de novo o destino e compare nome e tamanho remotos com a origem local. Para download, compare o tamanho local ou compare a soma de verificação local com a de uma cópia reconhecidamente íntegra.
3. Feche editores remotos e identificadores de arquivo abertos antes de encerrar a sessão. No prompt OpenSSH, use `bye`. Num cliente gráfico, escolha o comando normal de desconexão, em vez de encerrar o processo.
4. Confirme que não há transferência na fila nem sessão dosya ativa no cliente. Se ele ainda reconectar automaticamente, desative a sincronização em segundo plano desse site salvo ou remova-o da lista de inicialização do cliente.
5. Remova a senha `dos_…` salva no armazenamento privado de credenciais do cliente quando o acesso deste computador precisar terminar. Excluir a senha salva não invalida cópias da mesma chave de API guardadas em outros locais.
6. Para encerrar o acesso, abra **Perfil → Chaves de API**, selecione a chave dedicada e escolha **Revogar**. A confirmação é **Chave revogada**. O SFTP guarda logins bem-sucedidos em cache por até 60 segundos, mas a autorização da API tem caches separados. Após a invalidação se propagar, reconecte e tente uma operação inofensiva para verificar a recusa. 60 segundos não são um limite total de revogação.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Visão geral SFTP do dosya com as etapas visíveis Get API Key, Connect on port 2222 e Transfer usadas antes de encerrar a sessão do cliente." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Visão geral SFTP do dosya com as etapas visíveis Get API Key, Connect on port 2222 e Transfer usadas antes de encerrar a sessão do cliente. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Revogar a chave impede operações posteriores, mas não exclui arquivos já transferidos. Encerrar a sessão também não cancela uma alteração na nuvem que já retornou CLOSE de sucesso. Verifique o destino antes de decidir se precisa limpar algo.

Se a fila travar, preserve o nome da operação e a mensagem do servidor, com tamanho limitado. O dosya converte respostas 403 da API em **Permission denied**, respostas 404 da API em **No such file** e demais falhas em status 4. Textos com formato de chave são ocultados, e mensagens têm no máximo 180 caracteres.

## Resultado esperado

O cliente não tem identificador de arquivo ativo nem transferência na fila. Os bytes finais dos arquivos necessários foram verificados, e a sessão está fechada. Credenciais removidas localmente deixam de estar nesse dispositivo. Uma chave revogada é recusada numa nova conexão ou operação autenticada após a invalidação do cache se propagar.

## Guias relacionados

- [Conectar um cliente SFTP](/integrations/sftp-connect)
- [Resolver problemas de SFTP](/troubleshooting/sftp)
