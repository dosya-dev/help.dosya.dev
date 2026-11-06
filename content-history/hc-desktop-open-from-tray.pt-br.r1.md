---
{
  "articleId": "hc-desktop-open-from-tray",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra o dosya pela bandeja do sistema ou barra de menus",
  "summary": "Abra ou recrie a janela do dosya pela bandeja do sistema no Windows ou Linux ou pela barra de menus do macOS enquanto a sincronização segue ativa no processo em segundo plano.",
  "category": "desktop",
  "articleSlug": "desktop-open-from-tray",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em apps/desktop/src/main/tray.ts, apps/desktop/src/main/index.ts, apps/desktop/src/main/window-show.ts, apps/desktop/src/main/window-reclaim.ts e apps/desktop/src/main/window-reclaim.test.ts. Ambientes nativos de bandeja do sistema em produção não foram controlados.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "computador abrir pela bandeja do sistema",
    "navegação e notificações no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "55e7850db770091be3f89ba10ade9e5772cd91d5d258202b521c5150432502e5"
}
---
Fechar a janela do dosya normalmente a oculta, sem encerrar o app. O ícone na bandeja ou barra de menus pode exibi-la de novo e continua mostrando o estado da sincronização enquanto o processo da interface está oculto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram ler a dica de ferramenta da bandeja, escolher Open dosya, recriar a janela após sua liberação de memória aos cinco minutos e usar Quit dosya só para encerrar o processo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abra a janela do app em segundo plano pela bandeja após fechar ou liberar sua memória. Reserve Quit dosya para encerrar o processo. <a class="workflow-map-full" href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de começar**

- Procure o ícone **dosya** na bandeja do sistema no Windows/Linux ou na barra de menus do macOS.
- Se o ambiente Linux não exibir o ícone, abrir o dosya novamente pede à instância única em segundo plano que mostre ou recrie a janela oculta.

## Etapas

1. Confira a dica de ferramenta do ícone. Ela mostra **dosya** antes de haver status, ou `dosya - _sync summary_` quando o mecanismo de sincronização informa seu estado atual.
2. Clique uma vez no ícone da bandeja ou abra seu menu e selecione **Abrir dosya**. O Windows também aceita clique duplo.
3. Aguarde a janela principal aparecer e receber foco. Se o processo da interface oculto tiver sido encerrado para liberar memória após o prazo padrão de cinco minutos, o dosya cria outra janela em vez de restaurar o processo antigo.
4. Confirme a conta e o espaço de trabalho esperados após recriar a janela. As dimensões e a posição da janela são salvas. A autenticação e o mecanismo de sincronização do processo principal sobrevivem à ocultação e à liberação normais.
5. Confira os controles de sincronização da bandeja quando necessário: **Retomar sincronização** ou **Pausar sincronização**, **Sincronizar tudo agora** e **Abrir pasta de sincronização** aparecem quando há vinculações. **Enviar arquivo…** abre a página de envio.
6. Use **Sair do dosya** só para interromper o processo. Nas versões com bandeja compatível, fechar a janela visível deixa o app em segundo plano e não executa o fluxo para sair.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Visão geral do dosya no computador após reabrir a janela principal pela bandeja ou barra de menus." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Confirme que a janela recriada ou exibida volta ao espaço de trabalho desejado com sessão iniciada. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O dosya fica visível e atualiza o estado local da sincronização quando a janela é exibida. A sincronização em segundo plano pode ter continuado mesmo com o processo da interface encerrado após cinco minutos de janela oculta.

Se o ícone sumir após fechar a janela, abra o dosya de novo. No Windows e no Linux, o controle de instância única pede ao processo em segundo plano que exiba ou recrie a janela. O macOS usa seu fluxo normal de ativação.

## Guias relacionados

- [Use a bandeja do sistema no computador](/desktop/desktop-system-tray)
- [Busque atualizações no computador](/desktop/desktop-check-updates)
