---
{
  "articleId": "hc-desktop-find-installed-version",
  "locale": "pt-br",
  "revision": 1,
  "title": "Encontre a versão instalada do dosya no computador",
  "summary": "Veja a versão exata do dosya no computador, o canal de distribuição, a arquitetura do sistema, as versões dos motores, a conta conectada e o resumo atual da sincronização.",
  "category": "desktop",
  "articleSlug": "desktop-find-installed-version",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado no código local em apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/about-window.ts e apps/desktop/src/main/menu-template.ts. Os pacotes publicados do app para computador não foram abertos em produção.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "computador encontrar versão instalada",
    "detalhes do ciclo de uso do app para computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c0c19c101223a82fa57786f36a1b582ea2c0dfd51eee5292fa0ee8f7ceb30f6"
}
---
**Sobre o dosya** é a referência dentro do app para o cliente em execução. Distingue a versão do aplicativo do canal de distribuição e oferece um bloco de informações para copiar e enviar ao suporte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram abrir About dosya, ler Version em execução, identificar Channel do pacote e confirmar Copy Details com Copied." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use About dosya para identificar o executável e quem gerencia as atualizações. Depois, copie o bloco de suporte em particular. <a class="workflow-map-full" href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de começar**

- Abra o cliente em execução cuja versão precisa consultar. Não confie no nome de um instalador nem em um download antigo.
- A consulta é local e não exige uma função no espaço de trabalho, busca de atualizações ou alteração em produção.

## Etapas

1. Abra o menu do aplicativo e selecione **Sobre o dosya**. O painel dedicado tem 400 por 540 pixels e abre sobre a janela principal, se ela existir.
2. Leia a primeira linha, `Version _version_`. O valor identifica o executável em uso, inclusive após uma atualização concluída.
3. Leia **Canal**: **Baixar direto**, **Mac App Store**, **Microsoft Store** ou **Snap Store**. A linha faz parte dos dados carregados em Sobre, não é um rótulo opcional de versão.
4. Anote **Sistema**, que informa plataforma e arquitetura da CPU, e **Motor**, que informa as versões do Electron e do Chromium. Use o diagnóstico de Relatar um problema quando o suporte precisar da versão do kernel do sistema operacional.
5. Confira **Conectado como** e **Sincronização** para relacionar a versão à sessão observada. A sincronização pode informar **Nenhuma pasta**, **Paused**, erros, sincronização ativa, arquivos não sincronizados ou **All synced**.
6. Selecione **Copiar detalhes**. Confirme que **Copiado** aparece por 1,5 segundo. Cole o bloco em uma nota privada ou relato ao suporte e remova dados desnecessários da conta.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Visão geral do dosya no computador atrás do painel About do cliente instalado que está sendo identificado." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Abra Sobre no cliente em execução para registrar a versão do executável em uso. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O registro copiado identifica a versão em uso do dosya, o canal, a arquitetura, os motores, a conta e o resumo da sincronização. A linha opcional **Local no Finder** também pode identificar onde o app está no macOS.

Se o painel Sobre não carregar, registre o que ainda aparece e use **Ajuda → Relatar um problema…** para o diagnóstico. Não use a versão de um instalador baixado no lugar da versão do executável ativo.

## Guias relacionados

- [Instale e entre no app para computador](/desktop/install-and-sign-in)
- [Busque atualizações do app para computador](/desktop/desktop-check-updates)
