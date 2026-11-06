---
{
  "articleId": "hc-mobile-install-verified-app",
  "locale": "pt-br",
  "revision": 1,
  "title": "Instale um app verificado do dosya para celular",
  "summary": "Instale o dosya pelos canais oficiais de iOS, Google Play, AppGallery ou APK direto. Confira a identidade do pacote e evite conflitos de assinatura.",
  "category": "account",
  "articleSlug": "mobile-install-verified-app",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 com src/pages/mobile.astro, src/lib/store-links.ts, apps/mobile/app.config.ts, apps/mobile/eas.json, apps/mobile/src/update/sideloadUpdate.ts e testes de links de lojas e atualização. Nenhuma loja, APK ou endpoint em produção foi aberto.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "instalar app verificado no celular",
    "configuração e permissões no celular",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "8bb56e3fcd1b45e4dc171aa60880edcaa25609d680ea498b9941622516e4fa4d"
}
---
Use a página oficial atualizada do dosya para celular para evitar apps com nomes parecidos ou pacotes modificados. Os identificadores oficiais não mudam, mesmo quando as imagens das lojas ou os números de versão mudam.

<figure class="help-screenshot"><a href="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp" alt="Caminho de instalação verificada no celular pelos identificadores oficiais das lojas ou pelo APK Android com soma de verificação." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira o identificador da plataforma antes de instalar e mantenha um só canal de assinatura no Android. <a href="/screenshots/mobile-install-verified-app-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra `https://dosya.dev/mobile/` no aparelho em que vai instalar.
2. No iPhone ou iPad, escolha o botão da App Store e confira o ID **6796702157**, o identificador de pacote iOS `dev.dosya.app` e o nome exibido **Dosya: Cloud Backup & Storage**. A versão mínima aceita é **iOS 15.1**.
3. No Android pelo Google Play, confira o pacote `dev.dosya`. Em aparelhos Huawei, use o link da AppGallery indicado na página oficial para o app `C119259287`. O Android é compatível a partir de **7.0**.
4. Para a versão Android direta, escolha **Download .apk** na página do dosya. Compare o SHA-256 exibido com `shasum -a 256 <file>` no macOS/Linux ou `certutil -hashfile <file> SHA256` no Windows.
5. Abra o arquivo baixado. Quando o Android perguntar, permita que Chrome ou Files instale apps dessa origem. Volte e escolha **Install**. O Play Protect pode verificar o arquivo.
6. Abra o dosya e, após o login, abra **Ajustes**. O valor de **Versão** no rodapé vem do binário instalado.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Página do dosya para celular com as opções oficiais de instalação para iPhone e Android." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A página oficial separa as versões das lojas do APK Android assinado para distribuição direta. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

As versões Google Play e APK direto têm certificados de assinatura diferentes. O Android recusa instalar uma sobre a outra e pode mostrar **App not installed** ou `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. Trocar de canal exige desinstalar primeiro. Isso remove tokens locais, cache, tarefas na fila e configurações de backup. Os arquivos na nuvem permanecem na conta.

As versões por APK direto consultam a API do dosya em busca de um `versionCode` Android mais recente, com tempo limite de **8 segundos** por requisição. Um resultado conclusivo fica em cache por **seis horas**. Se houver versão nova, Ajustes mostra **A versão X está disponível** e abre a página de download. O app não baixa o APK. Também não o instala silenciosamente. Versões de lojas nunca fazem essa consulta do canal direto.

## Resultado esperado

O app instalado se identifica como dosya.dev, mostra a tela de boas-vindas ou de autenticação sem conta conectada e informa a versão em execução em Ajustes. A instalação por si só não faz você entrar, não pede acesso às fotos nem altera o armazenamento na nuvem.

## Solução de problemas

**A soma de verificação é diferente.** Exclua o APK e baixe de novo pela página oficial atualizada. Não instale um arquivo cujo SHA-256 não confira.

**A loja diz que o aparelho não é compatível.** Confira o sistema mínimo: iOS 15.1+ ou Android 7.0+. Não é oferecido um pacote direto compatível para iPhone.

**O Android não substitui o app atual.** Mantenha um só canal de distribuição. Conclua os envios, desinstale a cópia com outra assinatura e instale pelo Play ou pela página direta. Configure o app nesse aparelho de novo.

## Guias relacionados

- [Siga o guia completo de instalação no celular](/account/mobile-install)
- [Configure as permissões após verificar a instalação](/account/mobile-permissions)
