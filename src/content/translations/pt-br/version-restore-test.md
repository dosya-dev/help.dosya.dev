---
{
  "articleId": "hc-version-restore-test",
  "locale": "pt-br",
  "revision": 1,
  "title": "Restaurar uma versão anterior com uma verificação de segurança",
  "summary": "Restaure bytes antigos em uma nova versão acrescentada ao histórico, confira permissões, bloqueios e versão Atual e preserve o trabalho necessário dentro dos limites de retenção.",
  "category": "files",
  "articleSlug": "version-restore-test",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts e apps/api/src/pages/api/files/[id]/versions/restore.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação. Verificação pontual do código-fonte em 2026-10-23: conferidas a restauração por acréscimo de versão em apps/api/src/pages/api/files/[id]/versions/restore.ts e a limpeza contínua por idade e quantidade em apps/api/src/pages/api/internal/files/trim-versions.ts. Promessas de recuperação limitadas à retenção real. Data da revisão original do artigo completo mantida. Nenhuma ação em produção.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "teste de restauração de versão",
    "operações no histórico de versões",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "285e9e48b1edcfc594b203ea0cd86019fa808fa6348cfaa45e41323398126ef9"
}
---
Restaurar uma versão não faz o histórico retroceder nem o apaga. O dosya verifica se o objeto antigo ainda existe, cria uma nova versão que aponta para esses bytes e marca a nova linha como Atual.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" alt="Mapa de quatro passos adaptado ao tema: ver prévia de linha antiga, escolher Restore, aguardar a mensagem e conferir uma nova versão Latest." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa mostra a restauração por acréscimo ao histórico, sem uma reversão destrutiva. <a class="workflow-map-full" href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Abra **Versões** e veja a prévia da revisão candidata. Anote o número, o tamanho, o horário e o conteúdo antes de torná-la atual.
2. Preserve o trabalho necessário da versão Atual antes de restaurar. Uma restauração concluída muda o conteúdo atual. Bytes anteriores só podem ser recuperados enquanto forem mantidos dentro do prazo do plano e do limite de quantidade de versões do espaço de trabalho.
3. Confira as condições: é preciso ter `upload_files`. O arquivo não pode ter nenhum modo de bloqueio próprio, estar oculto para você, fora do seu alcance de pastas ou em um backup bloqueado do WordPress.
4. Escolha **Restaurar** na linha antiga. O botão fica desativado durante a requisição. Em caso de sucesso, a interface informa **Restaurado — Restaurado para a versão N.**
5. Aguarde a lista de Versões recarregar. Os bytes restaurados aparecem no topo, em uma linha com um novo número, marcada como **Atual**. Confira se as linhas antigas ainda necessárias continuam disponíveis. A retenção e os limites de quantidade de versões continuam valendo.
6. Reabra ou atualize a prévia e teste o arquivo. Compare o tamanho e o conteúdo com a revisão de origem. Depois, mantenha o resultado ou restaure outra versão mais adiante no histórico se a validação falhar.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Detalhes Versions com controles Restore em v2 e v1 abaixo de uma linha v3 Latest." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>O controle Restore de uma linha antiga cria outra versão no topo. Ele não muda o rótulo da própria linha antiga para Latest. <a href="/screenshots/file-versions-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Mensagens exatas de erro.** A API pode retornar `Cannot restore versions on a locked file`, `You don't have permission to modify files`, `Version not found` ou `Version data no longer exists in storage`. Restaurar também altera o tamanho atual e os metadados de modificação e emite uma atividade/notificação de versão restaurada.

## Resultado esperado

Uma nova versão, com número maior que os anteriores, torna-se Atual e fornece os bytes antigos escolhidos. Restaurar cria uma nova linha, sem retroceder o histórico. Só é possível voltar a uma versão anterior enquanto ela ainda for mantida.

## Guias relacionados

- [Entender o painel de detalhes de Versões](/files/version-history)
- [Conferir os detalhes do arquivo após a restauração](/files/file-details)
