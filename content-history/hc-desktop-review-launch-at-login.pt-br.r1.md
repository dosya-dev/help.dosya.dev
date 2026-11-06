---
{
  "articleId": "hc-desktop-review-launch-at-login",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revise a inicialização ao entrar no sistema",
  "summary": "Confira o estado salvo de inicialização do dosya nas versões compatíveis, teste uma entrada no sistema e diagnostique uma configuração ausente ou recusada.",
  "category": "desktop",
  "articleSlug": "desktop-review-launch-at-login",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Compatibilidade de inicialização e leitura do estado aplicado revisadas em `apps/desktop/src/main/login-item.ts`, `ipc.ts`, `window-show.ts` e seus testes em 2026-10-14. Nenhum ciclo de entrada no sistema foi executado em produção.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "computador revisar inicialização ao entrar no sistema",
    "detalhes do ciclo de uso do app para computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "21108d4aa1eddff11edddbfa541c56f4546f707149419af700cc349949ada9cf"
}
---
Confira **Abrir ao iniciar** se o dosya iniciar inesperadamente, não iniciar ou parecer ignorar o controle salvo. A preferência pertence à conta do usuário do sistema operacional. Não depende do espaço de trabalho ativo do dosya, da assinatura nem da função no espaço de trabalho.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de revisão: leia Launch at login, teste uma entrada no sistema operacional e compare o resultado aplicado." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Confira o controle, a distribuição e o resultado da inicialização em um único teste controlado de entrada no sistema antes de mudar outras configurações do app. <a href="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Antes de começar

- Abra **Sincronização → Configurações** e localize a seção **App para computador**.
- Registre a distribuição instalada e a versão do sistema operacional. A versão da Mac App Store oferece o controle no macOS 13 ou posterior. Ele fica oculto no macOS 12 e quando essa versão do app não consegue ler uma versão compatível do sistema.
- Conclua ou pause transferências importantes antes de sair do sistema, pois isso interrompe o trabalho em andamento.
- Feche janelas duplicadas do dosya e confira se outro item de inicialização criado manualmente no sistema também abre o app.

## Etapas

1. Leia **Abrir ao iniciar** e a descrição **Iniciar o dosya ao entrar**. O controle exibido vem do estado do item de inicialização aplicado pelo sistema operacional, não só de um arquivo local de preferências.
2. Alterne a configuração uma vez, aguarde o controle estabilizar, saia da página e reabra **Configurações**. O app pede ao sistema para atualizar o item de inicialização e consulta o estado aplicado. Se o sistema recusar o registro, o controle pode continuar desativado.
3. Teste saindo da sessão e entrando novamente no sistema operacional uma vez. Sair e reabrir o dosya não testa o item de inicialização.
4. No macOS ou no Windows, aguarde alguns segundos para o app em segundo plano iniciar e abra-o pelo ícone da bandeja ou da barra de menus. Essa abertura é oculta de propósito: o macOS informa `wasOpenedAsHidden`, e o Windows registra o argumento `--hidden`. A janela principal não deve tomar o foco.
5. No Linux e nas distribuições fora da loja da Apple, o registro usa o auxiliar comum do Electron. A detecção explícita de abertura oculta está implementada para macOS e Windows. No Linux, verifique se o dosya inicia, sem presumir o mesmo comportamento de bandeja.
6. Volte a **Sincronização → Configurações**. Confirme que o controle ainda corresponde ao resultado desejado e confira as vinculações esperadas em **Visão geral**.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Visão geral do dosya no computador após teste de abertura ao entrar no sistema: app e espaço de trabalho da sincronização carregados." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Após entrar no sistema operacional, abra o app em segundo plano e confirme o espaço de trabalho e os estados das vinculações esperados. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

Com o controle ativado em uma versão compatível, o dosya se registra uma vez para a conta atual do sistema e abre na próxima entrada no sistema. No macOS ou no Windows, fica oculto até você abri-lo pela bandeja ou pela barra de menus. Desativar o controle remove a solicitação de abertura automática. Isso não faz você sair da conta do dosya, não remove vinculações de sincronização e não exclui arquivos.

## Solução de problemas

**O controle não aparece.** A versão da Mac App Store com isolamento de segurança o oculta no macOS 12 ou quando não consegue ler a versão do sistema. Atualize o macOS para 13 ou posterior ou abra o dosya manualmente. Permissões do espaço de trabalho não farão o controle aparecer.

**O controle volta a ficar desativado.** O app informa o estado aceito pelo sistema operacional. Confira os controles de itens de inicialização e a política de segurança do sistema. Tente mais uma vez. Não é preciso reinstalar antes de descartar uma recusa do sistema.

**Duas cópias parecem iniciar.** Remova atalhos separados, tarefas agendadas ou itens de inicialização adicionados manualmente. Mantenha só o registro pelo controle do app. A consulta no Windows também reconhece um registro antigo de inicialização do executável, o que pode explicar uma configuração anterior.

**O dosya iniciou sem janela no macOS ou Windows.** Esse é o estado oculto esperado da abertura automática ao entrar no sistema. Use o ícone da bandeja ou da barra de menus e confira erros em **Sincronização → Visão geral**.

## Guias relacionados

- [Instale e entre no app para computador](/desktop/install-and-sign-in)
- [Busque atualizações do app para computador](/desktop/desktop-check-updates)
