---
{
  "articleId": "hc-desktop-sync-local-disk-space",
  "locale": "pt-br",
  "revision": 1,
  "title": "Recupere a sincronização com pouco espaço no disco local",
  "summary": "Recupere um download bloqueado por pouco espaço em disco. Reserve espaço para o download mais a margem de 256 MiB do dosya, tente a transferência novamente e confira o arquivo local final.",
  "category": "desktop",
  "articleSlug": "desktop-sync-local-disk-space",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código verificado localmente em 2026-10-15 em apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/remote-client.ts e apps/desktop/src/renderer/pages/SyncPage.tsx. A recuperação de pouco espaço não foi repetida em produção.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "computador sincronização espaço no disco local",
    "computador detalhes de falha de sincronização",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 6,
  "sourceHash": "9bc1c8383f32bd0a156f5e470c9a16706a07f423cfe93f73e3704df6b0caab28"
}
---
O dosya confere o espaço livre antes de baixar. O volume de destino precisa comportar o download mais a margem de segurança de 256 MiB. Um lote exige espaço para a soma dos downloads planejados antes de começar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para recuperar com pouco disco: anotar o espaço exigido, pausar o par, excluir dados ou mover para outro volume e conferir o arquivo baixado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O espaço exigido exibido já inclui a margem de 256 MiB do dosya. Exclua dados do volume de destino ou mova-os para outro volume antes de conferir o download. <a class="workflow-map-full" href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Encontre a vinculação ou o arquivo afetado em **Sincronização**. A mensagem exata da verificação prévia é **Pouco espaço em disco: {freeMB} MB livres; precisa de cerca de {needMB} MB. Libere espaço para continuar a sincronização.** Essa proteção vale para downloads. Uma ação só de envio não precisa de cópia local no destino.

O download grava dados retomáveis num arquivo temporário na mesma pasta, com nome terminado em `.dosya-sync-tmp`, e um arquivo auxiliar de retomada `.meta`. Depois, renomeia o arquivo completo para o destino final. O dosya limpa entradas temporárias abandonadas ao iniciar a vinculação, mas o arquivo final e o trabalho temporário ainda precisam de espaço no mesmo volume de destino.

## Etapas

1. Anote o caminho da sincronização, o tamanho do download, os megabytes livres informados e os megabytes aproximados exigidos no erro do app.
2. Pause a vinculação afetada para novas alterações na nuvem não acrescentarem mais downloads enquanto você libera espaço.
3. Exclua dados descartáveis do volume de destino ou mova-os para outro volume. Deixe pelo menos o espaço informado, que inclui a margem de 256 MiB do dosya.
4. Se não puder ampliar o volume, escolha **Remover** na vinculação e acrescente uma pasta na nuvem menor ou exclusões mais restritivas. **Remover** não exclui arquivos locais ou na nuvem.
5. Retome a vinculação e selecione seu único controle **Repetir** para tentar novamente cada erro listado. Use **Sincronizar** se a vinculação não tiver lista retida de arquivos com falha.
6. Confira se o arquivo no caminho local final abre, tem o mesmo tamanho do arquivo na nuvem e não é mais representado só por dados temporários.

Em alguns sistemas de arquivos de rede, o sistema operacional não informa os bytes livres. O dosya não aplica a proteção de espaço em disco, e a gravação ainda pode falhar depois com a mensagem do sistema de arquivos subjacente.

## Resultado esperado

O download termina após o destino ter espaço suficiente para a operação. O arquivo visível substitui o estado temporário do download, abre normalmente e o problema de pouco espaço desaparece.

Se o espaço cair de novo durante um lote, pause a vinculação e libere mais que o mínimo. Limpar o erro repetidamente sem reservar capacidade pode deixar os downloads restantes bloqueados.

## Guias relacionados

- [Diagnostique problemas de sincronização](/desktop/sync-issues)
- [Resolva conflitos](/desktop/sync-conflicts)
