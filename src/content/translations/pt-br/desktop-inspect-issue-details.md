---
{
  "articleId": "hc-desktop-inspect-issue-details",
  "locale": "pt-br",
  "revision": 1,
  "title": "Examine um problema de sincronização com segurança",
  "summary": "Leia erros das vinculações de pastas, perda de permissão do macOS, avisos de conflito e registros de falhas por arquivo sem expor conteúdo ou credenciais.",
  "category": "desktop",
  "articleSlug": "desktop-inspect-issue-details",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/status-assembly.ts, apps/desktop/src/main/sync/status-assembly.test.ts e apps/desktop/src/renderer/lib/report-problem-store.ts. Nenhum par de sincronização em produção foi submetido a nova tentativa ou limpo.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "computador examinar detalhes do problema",
    "computador diagnóstico e detalhes de recuperação",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "db8ef50c9ffc811e28669ff85c6dc4fd48c6544229b2d9e5cbfc0c8f54d47f24"
}
---
A sincronização no computador oferece evidências em dois locais. **Problemas** mostra erros da vinculação de pastas, perda de permissão, avisos e conflitos pendentes. Em **Visão geral**, expanda o registro de falhas por arquivo pelo indicador `N files not synced`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram um cartão de par em Issues, a nova escolha de uma pasta no macOS, a expansão de files not synced e nova tentativa só após corrigir a causa indicada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use a área exata do erro e o rótulo de nova tentativa. Cartões de pares, recuperação de permissão e registro de falhas têm controles diferentes. <a class="workflow-map-full" href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de começar**

- Selecione o espaço de trabalho ao qual pertence a vinculação de pastas e abra **Sincronização**.
- Evite copiar conteúdo de arquivos ou credenciais. Caminhos e nomes de arquivos também podem ser privados. Compartilhe só o necessário para o suporte.

## Etapas

1. Abra **Problemas** e localize a pasta remota afetada. O cartão de erro da vinculação mostra o nome da pasta, a mensagem exata do erro, o caminho local, **Repetir** e **Relatório**. Não há um painel separado de detalhes.
2. Para `macOS needs permission to this folder again.`, escolha **Reescolher pasta**. Esse estado da Mac App Store exige renovar a autorização de acesso à pasta no ambiente com isolamento de segurança e, por isso, não oferece **Repetir**.
3. Leia os avisos não fatais antes de agir. Um aviso de cópia de conflito oferece **Mostrar as duas versões**. Monitoramento degradado, arquivos ignorados ou exclusões retidas descrevem condições que uma tentativa comum não resolve.
4. Volte a **Visão geral** quando a linha mostrar `N files not synced` e expanda esse indicador. A contagem real continua visível mesmo quando o app lista só as 200 tentativas mais recentes.
5. Para cada arquivo listado, registre o caminho, a mensagem, a dica de ferramenta com data e hora e o rótulo **nova tentativa** ou **Não tentará**. Eles distinguem tentativas transitórias de entradas que o mecanismo parou de repetir automaticamente.
6. Após corrigir a causa indicada, use **Repetir** para tentar novamente todos os arquivos com falha na vinculação, inclusive os que têm falhas permanentes e os não exibidos. **Limpar** só dispensa o registro de falhas. Verificações posteriores podem tentar esses arquivos novamente.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Área de atividade e status de Sync no computador, junto de Issues, para relacionar um erro visível ao horário em que ocorreu." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Relacione o erro exato do par selecionado à atividade de sincronização próxima, sem incluir dados privados dos arquivos no relato. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

As evidências distinguem falhas de toda a vinculação, perda de autorização de acesso do macOS, conflitos, avisos e falhas por arquivo. **Relatório** abre o formulário de problema com a mensagem de erro da vinculação já preenchida.

Uma nova tentativa bem-sucedida mantém as linhas na lista até seus arquivos serem sincronizados. Se a vinculação continuar em **Erro**, preserve a mensagem exata e envie um relato, em vez de supor causas genéricas de permissão ou armazenamento.

## Guias relacionados

- [Diagnostique a sincronização no computador](/desktop/sync-issues)
- [Crie um relato de problema no computador](/desktop/desktop-problem-report)
