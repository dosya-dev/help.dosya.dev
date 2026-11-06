---
{
  "articleId": "hc-desktop-launch-login",
  "locale": "pt-br",
  "revision": 1,
  "title": "Inicie o dosya automaticamente ao entrar no sistema",
  "summary": "Ative a inicialização do dosya ao entrar no sistema, confira a abertura oculta no macOS ou no Windows e deixe as vinculações de sincronização prontas sem reabrir o app manualmente.",
  "category": "desktop",
  "articleSlug": "desktop-launch-login",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Rótulo da configuração e registro do item de inicialização revisados em `apps/desktop/src/renderer/pages/SyncPage.tsx`, `main/ipc.ts` e `main/window-show.ts` em 2026-10-14. A inicialização em produção continua sem teste.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "computador iniciar ao entrar no sistema",
    "ciclo de uso do app para computador",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "c57b16ce234b0f25f132364e4d4ecd3a1653c7035cc7d4bdbf2a9f018e560bb2"
}
---
Ative **Abrir ao iniciar** para que este computador inicie o dosya automaticamente após o usuário entrar no sistema operacional. No macOS e no Windows, a abertura automática é oculta de propósito para iniciar a sincronização sem pôr a janela principal à frente de outros apps.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" alt="Mapa do fluxo de trabalho no computador para ativar Launch at login e confirmar a abertura oculta do dosya após entrar de novo no sistema." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Ative o item de inicialização do sistema em Settings do dosya, teste entrar no sistema uma vez e confira Sync Overview. <a class="workflow-map-full" href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Antes de começar

- Entre no app para computador do dosya e confirme que as vinculações atuais de sincronização são as que este computador deve executar.
- Use a conta do sistema operacional que precisa do item de inicialização. A configuração vale por usuário do computador, não por espaço de trabalho do dosya.
- A versão da Mac App Store exige macOS 13 ou posterior. Versões de download direto para macOS e versões fora da loja da Apple usam o auxiliar de inicialização comum.
- Salve o trabalho aberto antes de sair do sistema para testar. É recomendável pausar a sincronização antes se os arquivos estiverem mudando.

## Etapas

1. Abra **Sincronização** na barra lateral, selecione **Configurações** e role até **App para computador**.
2. Ative **Abrir ao iniciar**. A descrição abaixo diz **Iniciar o dosya ao entrar**. O controle é aplicado imediatamente. O botão separado **Salvar configurações** controla valores da sincronização, como transferências simultâneas, e não precisa ser pressionado para registrar a inicialização.
3. Saia de **Configurações** e reabra a página. Confirme que o controle continua ativo. O app consulta o estado no sistema operacional. Se estiver desativado, o registro não foi aplicado.
4. Saia da sessão atual do sistema operacional e entre de novo. No macOS e no Windows, não espere que a janela principal abra: o item de inicialização abre o app oculto.
5. Abra o dosya pelo ícone da bandeja ou da barra de menus. Acesse **Sincronização → Visão geral** e confirme o estado esperado de cada vinculação. **Em dia**, **Sincronizando**, **Pausado**, **Offline**, **Aguardando**, **Precisa de atenção** e **Precisa de permissão** são resultados distintos. Iniciar automaticamente não contorna uma pausa ou erro.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Espaço de trabalho do dosya no computador após iniciar ao entrar no sistema, com a navegação para Sync Overview e o status das vinculações." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Abra o app oculto em segundo plano após entrar no sistema e confira o espaço de trabalho desejado antes de confiar na sincronização automática. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

O dosya inicia uma vez após você entrar no sistema operacional. No macOS ou no Windows, fica na bandeja ou barra de menus até você abri-lo. As vinculações existentes e ativas ficam disponíveis ao mecanismo de sincronização, conforme o modo, as permissões, a preferência de bateria, a rede e as pausas salvas. Ativar a inicialização não cria uma vinculação nem move arquivos por si só.

Desativar **Abrir ao iniciar** depois só muda a inicialização do app nas próximas entradas no sistema. Não encerra o processo atual, não desativa vinculações salvas, não revoga a sessão do dosya e não remove conteúdo local ou na nuvem.

## Solução de problemas

**Abrir ao iniciar não aparece.** A versão da Mac App Store não pode registrar o serviço necessário no macOS 12, então oculta o controle. Atualize o computador para macOS 13 ou mais recente ou abra o dosya manualmente após entrar no sistema.

**O controle não continua ativo.** O sistema operacional não informou o item de inicialização como ativo. Confira as configurações de itens de inicialização ou apps de início e a política do dispositivo. Repita a ação no app.

**A sincronização continuou pausada após iniciar.** Uma pausa global manual persiste. Use **Retomar tudo**. Pausas programadas de 30 minutos, 1 hora, 4 horas ou 8 horas terminam no prazo salvo. Iniciar o app não as cancela.

**O app abre à frente após entrar no sistema.** Nos fluxos compatíveis do macOS e do Windows, a inicialização envia um sinal para abrir o app oculto. Confirme que o dosya foi aberto pelo item de inicialização registrado, não por outro atalho ou iniciador.

## Guias relacionados

- [Instale o app para computador](/desktop/install-and-sign-in)
- [Diagnostique a sincronização no computador](/desktop/sync-issues)
