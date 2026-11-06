---
{
  "articleId": "hc-mobile-install",
  "locale": "pt-br",
  "revision": 1,
  "title": "Instale o app do dosya para celular",
  "summary": "Instale o dosya no iOS 15.1+ ou Android 7.0+ pela loja oficial ou pelo APK Android compatível. Confira a versão antes de entrar na conta nesse aparelho.",
  "category": "account",
  "articleSlug": "mobile-install",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado em 2026-10-14 com src/pages/mobile.astro, src/lib/store-links.ts, apps/mobile/app.config.ts, apps/mobile/eas.json, apps/mobile/src/lib/appVersion.ts e testes de links das lojas. A instalação não foi repetida em celular físico. Nenhuma requisição real a lojas ou downloads em produção foi feita.",
  "related": [
    "hc-choose-app",
    "hc-mobile-signin",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "instalar app do dosya para celular",
    "app de armazenamento na nuvem para iPhone",
    "app de backup de arquivos para Android",
    "download do APK do dosya",
    "armazenamento na nuvem Google Play"
  ],
  "sourceRevision": 6,
  "sourceHash": "ab579627befd8b36fdbebcde601d29384a0df1cca390db7aef952ebd89008d65"
}
---
O dosya para celular aceita **iOS 15.1 ou posterior** e **Android 7.0 ou posterior**. O app para iPhone é distribuído pela App Store. No Android, você pode instalar pelo Google Play, Huawei AppGallery ou pelo APK direto atual indicado pelo dosya.

Use os botões de `https://dosya.dev/mobile/` em vez de buscar pelo nome. Os destinos dos links oficiais identificam o app para iPhone pelo ID `6796702157` da App Store e o pacote Android por `dev.dosya`. A versão direta é o arquivo mais recente fornecido pela API do dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-install-workflow-map-2026-10-14.webp" alt="Mapa de instalação: escolher um canal oficial para celular, conferir a compatibilidade e abrir o dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comece pela página oficial mantida do app para celular, escolha o canal da plataforma e confira a versão instalada em Settings. <a class="workflow-map-full" href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-install-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

### iPhone ou iPad

1. Abra `https://dosya.dev/mobile/` e encontre o cartão **iPhone**.
2. Confira se o aparelho usa iOS 15.1 ou posterior e toque em **Download on the App Store**.
3. Confira se o destino usa o ID `6796702157` da App Store e mostra **Dosya: Cloud Backup & Storage**.
4. Instale o app pelo fluxo normal de confirmação da Apple.
5. Abra o dosya. A primeira tela deve mostrar as boas-vindas sem conta conectada ou o fluxo de autenticação. A instalação por si só não pede acesso à biblioteca de fotos.

### Android pela loja

1. Na mesma página do app para celular, use **Get it on Google Play** para o pacote `dev.dosya`. Celulares Huawei sem Play podem usar o selo AppGallery para o app `C119259287`.
2. Confira se o Android é 7.0 ou posterior e deixe a loja escolhida instalar o app.
3. Mantenha a instalação do Google Play ou AppGallery no mesmo canal para receber as próximas atualizações do dosya por essa loja.

### Android pelo APK direto

1. Escolha **Download .apk** na página do dosya para celular. Se houver um valor SHA-256, compare-o com `shasum -a 256 <file>` no macOS ou Linux ou `certutil -hashfile <file> SHA256` no Windows, antes de instalar.
2. Abra o APK pela notificação do navegador ou por **Files → Downloads**.
3. Quando o Android perguntar qual app pode instalar apps desconhecidos, permita a origem que abriu o arquivo, como Chrome ou Files, e volte.
4. Toque em **Install** e permita a verificação do pacote pelo Play Protect, se oferecida.
5. Abra o dosya e depois confira a versão instalada em **Ajustes**, no campo **Versão**. O app lê esse valor do binário instalado.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Página de download do dosya para celular com cartões separados de disponibilidade para iPhone e Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>A página para celular separa a App Store das opções de loja Android e download direto. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O aplicativo instalado abre como **dosya.dev**, mostra o número da compilação em **Ajustes** e apresenta o login para celular. Nenhum arquivo na nuvem, participação na conta ou conteúdo de espaço de trabalho muda até você se autenticar e executar uma ação.

## Regras dos canais Android

- O Google Play assina sua versão com uma chave diferente da usada no APK direto. O Android não instala uma sobre a outra e pode mostrar **App not installed** ou `INSTALL_FAILED_UPDATE_INCOMPATIBLE`.
- Trocar entre Play e APK direto exige desinstalar a cópia atual primeiro. Isso remove tokens locais, arquivos em cache, tarefas na fila e configurações de backup do celular. Arquivos já na conta dosya permanecem no armazenamento na nuvem.
- O Google Play não atualiza instalações por APK direto. O app procura uma versão direta mais recente a cada poucas horas e mostra um item em **Ajustes** quando encontra uma.
- Remover a permissão de instalação da origem do APK após configurar não desinstala o dosya. O Android só perguntará de novo quando essa origem precisar instalar outro APK.
- Este projeto não oferece pacote direto compatível para iOS. Use a App Store nos aparelhos Apple.

## Solução de problemas

**A loja diz que o aparelho não é compatível.** Confira a versão do sistema operacional: os requisitos publicados são iOS 15.1+ e Android 7.0+.

**O Android informa “App not installed.”** Se estiver misturando versões Play e direta, conclua os envios à nuvem, desinstale o app atual e instale pelo canal escolhido. Você precisará entrar e configurar o backup de novo.

**O APK baixado não confere com a soma de verificação.** Exclua-o e baixe uma nova cópia pela página oficial do app para celular. Não instale um arquivo com resultado SHA-256 diferente.

**Nenhuma versão aparece em Ajustes.** Reabra o app instalado na versão de lançamento. O app lê intencionalmente a versão do pacote em execução, sem deduzir o valor pela configuração.

## Guias relacionados

- [Escolha o app do dosya adequado](/account/choose-app)
- [Entre no dosya pelo celular](/account/mobile-sign-in)
- [Gerencie as permissões no celular](/account/mobile-permissions)
