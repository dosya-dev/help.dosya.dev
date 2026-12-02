---
{
  "articleId": "hc-personas-read-on-computer",
  "locale": "pt-br",
  "revision": 2,
  "title": "Ler fotos para o Personas no computador",
  "summary": "Compare o app para computador e o navegador na leitura do Personas, mantenha a leitura ativa, pause um dispositivo e veja como seus dispositivos compartilham as fotos já lidas.",
  "category": "files",
  "articleSlug": "personas-read-on-computer",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/web/src/pages/personas/index.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/lib/personas-device/engine-host.ts, apps/web/src/lib/personas-device/reader.ts, apps/web/src/lib/personas-device/reader-pool.ts, apps/desktop/src/renderer/pages/PersonasPage.tsx, apps/desktop/src/renderer/components/settings/PersonasSection.tsx, apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/renderer/lib/personas-device/engine-host.ts, packages/personas-engine/src/engine.ts, apps/web/src/i18n/messages/en.json e apps/mobile/src/i18n/messages/en.json. Não foram testados a velocidade de leitura, o comportamento com a janela do app para computador minimizada ou fechada na bandeja do sistema e o compartilhamento de fotos lidas entre dispositivos reais.",
  "related": [
    "hc-personas",
    "hc-personas-read-on-phone",
    "hc-personas-not-reading",
    "hc-desktop-install"
  ],
  "keywords": [
    "Personas no app para computador",
    "Personas no navegador",
    "velocidade de leitura do Personas",
    "pausar o Personas",
    "Personas em vários dispositivos",
    "ler fotos no computador"
  ],
  "sourceRevision": 2,
  "sourceHash": "623a150785fbc2ce24b9a24eb91faa63a32639997d811731fd059dd101a980d7"
}
---
O Personas pode ler suas fotos no app do dosya para computador ou em um navegador, em app.dosya.dev. Nos dois casos, a leitura acontece no computador à sua frente. A diferença está na velocidade e no momento em que a leitura para.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" alt="Quatro painéis: abrir o Personas no computador, iniciar a leitura, manter o app ou a aba aberta e acompanhar o progresso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O app para computador continua lendo enquanto está aberto. No navegador, a leitura só acontece enquanto a aba do dosya está visível. <a class="workflow-map-full" href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Escolher onde ler

**App para computador.** É a opção mais rápida. Em um computador com núcleos de processador livres, o app processa várias fotos ao mesmo tempo. A leitura continua enquanto o app está aberto, mesmo com a janela fora de vista. O app para celular diz o mesmo na primeira tela: **A leitura é mais rápida no app para computador.**

**Navegador.** A leitura só acontece enquanto a aba do dosya está visível. Se você mudar de aba ou minimizar a janela, ela para e recomeça quando você volta. No navegador de um celular ou tablet, a leitura é feita uma foto por vez para economizar memória.

**App para celular.** Seu celular também pode ler, inclusive em segundo plano. Veja [Ler fotos para o Personas no celular](/files/personas-read-on-phone).

Você não precisa escolher só um. As fotos que um dos seus dispositivos leu ficam registradas no seu índice criptografado de pessoas, e os outros dispositivos as pulam.

## Etapas: ler no app para computador

1. Instale o app e entre na conta. Veja [Instale e entre no app para computador](/desktop/install-and-sign-in).
2. Selecione o espaço de trabalho e abra **Personas** na barra lateral, em Arquivos. Se não aparecer, atualize o app.
3. Selecione **Começar a ler neste dispositivo** e configure ou desbloqueie o Vault se o app pedir.
4. Deixe o app aberto. O cartão de progresso conta as fotos lidas neste dispositivo.

## Etapas: ler no navegador

1. Abra app.dosya.dev em um navegador atualizado e selecione o espaço de trabalho.
2. Abra **Personas** na barra lateral de Arquivos e selecione **Começar a ler neste dispositivo**.
3. Mantenha a aba do dosya em primeiro plano durante a leitura. No primeiro uso, o navegador baixa cerca de 35 MB de arquivos de que precisa para ler rostos.

Se o cartão mostrar **Este navegador não consegue ler fotos. Seus outros dispositivos conseguem.**, este navegador não tem algum recurso de que o leitor precisa. Atualize o navegador, tente outro ou leia no app para computador.

## Pausar um dispositivo

- Selecione **Pausar** no cartão de progresso e depois **Retomar** quando quiser continuar.
- Ou abra **Configurações do Personas** e desative ou ative **Ler neste dispositivo**.

A pausa afeta só o computador que você pausou. Seu celular e seus outros computadores continuam com as próprias configurações.

## Resultado esperado

A contagem no cartão de progresso aumenta enquanto o app para computador está aberto ou a aba do navegador está visível. As fotos mais recentes vêm primeiro. As pessoas aparecem em todos os dispositivos em que você estiver conectado assim que o rosto delas é encontrado em pelo menos 3 fotos.

## Guias relacionados

- [Encontrar e nomear pessoas com Personas](/files/personas)
- [Ler fotos para o Personas no celular](/files/personas-read-on-phone)
- [Corrigir o Personas quando as fotos não estão sendo lidas](/files/personas-not-reading)
- [Instale e entre no app para computador](/desktop/install-and-sign-in)