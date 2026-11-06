---
{
  "articleId": "hc-desktop-read-activity-row",
  "locale": "pt-br",
  "revision": 1,
  "title": "Leia uma linha de atividade de sincronização no computador",
  "summary": "Leia datas e horas, nomes das vinculações de pastas, mensagens originais e tempo decorrido em Atividade. Veja o progresso estruturado das transferências em outra área.",
  "category": "desktop",
  "articleSlug": "desktop-read-activity-row",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/index.ts e apps/desktop/src/main/sync/types.ts. Não foram lidos registros de sincronização em produção nem dados dos espaços de trabalho de clientes.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "computador ler linha de atividade",
    "computador diagnóstico e detalhes de recuperação",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "4a0dd593a887fb07377f05d01e21ca11e99237924715bd18b0980ca7fccb5587"
}
---
A linha em **Sincronização → Atividade** é uma mensagem do mecanismo com data e hora, não um comprovante estruturado de transferência. Direção do arquivo, progresso em bytes, porcentagem e tempo restante estimado aparecem à parte em **Visão geral** na transferência ativa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram Activity vazia, data e hora local do registro, coluna de pasta remota ou ID do par e campos mais completos de transferência ao vivo em Overview." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Leia **Atividade** para ver horário do registro e identidade do par. Use **Visão geral** para direção, bytes, velocidade ou tempo restante estimado. <a class="workflow-map-full" href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de começar**

- Abra **Sincronização** e identifique a vinculação de pastas ou a pasta remota envolvida.
- **Atividade** recebe a lista global de registros recentes. Trocar de espaço de trabalho não prova que toda linha visível pertence ao espaço de trabalho selecionado.

## Etapas

1. Selecione **Atividade**. Sem entradas, a página mostra **Sem atividade de sincronização** e **A atividade aparecerá aqui quando a sincronização começar.**
2. Leia a primeira coluna como horário local com horas, minutos e segundos. Ela marca quando o mecanismo acrescentou a mensagem, não um comprovante de conclusão do servidor.
3. A segunda coluna traz o nome da pasta remota. Se o ID da vinculação no registro não corresponder a nenhuma vinculação da lista atual, o dosya mostra os oito primeiros caracteres do ID.
4. Leia o restante como a mensagem original do mecanismo. Interprete exatamente o que diz. A linha não tem campos separados de direção, progresso ou estado final.
5. Use o cabeçalho ao vivo acima do registro para as vinculações em sincronização. Ele mostra a pasta remota, `statusText` ou **Sincronizando…** e um relógio de tempo decorrido atualizado a cada segundo.
6. Vá a **Visão geral** para ver ícones de envio e download ativos, nomes de arquivos, bytes transferidos, contagens de arquivos, porcentagem, contexto de velocidade e tempo restante estimado. Aparecem no máximo cinco linhas de transferências ativas antes de uma linha `+N more transferring...`.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Interface verificada de Sync Activity no computador com colunas de data e hora, identificador da pasta e mensagem." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Cada linha visível do registro tem horário, rótulo do par e mensagem do mecanismo. As métricas de transferência ficam em outro local. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A leitura correta associa o horário e a mensagem original a uma vinculação, sem inventar campos estruturados. O mecanismo mantém até 200 entradas de registro, mas cada resposta de status expõe as 50 mais recentes.

Se o progresso parecer parado, compare o cabeçalho ao vivo e o status em **Visão geral** antes de relatar. **Atividade** pode ficar sem mensagens numa fase longa, mesmo com o relógio atualizado a cada segundo confirmando que a vinculação continua ativa.

## Guias relacionados

- [Diagnostique a sincronização no computador](/desktop/sync-issues)
- [Crie um relato de problema no computador](/desktop/desktop-problem-report)
