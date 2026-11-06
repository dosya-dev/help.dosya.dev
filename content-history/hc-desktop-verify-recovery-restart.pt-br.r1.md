---
{
  "articleId": "hc-desktop-verify-recovery-restart",
  "locale": "pt-br",
  "revision": 1,
  "title": "Verifique a recuperação no computador após reiniciar",
  "summary": "Após reiniciar o dosya, aguarde a retomada da fila salva, confira Atividade e Problemas e verifique um resultado na nuvem ou registre o erro repetido.",
  "category": "desktop",
  "articleSlug": "desktop-verify-recovery-restart",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-15: apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/index-db.ts, apps/desktop/src/main/sync/ops-queue.test.ts, apps/desktop/src/main/sync/restart-policy.ts, apps/desktop/src/main/sync/remote-client.ts e apps/desktop/src/renderer/pages/SyncPage.tsx. Não foi forçada recuperação em produção.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "computador verificar recuperação após reiniciar",
    "detalhes de diagnóstico e recuperação no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a0665dc1efd8a833f600c23956b87577d2c26d8e94d1866205992db35feb377"
}
---
O dosya salva operações de sincronização não concluídas em SQLite. Após reiniciar, operações marcadas em execução voltam a pendentes e podem ser retomadas. Aguarde o processamento dessa fila antes de tentar um arquivo manualmente de novo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas para recuperar após reiniciar: registre trabalho pendente, reinicie o dosya, deixe as operações salvas retomarem e verifique um resultado ou registre seu erro repetido." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use Activity, Issues e um resultado concreto na nuvem para distinguir a recuperação bem-sucedida após reiniciar de uma falha estável e reproduzível. <a class="workflow-map-full" href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Registre a vinculação afetada, o caminho, o status, a data, a hora e o erro, sem dados secretos. Evite editar o mesmo arquivo local ao reiniciar. Uma alteração manual duplicada pode dificultar saber se a operação salva foi recuperada.

## Etapas

1. Em **Sincronização**, registre a entrada atual de **Atividade** e qualquer linha em **N arquivos não sincronizados** antes de fechar o dosya.
2. Reinicie o app uma vez, reabra Sincronização e procure **Retomando N operações...** antes de agir novamente.
3. Aguarde a fila de sincronização e as consultas de status dos envios em várias partes. Não crie um envio duplicado para o mesmo caminho.
4. Se restarem linhas, leia cada estado **nova tentativa** ou **Não tentará**, corrija as causas e use o único controle **Repetir** da vinculação para tentar novamente todos os itens com erro listados.
5. Use **Sincronizar** quando a vinculação precisar de uma nova varredura, em vez de repetir uma falha registrada.
6. Confira o caminho na nuvem, a versão e o tamanho do arquivo ou registre o mesmo erro repetido com sua nova data e hora.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Referência de “Verificar a recuperação no computador após reiniciar”: atividade de sincronização verificada do dosya mostrando estados de transferência." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Referência de “Verificar a recuperação no computador após reiniciar”: atividade de sincronização verificada do dosya mostrando estados de transferência. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Registros de operações concluídas ficam por sete dias. A limpeza desses registros não remove trabalho com falha ou pendente. Envios em várias partes podem consultar o status remoto e continuar o envio das partes ausentes, sem reiniciar o arquivo inteiro às cegas.

Se o processo da interface não alcançar o mecanismo de sincronização, aparecem **Falha ao ler status da sincronização**, o botão **Tentar novamente** e a mensagem **Não foi possível acessar o mecanismo de sincronização. Reinicie o dosya.** O mecanismo reinicia imediatamente após a primeira queda, aguarda um segundo após a segunda em 60 segundos e para após a terceira. Funcionar bem por 60 segundos reinicia essa sequência.

## Resultado esperado

A operação salva termina e o resultado na nuvem corresponde ao arquivo desejado, ou o mesmo erro específico retorna com evidências suficientes para diagnóstico. Um problema que some sem resultado correspondente na nuvem não comprova sucesso.

Se o mecanismo tiver parado após quedas repetidas, reinicie o app e preserve as evidências registradas para relatar o problema, em vez de acionar **Repetir** continuamente.

## Guias relacionados

- [Resolva problemas de sincronização no computador](/desktop/sync-issues)
- [Crie um relato de problema no computador](/desktop/desktop-problem-report)
