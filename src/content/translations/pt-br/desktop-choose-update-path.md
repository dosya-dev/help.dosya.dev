---
{
  "articleId": "hc-desktop-choose-update-path",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolha como atualizar o app para computador",
  "summary": "Use o procedimento de atualização correspondente ao canal da instalação do dosya: download direto, Microsoft Store, Mac App Store, Snap ou AppImage para Linux, sem misturar origens.",
  "category": "desktop",
  "articleSlug": "desktop-choose-update-path",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/desktop/src/main/distribution.ts, apps/desktop/src/main/updater.ts, apps/desktop/src/main/update-install.ts, apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/renderer/lib/store-surfaces.ts e apps/desktop/src/main/menu-template.ts. Foram inspecionados os controles de atualização direta em Perfil → Sobre, as ações separadas de lojas em Sobre o dosya, o comportamento do Snap, a confirmação para sair antes de instalar e os procedimentos por plataforma. Não foram abertos páginas de lojas, canais de atualização ao vivo nem instaladores de produção.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "computador escolher procedimento de atualização",
    "detalhes do ciclo de uso do app para computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 7,
  "sourceHash": "0bdc90ef1551c5206957cf7f1d80f3ec3bed671a7dc3c0066b1a85d7378a30e2"
}
---
O dosya define como atualizar a partir da distribuição instalada. Leia primeiro **Canal** em **Sobre o dosya**: versões de download direto podem usar o atualizador do dosya. As versões da Microsoft Store e da Mac App Store usam suas lojas. As atualizações do Snap usam o ambiente da instalação Snap.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram ler Version e Channel em About dosya, verificar uma compilação Direct download, substituir um AppImage Linux e abrir a loja de apps necessária." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Leia primeiro o canal instalado e siga seu procedimento de atualização: download direto, AppImage ou gerenciamento pela loja. <a class="workflow-map-full" href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de começar**

- Abra **Sobre o dosya** e leia **Canal**. O valor é **Baixar direto**, **Microsoft Store**, **Mac App Store** ou **Snap Store**.
- Salve as alterações pendentes antes de reiniciar para instalar uma atualização direta no Windows ou macOS. Não é necessário ter uma função no espaço de trabalho nem um plano pago para consultar ou atualizar o cliente.

## Etapas

1. Abra **Sobre o dosya** no menu do aplicativo e anote **Versão** e **Canal**. Eles identificam a distribuição do pacote, não seu espaço de trabalho ou sua conta.
2. Para **Baixar direto**, abra **Perfil → Sobre** e selecione **Verificar atualizações**. Aguarde a busca e o download da atualização.
3. Nas versões diretas para Windows ou macOS, salve o trabalho dos editores, selecione **Instalar e reiniciar** e siga a confirmação de trabalho não salvo. O app fecha e reabre ao terminar a instalação.
4. Na versão AppImage de download direto para Linux, selecione **Mostrar arquivo baixado** quando a atualização estiver pronta. Substitua o AppImage antigo manualmente, mantenha a permissão de execução e abra o novo.
5. Para **Microsoft Store** ou **Mac App Store**, abra **Sobre o dosya** e escolha **Abrir Microsoft Store** ou **Abrir Mac App Store**. A loja gerencia sua versão. Perfil → Sobre oculta os controles de atualização direta.
6. Para **Snap Store**, execute `snap refresh dosya` no ambiente da instalação Snap. O Snap não tem ação de atualização dentro do app.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Visão geral do dosya no computador usada após atualizar para confirmar que a conta e o espaço de trabalho esperados reabrem." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Após concluir a atualização pelo canal correspondente, reabra o dosya e confirme que o cliente volta a um espaço de trabalho utilizável. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O **Canal** em **Sobre o dosya** identifica a distribuição instalada. As versões de download direto para Windows e macOS reabrem atualizadas, o Linux executa o AppImage substituto e cada loja informa seu próprio resultado da atualização.

Se o controle esperado não aparecer, confira **Sobre o dosya** e **Perfil → Sobre**. As versões da Microsoft Store e da Mac App Store mostram botões de loja em Sobre o dosya, enquanto Perfil oculta o atualizador direto. O Snap não tem ação de atualização dentro do app.

## Guias relacionados

- [Instale e entre no app para computador](/desktop/install-and-sign-in)
- [Busque atualizações do app para computador](/desktop/desktop-check-updates)
