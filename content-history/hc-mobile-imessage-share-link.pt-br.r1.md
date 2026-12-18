---
{
  "articleId": "hc-mobile-imessage-share-link",
  "locale": "pt-br",
  "revision": 1,
  "title": "Envie um link do dosya pelo app Mensagens",
  "summary": "Use o app dosya na gaveta do app Mensagens do iPhone para escolher um arquivo do espaço de trabalho e colocar um link de compartilhamento na conversa, com validade e senha opcional.",
  "category": "sharing",
  "articleSlug": "mobile-imessage-share-link",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em apps/mobile/targets/imessage/{MessagesViewController,MessagesRootView,ShareLinkService,expo-target.config}.swift/js, apps/mobile/targets/_ui/{BrowserView,BrowserModel}.swift, apps/mobile/targets/_core/{APIClient,AppLock}.swift, apps/mobile/app.config.ts e apps/api/src/lib/share/create.ts. Não testado num iPhone físico: o nome e a posição do botão de apps do Mensagens vêm do iOS e variam entre versões, e a prévia da página de compartilhamento mostrada aos destinatários não foi verificada.",
  "related": [
    "hc-mobile-share",
    "hc-revoke-link",
    "hc-link-expiry",
    "hc-password-link",
    "hc-mobile-biometric-lock"
  ],
  "keywords": [
    "dosya no iMessage",
    "enviar link do dosya pelo Mensagens",
    "app do dosya para iMessage",
    "compartilhar link de arquivo pelo Mensagens do iPhone",
    "gaveta do Mensagens dosya",
    "Desbloquear dosya.dev no Mensagens",
    "validade e senha do link no iMessage"
  ],
  "sourceRevision": 1,
  "sourceHash": "e6bba68d4e837a480d30a1824648ae37dde0334ff19874de81339f26e2cfbbe4"
}
---
O app dosya para iPhone inclui um pequeno app para o Mensagens. Com ele, você navega pelos seus espaços de trabalho dentro de uma conversa, toca num arquivo e recebe um link de compartilhamento já digitado no campo da mensagem. O arquivo em si não é anexado: os destinatários recebem um link, então funciona tanto no iMessage quanto por SMS e com pessoas que usam outros celulares.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" alt="Quatro painéis: abrir o dosya pela gaveta de apps do Mensagens, escolher um arquivo, definir as opções do link e enviar o link." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tocar num arquivo cria um novo link de compartilhamento e o coloca na sua mensagem, pronto para enviar. <a class="workflow-map-full" href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Entre no app dosya no mesmo iPhone. O app do Mensagens usa essa mesma conta. Se você não estiver conectado, ele mostra “Entre no dosya para usar aqui.” com o botão **Abrir o dosya**.

Sua função no espaço de trabalho precisa de permissão para criar links de compartilhamento, e as regras que um administrador definiu para links continuam valendo. Espaços de trabalho do Vault e pastas dentro de uma pasta bloqueada não aparecem na lista.

## Encontre seu arquivo

Quando você participa de mais de um espaço de trabalho, o nome do espaço de trabalho no topo é um menu. No nível superior de um espaço de trabalho, você vê **Recentes**, com os arquivos mais novos, seguido das pastas e de **Nesta pasta**. Arraste a gaveta para cima até a altura total para ver o campo **Pesquisar**. O Mensagens lembra o espaço de trabalho do qual você enviou por último.

## Ajustes do link

A barra abaixo da lista mostra o que o próximo link vai usar, por exemplo “Expira · Padrão”. Toque em **Opções** para abrir **Ajustes do link**:

- **Expira:** **Padrão** (a configuração do próprio espaço de trabalho), **24 horas**, **7 dias**, **30 dias**, **90 dias** ou **Nunca**. No plano Free, os links valem por até 7 dias, seja qual for a sua escolha.
- **Senha (opcional):** pelo menos 8 caracteres. Ela vale só para o próximo link e depois é apagada, enquanto a validade escolhida continua.

Depois de um envio, a barra mostra a data de validade que o link realmente recebeu.

## Etapas

1. Abra uma conversa no Mensagens e toque no botão de apps ao lado do campo da mensagem.
2. Escolha **dosya** na lista de apps.
3. Escolha o espaço de trabalho no menu do topo e abra a pasta onde está o arquivo.
4. Toque em **Opções** se quiser outra validade ou uma senha e depois toque em **Fechar**.
5. Toque no arquivo. Um indicador de carregamento aparece na linha enquanto o link é criado, e então o link aparece no campo da mensagem.
6. Toque em Enviar no Mensagens e confira se a barra mostra a validade esperada.

Cada toque cria um link separado. Para desativar um deles depois, revogue-o como qualquer outro link de compartilhamento.

## Com o Bloqueio ativado

Quando o **Bloqueio** está configurado no dosya e o app está bloqueado, a gaveta do Mensagens mostra um cadeado e **Desbloquear dosya.dev** no lugar dos nomes dos seus espaços de trabalho e pastas. Toque em **Abrir o dosya**, desbloqueie o app e volte para a conversa. Nenhum link é criado enquanto o bloqueio estiver ativo.

## Resultado esperado

O campo da mensagem contém um link do dosya, a pessoa o recebe quando você toca em Enviar, e a barra abaixo da lista mostra a validade real do link.

## Guias relacionados

- [Compartilhe um arquivo dosya pelo celular](/sharing/mobile-share)
- [Revogue um link de compartilhamento](/sharing/revoke-link)
- [Defina a validade do link e confira quando ele vence](/sharing/link-expiry)
- [Proteja um link de compartilhamento de arquivos com senha](/sharing/password-link)
- [Configure o PIN do app e ative a biometria](/account/mobile-biometric-lock)
