---
{
  "articleId": "hc-desktop-restart-safely",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reinicie o app para computador com segurança",
  "summary": "Saia do dosya pelo fluxo normal e reabra-o para manter o estado da sincronização, recolocar operações interrompidas na fila e remover arquivos recebidos parcialmente.",
  "category": "desktop",
  "articleSlug": "desktop-restart-safely",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com base em apps/desktop/src/main/index.ts, apps/desktop/src/main/quit-state.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/lan-receive.ts e apps/desktop/src/main/vault-save.ts. Nenhum processo de cliente em produção foi reiniciado.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "computador reiniciar com segurança",
    "detalhes do ciclo de uso do app para computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "52fc8499bd8b636c3bac2970c1ad74fe391addeaad5d712835b020fd8904ec80"
}
---
Fechar a janela normalmente oculta o dosya na bandeja. Para reiniciar de fato, use **Sair do dosya** ou o comando de sair do aplicativo. Esse fluxo dá ao mecanismo de sincronização e às gravações de recebimento um prazo limitado para limpeza.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram registrar o estado atual da sincronização, escolher Quit dosya, aguardar a limpeza de cinco segundos e verificar operações recolocadas na fila após reabrir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use o fluxo explícito para sair, aguarde a limpeza com prazo limitado e confirme que o trabalho em execução abandonado voltou a ficar pendente. <a class="workflow-map-full" href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de começar**

- Salve o trabalho em outros editores. O dosya não pode preservar alterações não salvas de outro aplicativo.
- Anote o status da vinculação afetada e qualquer contagem `N files not synced` para comparar após reabrir.

## Etapas

1. Confira **Sincronização → Visão geral** e anote transferências ativas, estados das vinculações e contagens de erros por arquivo. Você pode pausar, mas isso não é necessário para que o mecanismo grave as alterações à medida que ocorrem.
2. Abra o menu da bandeja ou da barra de menus e escolha **Sair do dosya**, ou use o comando de sair do aplicativo no sistema operacional. Fechar a janela não comprova que o processo terminou.
3. Aguarde até cinco segundos para o encerramento. O dosya para o monitoramento e as consultas periódicas, libera o acesso às pastas e interrompe recebimentos LAN e gravações de texto em claro do Vault antes de concluir a saída com prazo limitado.
4. Abra o dosya de novo e entre se a sessão não for mais válida. O mecanismo de sincronização não inicia sem sessão. Mudar de conta remove vinculações antigas para impedir exposição de dados entre contas.
5. Volte a **Sincronização → Visão geral**. Operações no banco de dados deixadas como `running` pelo processo encerrado voltam a pendentes ao iniciar. Vinculações ativas retomam a sincronização, exceto se a sincronização estiver pausada globalmente.
6. Confira o estado anterior da vinculação e o registro de erros. Os arquivos de destino de operações LAN ou Vault interrompidas não devem ficar parcialmente gravados com aparência de completos. Repita a operação de origem que ainda precise entregar os dados.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Visão geral do dosya no computador após sair completamente e reabrir, para confirmar a sessão e o contexto retomado da sincronização." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Após reabrir, compare conta, espaço de trabalho, status da vinculação e trabalho pendente aos valores registrados antes de sair. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Alterações de sincronização concluídas continuam registradas porque o mecanismo as grava à medida que ocorrem. Operações interrompidas da fila retomam do estado pendente, sem depender de um salvamento ao encerrar o processo.

Se a janela do dosya só ficar oculta na bandeja, escolha **Sair do dosya** de novo. Um encerramento forçado pelo sistema operacional pode ignorar a limpeza normal de cinco segundos. Ainda assim, a próxima inicialização recoloca na fila operações do banco deixadas em execução.

## Guias relacionados

- [Instale e entre no app para computador](/desktop/install-and-sign-in)
- [Busque atualizações do app para computador](/desktop/desktop-check-updates)
