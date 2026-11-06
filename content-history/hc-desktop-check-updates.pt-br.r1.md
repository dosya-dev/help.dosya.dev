---
{
  "articleId": "hc-desktop-check-updates",
  "locale": "pt-br",
  "revision": 1,
  "title": "Busque atualizações do app para computador",
  "summary": "Busque atualizações para uma versão de download direto, acompanhe cada etapa do download e instale com segurança no Windows, macOS ou Linux sem perder trabalho.",
  "category": "desktop",
  "articleSlug": "desktop-check-updates",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/updater.ts, apps/desktop/src/main/update-install.ts e apps/desktop/src/main/update-install.test.ts. Foram inspecionados controles e status atuais, confirmação para sair com edições não salvas, exibição manual do AppImage Linux, buscas ao iniciar e a cada quatro horas e proteção contra ciclos de falhas ao iniciar. Canais de atualização e instaladores de produção não foram acionados. Nenhuma ação em produção foi realizada.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "computador buscar atualizações",
    "ciclo de uso do app para computador",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 8,
  "sourceHash": "bca5e253f1b46da2512843e88eb7b1432ea507c076f5ac2472d9520e3b9b77ab"
}
---
Uma versão do dosya de download direto consulta o canal de atualizações automaticamente e quando solicitado. Inicie uma busca manual em **Perfil → Sobre**. Versões de lojas ocultam os controles do atualizador direto e são atualizadas pela loja.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho da atualização do app para computador de download direto: de Check for updates ao download, reinício e verificação da versão." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Acompanhe o status da atualização em tempo real e instale só após as transferências ativas chegarem a um ponto seguro. <a class="workflow-map-full" href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Abra **Perfil → Sobre**. Confirme o nome do app e a **Versão {version}** atual antes de buscar atualizações.
- Salve o trabalho dos editores e aguarde até que os envios, downloads e alterações de sincronização se estabilizem antes de reiniciar. Você pode atualizar com uma sessão iniciada em qualquer plano, sem precisar de uma função no espaço de trabalho.
- O procedimento se aplica a versões de download direto no Windows, macOS e Linux. Versões de lojas ocultam os controles de atualização do app. Veja o guia de canais para Microsoft Store, Mac App Store ou Snap.
- Mantenha o acesso de rede a **api.dosya.dev**. O app empacotado agenda uma busca 5 segundos após cada inicialização. Fora da proteção contra ciclos de falhas ao iniciar, também busca a cada 4 horas enquanto está aberto.

## Etapas

1. Em **Perfil → Sobre**, selecione **Verificar atualizações**. O status muda para **Verificando...**.
2. Se houver atualização, o status mostra **Baixando {percent}%**. Aguarde o download terminar.
3. No Windows ou macOS, confirme que salvou o trabalho dos editores, selecione **Instalar e reiniciar** e siga a confirmação de trabalho não salvo. Ao iniciar a instalação, aparece **Instalando a versão {version}. O dosya será reaberto em instantes.** O app fecha, instala e reabre.
4. Na versão AppImage para Linux, selecione **Mostrar arquivo baixado**. O status explica que a versão baixada exige instalação manual. Substitua o AppImage ativo, mantenha sua permissão de execução e abra o substituto.
5. Após reabrir, volte a **Perfil → Sobre** e confirme que **Versão {version}** indica a versão desejada. Confira se as vinculações de sincronização voltaram ao estado esperado.
6. Se o status disser **Você está usando a versão mais recente**, não é preciso reiniciar. Se mostrar **Erro ao atualizar: {message}**, anote a mensagem antes de tentar novamente.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Espaço de trabalho do dosya no computador após reabrir, para conferir a versão instalada e o contexto retomado da sincronização." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Após instalar, reabra o mesmo espaço de trabalho e confira a versão do app e o funcionamento da sincronização. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Status, prazos e proteções

Em **Perfil → Sobre**, o controle pode mostrar **Verificar atualizações**, **Verificando...**, **Baixando {percent}%** ou **Instalar e reiniciar**. A área de status informa **A versão {version} está pronta para instalar**, **Você está usando a versão mais recente** ou **Erro ao atualizar: {message}**. No Linux, mostra **Mostrar arquivo baixado** e explica que a instalação é manual. A página não lista o histórico de versões.

Antes de reiniciar no Windows ou macOS, o app verifica edições não salvas. A confirmação oferece **Continuar editando** ou **Sair mesmo assim**. Escolha **Continuar editando** e salve antes de tentar de novo. Se uma janela ainda impedir a instalação, um temporizador de segurança de 15 segundos pode forçar seu fechamento. No Linux, o AppImage baixado é exibido para substituição manual, sem usar esse instalador com reinício.

A proteção contra ciclos de falhas ao iniciar examina inicializações recentes. Se três registros anteriores ainda estiverem na janela de 30 segundos, a próxima inicialização desativa o download e a instalação automáticos e suspende só a busca recorrente a cada quatro horas. A busca agendada cinco segundos após iniciar ainda ocorre. Se o app funcionar de modo estável por 60 segundos, o registro é limpo. Diagnostique manualmente em vez de reabrir repetidamente uma versão com falha.

## Solução de problemas

- **Erro ao atualizar: {message}** inclui o erro do atualizador. Confirme o acesso de rede ao canal de atualizações, registre a mensagem e tente mais uma vez.
- Se **Instalar e reiniciar** não aparecer, aguarde o status de pronto. Versões de lojas ocultam os controles de atualização direta.
- No Linux, escolha **Mostrar arquivo baixado**, substitua o AppImage ativo, mantenha a permissão de execução e abra o novo arquivo antes de excluir o anterior.
- Para informações sobre versões, use **Notas da versão** para abrir dosya.dev/changelog.

## Resultado esperado

Uma versão de download direto informa **Você está usando a versão mais recente** ou baixa a atualização para a plataforma instalada. Windows e macOS instalam e reabrem na nova versão. O Linux exibe o AppImage para substituição manual. **Perfil → Sobre** permite a conferência final da versão.

## Guias relacionados

- [Instale o app para computador](/desktop/install-and-sign-in)
- [Diagnostique a sincronização no computador](/desktop/sync-issues)
