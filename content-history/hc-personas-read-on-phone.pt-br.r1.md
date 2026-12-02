---
{
  "articleId": "hc-personas-read-on-phone",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ler fotos para o Personas no celular",
  "summary": "Escolha quando o app do dosya lê fotos para o Personas, mantenha a leitura em segundo plano no iPhone ou no Android e acompanhe o progresso e os motivos de espera.",
  "category": "files",
  "articleSlug": "personas-read-on-phone",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/mobile/app/personas/index.tsx, apps/mobile/src/personas/PersonasSettings.tsx, apps/mobile/src/personas/ProgressCard.tsx, apps/mobile/src/personas/FirstRun.tsx, apps/mobile/src/personas/device/gate.ts, apps/mobile/src/personas/device/settings.ts, apps/mobile/src/personas/device/background.ts, apps/mobile/src/personas/device/background-strings.ts, apps/mobile/src/personas/device/models.ts, apps/mobile/src/personas/device/engine-host.ts, apps/mobile/modules/dosya-personas-background/index.ts, apps/mobile/src/files/menu/MenuSections.tsx e apps/mobile/src/i18n/messages/en.json. Não foram testados a leitura em segundo plano em um iPhone ou celular Android real, a leitura contínua do iOS 26, a notificação do Android, o consumo de bateria e a versão das lojas que traz essas configurações.",
  "related": [
    "hc-personas",
    "hc-personas-not-reading",
    "hc-personas-read-on-computer",
    "hc-mobile-vault-unlock"
  ],
  "keywords": [
    "Personas no celular",
    "Personas em segundo plano",
    "quando o Personas lê",
    "ler fotos durante o carregamento",
    "Personas e bateria",
    "Personas e dados móveis"
  ],
  "sourceRevision": 1,
  "sourceHash": "36e7dacc25ef2597a66c4f6d65537b586e666a1aad39f7e38543477c007e4c70"
}
---
No celular, o próprio app do dosya lê suas fotos para o Personas. Você decide quando ele pode fazer isso: só enquanto o app está na tela, enquanto o celular carrega ou a qualquer hora. O celular também verifica o Wi-Fi, a bateria e a temperatura, para que a leitura não consuma seu plano de dados nem deixe você sem bateria.

Estas configurações valem só para este celular. Seu computador e seus outros celulares mantêm as próprias escolhas.

## Antes de começar

- Entre no app do dosya e selecione o espaço de trabalho cujas fotos você quer agrupar.
- Ative o Personas para você nesse espaço de trabalho. Os primeiros passos estão em [Encontrar e nomear pessoas com Personas](/files/personas).
- Tenha em mãos a senha do Vault ou o código de recuperação. O Personas usa essa senha para proteger suas pessoas. Veja [Desbloquear o Vault no celular](/files/mobile-vault-unlock).
- Abra o Personas uma vez com o app em primeiro plano e com conexão. No primeiro uso, o app baixa cerca de 40 MB de arquivos de que precisa para ler rostos, e só faz isso enquanto está aberto.

## Etapas: abrir o Personas e as configurações dele

1. Na aba **Arquivos**, abra o menu lateral e toque em **Personas**.
2. Se aparecer **Encontre pessoas nas suas fotos**, toque em **Começar a ler neste dispositivo**. Configure ou desbloqueie o Vault se o app pedir.
3. Toque na engrenagem no canto superior. O nome dela para leitores de tela é **Configurações do Personas**.

## Etapas: escolher quando o celular lê

1. Em **Configurações do Personas**, encontre **Quando o Personas lê**.
2. Escolha quando o celular pode ler fotos:
   - **Só com o dosya aberto**: a leitura acontece só enquanto o app está na tela. O celular também precisa estar no carregador.
   - **Durante o carregamento**: o padrão. A leitura acontece com o app aberto ou em segundo plano, desde que o celular esteja carregando.
   - **Sempre**: a leitura acontece também na bateria. Ela espera quando a bateria está abaixo de 20% e o celular está fora da tomada, ou quando o Modo de Baixa Energia está ativado.
