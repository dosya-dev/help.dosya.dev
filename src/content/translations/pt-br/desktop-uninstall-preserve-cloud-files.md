---
{
  "articleId": "hc-desktop-uninstall-preserve-cloud-files",
  "locale": "pt-br",
  "revision": 1,
  "title": "Desinstale o app para computador preservando arquivos na nuvem",
  "summary": "Confira os arquivos na nuvem e os que estão apenas no computador, remova cada vinculação de sincronização e desinstale considerando a retenção de dados no Windows, macOS ou Linux.",
  "category": "desktop",
  "articleSlug": "desktop-uninstall-preserve-cloud-files",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-15: apps/desktop/electron-builder.yml, apps/desktop/src/main/sync/index.ts e apps/desktop/src/renderer/pages/SyncPage.tsx. Nenhuma instalação de produção foi desinstalada.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "computador desinstalar preservar arquivos na nuvem",
    "detalhes do ciclo de uso do app para computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "b0c294fa3c3715d2f76de93027f0f9475a0c76f0e550e00878d98fce760b5945"
}
---
Desinstalar o dosya não envia requisições de exclusão na nuvem nem apaga pastas sincronizadas. Proteja primeiro o trabalho apenas local, remova vinculações ativas e siga o procedimento de desinstalação do sistema operacional.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas para desinstalar com segurança: liste vinculações e falhas, confira objetos na nuvem pelo app web, remova vinculações sem excluir arquivos e confira de novo os caminhos na nuvem." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Registre cada vinculação, confira a nuvem de forma independente e remova os vínculos sem excluir arquivos. Confira o app web de novo após desinstalar. <a class="workflow-map-full" href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Em cada vinculação, confira **Problemas** e aguarde os envios importantes terminarem. Verifique cópias insubstituíveis na nuvem pelo app web, incluindo caminho, tamanho e conteúdo legível. Copie cada item com falha ou apenas local para fora da raiz de sincronização.

A página Sincronização informa: **Remover um par de sincronização interrompe a sincronização, mas não exclui arquivos de nenhum dos lados.** Essa é a forma preferida de impedir que uma configuração mantida retome a sincronização após reinstalar.

## Etapas

1. Liste cada vinculação de sincronização, sua raiz local, o destino na nuvem, o modo e os arquivos em **N arquivos não sincronizados**.
2. Abra o app web e confira os objetos importantes na nuvem de forma independente do cliente para computador.
3. Faça backup dos itens apenas locais ou com falha em uma pasta não gerenciada pelo dosya.
4. No menu de cada vinculação, escolha **Remover**. Confirme que os arquivos locais e na nuvem continuam nos respectivos locais.
5. Desinstale o dosya pelo procedimento padrão de remoção de aplicativos do sistema operacional.
6. Entre de novo pelo app web e confira os mesmos caminhos na nuvem. Depois, decida se vai reutilizar as pastas locais mantidas após reinstalar.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Referência de “Desinstalar o app para computador preservando arquivos na nuvem”: página de visão geral do app para computador do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Desinstalar o app para computador preservando arquivos na nuvem”: página de visão geral do app para computador do dosya. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

No Windows, o desinstalador NSIS exclui `%APPDATA%/dosya`, incluindo sessão, configuração das vinculações e índice local de sincronização, sem tocar nas pastas sincronizadas. Os pacotes para macOS e Linux não pedem uma exclusão automática equivalente dos dados do usuário. A configuração pode permanecer no disco.

## Resultado esperado

Os arquivos na nuvem continuam disponíveis porque remover vinculações e desinstalar não os exclui. As pastas locais sincronizadas também ficam. O Windows limpa os dados do aplicativo do dosya, enquanto o macOS ou o Linux podem mantê-los.

Se um arquivo já estiver ausente na nuvem antes de desinstalar, pare e recupere-o pela cópia local ou pelas evidências do item com falha. Remover o cliente não conclui um envio que nunca chegou ao serviço.

## Guias relacionados

- [Instale e entre no app para computador](/desktop/install-and-sign-in)
- [Busque atualizações do app para computador](/desktop/desktop-check-updates)
