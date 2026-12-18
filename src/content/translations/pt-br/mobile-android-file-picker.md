---
{
  "articleId": "hc-mobile-android-file-picker",
  "locale": "pt-br",
  "revision": 1,
  "title": "Use o dosya no seletor de arquivos do Android",
  "summary": "Escolha dosya.dev no seletor de arquivos do Android para abrir, salvar e editar arquivos dos espaços de trabalho em outros apps, e veja como o Bloqueio afeta isso.",
  "category": "files",
  "articleSlug": "mobile-android-file-picker",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em apps/mobile/modules/dosya-files-provider/android/src/main/AndroidManifest.xml e java/dev/dosya/filesprovider/{DosyaDocumentsProvider,Catalog,Rows,ApiClient,Uploader,Names,AppLock,UploadFailureNotice}.kt, apps/mobile/src/filesProvider/{link,appLock}.ts e apps/mobile/src/auth/authStore.ts. Não testado num celular Android físico: os menus do seletor variam entre versões do Android e fabricantes, e se um app oferece renomear, mover ou excluir depende desse app.",
  "related": [
    "hc-mobile-biometric-lock",
    "hc-restore-deleted",
    "hc-mobile-signout",
    "hc-vault-overview"
  ],
  "keywords": [
    "dosya no seletor de arquivos do Android",
    "abrir arquivo do dosya em outro app Android",
    "salvar no dosya Android",
    "dosya.dev no app Arquivos Android",
    "Storage Access Framework dosya",
    "Unlock the dosya.dev app to continue",
    "não foi salvo no dosya.dev"
  ],
  "sourceRevision": 1,
  "sourceHash": "2099c499cbc5d7e8d063c667a8bba9eda5eaf19fbebcc6a1c1718ab21052adc4"
}
---
No Android, o app dosya adiciona **dosya.dev** ao seletor de arquivos do sistema, a tela que outros apps mostram quando você abre ou salva um documento. A partir dele, um app pode ler um arquivo dos seus espaços de trabalho, salvar um arquivo novo neles ou salvar alterações de volta. Você não precisa ativar nada: a opção aparece assim que o app dosya é instalado e funciona enquanto você está conectado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" alt="Quatro painéis: abrir um seletor de arquivos em outro app, escolher dosya.dev, navegar por um espaço de trabalho e conferir o arquivo salvo no dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Outros apps acessam seus espaços de trabalho pelo seletor, um documento por vez. <a class="workflow-map-full" href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que o seletor mostra

Em **dosya.dev**, cada espaço de trabalho de que você participa aparece como uma pasta. Espaços de trabalho do Vault não aparecem, porque só o app dosya consegue descriptografá-los. Quando você não está conectado, a entrada mostra “Open the dosya.dev app to sign in” (a mensagem aparece em inglês).

- Pastas dentro de uma pasta bloqueada ficam ocultas. Um arquivo com bloqueio próprio aparece na lista, mas não pode ser aberto nem editado em outro app.
- Aqui não é possível criar, renomear nem remover espaços de trabalho. Abra um espaço de trabalho antes de salvar.

## Abrir, salvar e editar

- **Abrir:** na primeira vez, o arquivo é baixado para o cache do app dosya e passa a abrir dessa cópia até mudar. Sair da conta limpa o cache.
- **Salvar um arquivo novo:** salvar numa pasta de um espaço de trabalho envia o arquivo. Se o nome já existir, o dosya acrescenta um número, por exemplo “Notes 2.txt”.
- **Editar:** as alterações são enviadas depois que o outro app fecha o arquivo. Se outra pessoa salvou uma versão mais nova nesse meio-tempo, sua edição é guardada como uma cópia de conflito separada, ao lado do arquivo.
- **Envios com falha:** se uma edição não puder ser enviada, você recebe uma notificação com o título “nome was not saved to dosya.dev”, com o nome do arquivo no lugar de “nome”. No Android 13 ou posterior, isso exige que o dosya tenha permissão de notificação. Salve o arquivo de novo quando estiver online.
- **Renomear, mover e excluir:** gerenciadores de arquivos que oferecem essas ações podem usá-las. As movimentações ficam dentro de um mesmo espaço de trabalho, e uma exclusão move o item para Excluídos no dosya.

## Etapas

1. Entre no app dosya no seu celular Android.
2. Em outro app, escolha abrir, anexar ou salvar um arquivo para que o seletor do sistema apareça.
3. Abra o menu lateral do seletor e selecione **dosya.dev**.
4. Escolha um espaço de trabalho e vá até a pasta que você quer.
5. Selecione um arquivo para abri-lo ou salve seu documento nesta pasta.
6. No app dosya, abra a mesma pasta e confira se o arquivo está lá.

## Com o Bloqueio ativado

Se o **Bloqueio** estiver configurado no dosya, o seletor o respeita. Enquanto o dosya está bloqueado, a entrada dosya.dev continua no menu com a linha “Unlock the dosya.dev app to continue” (em inglês), e nada pode ser listado, aberto, salvo, renomeado, movido ou excluído. Um envio que já tinha sido entregue termina normalmente. Desbloqueie o app dosya e volte ao seletor.

## Resultado esperado

O seletor lista **dosya.dev** com seus espaços de trabalho, o outro app abre ou salva o arquivo que você escolheu, e o app dosya mostra o mesmo arquivo naquela pasta.

## Guias relacionados

- [Use o dosya no app Arquivos do iPhone](/files/mobile-files-app-iphone)
- [Configure o PIN do app e ative a biometria](/account/mobile-biometric-lock)
- [Restaurar arquivos e pastas excluídos](/files/restore-deleted)
- [Saia da conta e limpe seus dados no celular](/account/mobile-signout)