3. Decida sobre **Usar dados móveis**. A opção começa desativada, ou seja, as fotos só são lidas no Wi-Fi. Ative-a para permitir a leitura pela conexão móvel.

Qualquer que seja a opção, a leitura espera enquanto o celular estiver quente. A leitura em segundo plano também espera enquanto o dosya está tocando música ou áudio.

## iPhone: leitura em segundo plano

Com **Durante o carregamento** ou **Sempre**, o iPhone decide quando o dosya ganha tempo em segundo plano. Na prática, isso acontece principalmente à noite, enquanto o celular carrega, então o progresso pode chegar em lotes.

- Se **A Atualização em Segundo Plano está desativada para o dosya** aparecer abaixo das opções, toque em **Abrir ajustes** e ative a Atualização em Segundo Plano para o dosya.
- No iOS 26 ou posterior com **Sempre**, o cartão de progresso na tela do Personas oferece **Continuar lendo em segundo plano**. Toque nele antes de sair do app. O iPhone então mostra **Lendo fotos para o Personas** com uma contagem enquanto continua.
- Evite fechar o dosya deslizando-o para fora do seletor de apps. Se fizer isso, o iPhone pode deixar de dar tempo em segundo plano a ele.

## Android: leitura em segundo plano

- Quando você escolhe **Durante o carregamento** ou **Sempre** pela primeira vez, o dosya pede uma vez permissão para enviar notificações. Permita. O Android exige uma notificação visível para que o app continue lendo em segundo plano.
- Durante a leitura, uma notificação mostra **Lendo fotos para o Personas** com uma contagem. O botão **Pausar** dela pausa o Personas neste celular.
- Se aparecer **Toque para continuar lendo fotos para o Personas**, toque nela. O app abre e continua.
- Se **As notificações do dosya estão desativadas** ou o aviso de bateria aparecer abaixo das opções, toque em **Abrir ajustes** e permita que o dosya funcione em segundo plano. Cada fabricante dá um nome diferente a esses controles.

Os mesmos limites de bateria do celular também podem atrasar o backup. [Conferir restrições de bateria que pausam o backup](/files/mobile-backup-battery-restrictions) explica cada um.

## Acompanhar o progresso

- O cartão no topo da tela do Personas mostra **… de … fotos lidas neste dispositivo**, uma barra de progresso e **Pausar** ou **Retomar**.
- Abaixo da barra, **Continua lendo em segundo plano durante o carregamento** ou **Continua lendo em segundo plano** confirma que a leitura em segundo plano está configurada.
- Se a contagem parar, o cartão informa o que está aguardando, como **Aguardando Wi-Fi** ou **Aguardando um carregador**.
- Em **Configurações do Personas**, a linha **Última leitura em segundo plano** mostra quando o celular leu em segundo plano pela última vez e quantas fotos processou.
- O cartão some quando todas as fotos forem lidas.

As fotos mais recentes são lidas primeiro. Uma pessoa aparece quando o rosto dela foi encontrado em pelo menos 3 fotos.

## Resultado esperado

O celular lê as fotos nas condições que você escolheu, a contagem no cartão do Personas aumenta com o tempo e novas pessoas aparecem na grade. As fotos lidas por este celular entram no seu índice criptografado de pessoas, então seus outros dispositivos veem as mesmas pessoas.

## Guias relacionados

- [Encontrar e nomear pessoas com Personas](/files/personas)
- [Corrigir o Personas quando as fotos não estão sendo lidas](/files/personas-not-reading)
- [Ler fotos para o Personas no computador](/files/personas-read-on-computer)
- [Desbloquear o Vault no celular](/files/mobile-vault-unlock)
- [Conferir restrições de bateria que pausam o backup](/files/mobile-backup-battery-restrictions)