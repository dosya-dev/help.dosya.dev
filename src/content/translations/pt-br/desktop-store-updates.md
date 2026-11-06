---
{
  "articleId": "hc-desktop-store-updates",
  "locale": "pt-br",
  "revision": 1,
  "title": "Instale uma atualização pela loja de apps",
  "summary": "Atualize instalações da Microsoft Store, da Mac App Store ou do Snap pela loja responsável. Depois, confira a versão instalada do dosya e o estado da sincronização.",
  "category": "desktop",
  "articleSlug": "desktop-store-updates",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/renderer/lib/store-surfaces.ts, apps/desktop/src/main/distribution.ts e apps/desktop/src/main/updater.ts. Controles das lojas, detecção do canal e funções de atualização inspecionados. Lojas de produção não foram abertas. Nenhuma ação em produção foi realizada.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "computador atualizações pela loja",
    "ciclo de uso do app para computador",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 8,
  "sourceHash": "1643431a3d5223586f8f3813074cd8fe7a1b3ca04c4d5115e0b5412805df6aff"
}
---
As instalações da Microsoft Store, da Mac App Store e do Snap são gerenciadas pelas lojas. O dosya desativa o atualizador de download direto nessas versões para impedir que dois sistemas de atualização disputem a substituição da mesma instalação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de atualização do app para computador gerenciada pelas lojas Microsoft Store, Mac App Store e Snap." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use a ação da loja exibida em About dosya. Depois, volte para conferir a versão instalada. <a class="workflow-map-full" href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Abra **Sobre o dosya** e leia **Canal** e **Versão** para confirmar a versão instalada. Microsoft Store e Mac App Store mostram uma ação para abrir a página de atualizações da loja. O Snap não tem ação de loja dentro do app.
- Salve o trabalho aberto e aguarde as transferências ativas terminarem antes de aplicar uma atualização da loja.
- A atualização pela loja não exige um plano do dosya nem uma função no espaço de trabalho. A conta da loja do sistema, a política do administrador e as permissões do gerenciador de pacotes determinam se é permitido instalar.
- Não use um instalador de download direto para substituir a cópia da loja. Versões de lojas ocultam os controles do atualizador direto em **Perfil → Sobre**.

## Etapas

1. Em **Sobre o dosya**, anote a **Versão** e o **Canal** exibidos.
2. Para a Microsoft Store, escolha **Abrir Microsoft Store**. O dosya abre a página de atualizações da loja. Busque atualizações lá e instale o item do dosya.
3. Para a Mac App Store, escolha **Abrir Mac App Store**. O dosya abre a página de atualizações da App Store. Instale a versão disponível do dosya com o Apple ID ao qual o app pertence.
4. Para a Snap Store, não há botão para abrir a loja. O snapd atualiza os snaps instalados conforme seu próprio agendamento. Para pedir uma atualização imediata, execute **snap refresh dosya** em um terminal com as permissões exigidas pela máquina.
5. Aguarde o término da atualização pela loja ou pelo comando snap. Depois, saia completamente do dosya e reabra-o se a plataforma não o tiver reiniciado.
6. Reabra **Sobre o dosya** e compare a **Versão** exibida com o valor anotado antes da atualização.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Espaço de trabalho do dosya reaberto no computador para confirmar a versão entregue pela loja e a atividade de arquivos retomada." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Confira a nova versão dentro do dosya e confirme que o espaço de trabalho esperado e as transferências funcionam normalmente. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que a loja controla

Uma versão de loja informa **store-managed** internamente. As funções para buscar e instalar atualizações próprias e exibir o arquivo não fazem nada. O atualizador não consulta o canal de executáveis do dosya. As versões da Microsoft Store e da Mac App Store podem abrir suas páginas nativas de atualização. O Snap depende do snapd e não oferece uma página clicável.

A loja controla o tamanho do download, os prazos de liberação, os pedidos de aprovação, a disponibilidade de reversão da atualização e se uma organização bloqueia a versão. O dosya mostra a versão instalada, mas não pode forçar a chegada de uma liberação atrasada pela loja.

## Solução de problemas

- Se a versão instalada não aparecer após a operação da loja, reinicie completamente o dosya e confira **Sobre o dosya** de novo antes de presumir que a instalação falhou.
- Se a Microsoft Store ou a Mac App Store abrir sem atualização do dosya, atualize a lista e confirme que a mesma conta da loja instalou o app. Uma liberação gradual pode ainda não estar disponível para aquele dispositivo.
- Se **snap refresh dosya** informar falta de permissão, use o processo de administração aprovado da máquina. Não substitua o snap por um AppImage, a menos que queira mudar o canal de distribuição.
- Se a página mostrar controles de download direto, a instalação foi detectada como **direct**. Use o guia de atualização direta em vez do fluxo da loja.
- Se a versão mudar, mas a sincronização continuar parada, reabra o espaço de trabalho correspondente e diagnostique a sincronização separadamente. Instalar pela loja não altera arquivos na nuvem.

## Resultado esperado

A loja responsável substitui o pacote do aplicativo e **Sobre o dosya** mostra a versão instalada. Os dados existentes na nuvem permanecem na conta. A reversão da atualização segue as regras da loja. Preserve o trabalho local não sincronizado antes de substituir qualquer pacote.

## Guias relacionados

- [Instale o app para computador](/desktop/install-and-sign-in)
- [Diagnostique a sincronização no computador](/desktop/sync-issues)
