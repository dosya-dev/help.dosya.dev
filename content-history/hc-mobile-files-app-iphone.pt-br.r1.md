---
{
  "articleId": "hc-mobile-files-app-iphone",
  "locale": "pt-br",
  "revision": 1,
  "title": "Use o dosya no app Arquivos do iPhone",
  "summary": "Encontre dosya.dev em Locais no app Arquivos, abra e salve arquivos dos espaços de trabalho por lá e veja o que muda enquanto o Bloqueio está ativado.",
  "category": "files",
  "articleSlug": "mobile-files-app-iphone",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em apps/mobile/targets/files-provider/{FileProviderExtension,Enumerators,Item,ProviderErrors,expo-target.config}.swift/js, apps/mobile/targets/_core/{APIClient,AppLock}.swift, apps/mobile/modules/dosya-files-provider/ios/{DosyaFilesProviderModule,AppLockState}.swift, apps/mobile/src/filesProvider/{link,appLock}.ts, apps/mobile/app/_layout.tsx, apps/mobile/src/auth/authStore.ts e apps/mobile/app.config.ts. Não testado num iPhone físico: os textos dos menus do app Arquivos (Navegar, Editar, Remover Download) vêm do iOS, não do código do dosya, e a rapidez com que mudanças feitas em outros dispositivos aparecem depende de quando o iOS pede atualizações.",
  "related": [
    "hc-mobile-biometric-lock",
    "hc-mobile-offline-files",
    "hc-restore-deleted",
    "hc-mobile-signout",
    "hc-vault-overview"
  ],
  "keywords": [
    "dosya no app Arquivos do iPhone",
    "local dosya.dev no app Arquivos",
    "abrir arquivos do dosya em outros apps",
    "salvar no dosya pelo iPhone",
    "File Provider dosya",
    "dosya.dev não aparece no Arquivos",
    "dosya.dev is locked no app Arquivos"
  ],
  "sourceRevision": 1,
  "sourceHash": "dd1fc29016c37afb267e1b0274a835885fb26d9ad7e599f96c73b7e6692b5476"
}
---
Num iPhone com iOS 16 ou posterior, o app dosya adiciona um local chamado **dosya.dev** ao app Arquivos da Apple. Por ele, outros apps podem abrir os arquivos dos seus espaços de trabalho, e você pode salvar, renomear, mover e excluir arquivos sem abrir o dosya antes. Não há nada para ativar no dosya: entrar na conta adiciona o local, e sair da conta o remove.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" alt="Quatro painéis: entrar no dosya, encontrar dosya.dev em Locais no app Arquivos, abrir um espaço de trabalho e conferir um arquivo salvo no app dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O app Arquivos lê e grava nos mesmos espaços de trabalho que você vê no app dosya, exceto o Vault. <a class="workflow-map-full" href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que você vê

Dentro de **dosya.dev**, cada espaço de trabalho de que você participa é uma pasta de nível superior. Espaços de trabalho do Vault nunca aparecem, porque os arquivos deles são criptografados no seu dispositivo e o app Arquivos não consegue desbloqueá-los. Se dois espaços de trabalho tiverem o mesmo nome, um deles ganha uma etiqueta curta entre colchetes para que o app Arquivos consiga diferenciá-los.

- Pastas dentro de uma pasta bloqueada ficam de fora. Um arquivo com bloqueio próprio aparece na lista, mas ao abri-lo o app avisa que ele está bloqueado e pede que você use o app dosya.dev.
- Os próprios espaços de trabalho não podem ser renomeados, movidos nem excluídos pelo app Arquivos, e não é possível adicionar itens ao lado deles. Escolha um espaço de trabalho primeiro.

## O que você pode fazer

- **Abrir:** um arquivo é baixado quando você toca nele. O iOS mantém essa cópia no celular até você remover o download ou sair da conta.
- **Salvar e editar:** arquivos que você salva numa pasta de um espaço de trabalho são enviados ao dosya. Edições feitas em outro app sobem como uma nova versão. Se alguém alterou o arquivo depois que você o abriu, sua edição é salva ao lado como “nome (conflicted copy)”, em vez de substituir o trabalho da outra pessoa.
- **Nomes repetidos:** um arquivo novo com um nome já usado é salvo, por exemplo, como “Report 2.pdf”.
- **Mover:** é possível mover dentro de um mesmo espaço de trabalho. Mover entre espaços de trabalho é recusado, então copie o item.
- **Excluir:** excluir no app Arquivos move o item para Excluídos no dosya, onde você pode restaurá-lo.
- Nomes de pastas não podem conter / nem \\. Pacotes de apps e atalhos (aliases) são recusados. Comprima-os em .zip primeiro.

## Etapas

1. Entre no app dosya no iPhone e deixe-o aberto por um instante para que ele configure o local.
2. Abra o app Arquivos e toque em **Explorar**. Procure **dosya.dev** em Locais.
3. Se ele não aparecer, toque no botão de mais opções no topo de Explorar, escolha **Editar**, ative **dosya.dev** e toque em **OK**.
4. Toque em **dosya.dev**, depois no espaço de trabalho que você quer, e vá até uma pasta.
5. Toque num arquivo para abri-lo ou salve um arquivo de outro app nesta pasta.
6. Abra a mesma pasta no app dosya e confira se o arquivo está lá com o tamanho esperado.

## Com o Bloqueio ativado

Se você usa o **Bloqueio** no dosya, o app Arquivos o respeita. Quando o bloqueio entra em vigor, o local mostra “dosya.dev is locked. Open the dosya.dev app and unlock it.”, e nada é listado, aberto ou enviado. Uma exclusão feita enquanto o app está bloqueado é recusada, e o item volta. Um envio que começou antes do bloqueio termina normalmente. Desbloqueie o dosya e volte ao app Arquivos para continuar.

## Resultado esperado

**dosya.dev** mostra seus espaços de trabalho em Locais, os arquivos abrem nos apps que você escolhe, e tudo o que você salva ali aparece na mesma pasta no app dosya.

## Guias relacionados

- [Use o dosya no seletor de arquivos do Android](/files/mobile-android-file-picker)
- [Configure o PIN do app e ative a biometria](/account/mobile-biometric-lock)
- [Manter arquivos e pastas offline no celular](/files/mobile-offline-files)
- [Restaurar arquivos e pastas excluídos](/files/restore-deleted)
- [Saia da conta e limpe seus dados no celular](/account/mobile-signout)
