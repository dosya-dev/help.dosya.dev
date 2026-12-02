---
{
  "articleId": "hc-personas-not-reading",
  "locale": "pt-br",
  "revision": 2,
  "title": "Corrigir o Personas quando as fotos não estão sendo lidas",
  "summary": "Faça o Personas voltar a ler quando a contagem de fotos trava, o navegador não consegue ler, o Vault está bloqueado ou faltam nos grupos pessoas e fotos que você esperava.",
  "category": "files",
  "articleSlug": "personas-not-reading",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em apps/web/src/pages/personas/index.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/lib/personas-device/engine-host.ts, apps/web/src/lib/personas-device/reader.ts, apps/web/src/lib/personas-device/ports.ts, apps/mobile/src/personas/ProgressCard.tsx, apps/mobile/src/personas/progress.ts, apps/mobile/src/personas/PersonasSettings.tsx, apps/mobile/src/personas/device/gate.ts, apps/desktop/src/renderer/lib/personas-device/engine-host.ts, packages/personas-engine/src/engine.ts, packages/personas-engine/src/group.ts e nos catálogos en.json da web e do app para celular. Nenhum dispositivo travado, Vault bloqueado, pasta ignorada ou sincronização entre dispositivos foi reproduzido.",
  "related": [
    "hc-personas",
    "hc-personas-read-on-phone",
    "hc-personas-read-on-computer",
    "hc-vault-overview"
  ],
  "keywords": [
    "Personas não funciona",
    "Personas travado",
    "Este navegador não consegue ler fotos",
    "Personas pausado",
    "fotos faltando no Personas",
    "Personas em novo dispositivo"
  ],
  "sourceRevision": 2,
  "sourceHash": "b808e4b3dd5dd6cab8adf5c2f5f589c0b1b439a067814f0f2257dde16fb39f2e"
}
---
O Personas lê as fotos nos seus próprios dispositivos, então, quando nada parece acontecer, a causa quase sempre está no dispositivo à sua frente. Comece pelo cartão de progresso no topo da página do Personas. Ele mostra a contagem deste dispositivo e, no celular, o que a leitura está aguardando.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" alt="Quatro painéis: retomar um cartão pausado, trazer a aba do navegador para a frente, ler no celular o motivo da espera e conferir o Vault e as pastas ignoradas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Na maioria das vezes, a leitura para por causa de um cartão pausado, de uma aba oculta ou de um celular esperando o carregador ou o Wi-Fi. <a class="workflow-map-full" href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O cartão diz que este navegador ou dispositivo não consegue ler fotos

A mensagem é **Este navegador não consegue ler fotos. Seus outros dispositivos conseguem.** no navegador, ou **Este dispositivo não consegue ler fotos. Seus outros dispositivos sim.** nos apps.

1. No navegador, atualize-o para a versão mais recente ou tente outro. Navegadores antigos ou com alguns recursos desativados não conseguem executar o leitor de rostos.
2. Leia em outro dispositivo. O app para computador é a opção mais rápida. Veja [Ler fotos para o Personas no computador](/files/personas-read-on-computer).

Aqui você continua vendo e nomeando as pessoas que seus outros dispositivos encontrarem.

## Etapas: fazer a contagem parada voltar a subir

Confira estes pontos na ordem:

1. **Pausado.** Se o cartão mostrar **Retomar**, selecione essa opção. Abra também **Configurações do Personas** e confira se **Ler neste dispositivo** está ativado.
2. **Aba do navegador oculta.** O navegador só lê enquanto a aba do dosya está visível. Traga a aba para a frente e deixe-a lá, ou passe para o app para computador, que continua lendo enquanto está aberto.
3. **Celular aguardando.** No celular, o cartão informa o motivo abaixo da barra de progresso. Use a tabela abaixo.
4. **Ainda contando.** **Procurando suas fotos** significa que o dispositivo está listando as fotos do espaço de trabalho. Bibliotecas grandes levam um tempo até a contagem aparecer.

| Mensagem no celular | O que fazer |
| --- | --- |
| **Aguardando Wi-Fi** | Conecte-se a um Wi-Fi ou ative **Usar dados móveis** em **Configurações do Personas**. |
| **Aguardando um carregador** | Ligue o celular no carregador ou escolha **Sempre** em **Quando o Personas lê**. Isso também vale com **Só com o dosya aberto**. |
| **Em espera: bateria abaixo de 20%** | Carregue o celular. Mesmo com **Sempre**, a leitura não acontece com a bateria abaixo de 20%. |
| **Em espera: Modo de Baixa Energia ativado** | Desative o Modo de Baixa Energia ou ligue o celular na tomada e passe para **Durante o carregamento**. |
| **Aguardando o celular esfriar** | Deixe o celular esfriar. A leitura recomeça sozinha. |

Se o celular lê com o app aberto, mas nunca em segundo plano, siga as seções sobre iPhone e Android em [Ler fotos para o Personas no celular](/files/personas-read-on-phone).

## O Personas pede a senha do Vault

O Personas mantém suas pessoas protegidas com a chave do Vault. Se aparecer **Desbloqueie com sua senha do Vault para abrir suas pessoas neste dispositivo.** (ou **neste navegador.**), desbloqueie o Vault com a senha do Vault ou o código de recuperação. Nada é lido nem mostrado nesse dispositivo até você fazer isso. [Entenda o Vault do dosya](/files/vault-overview) explica a senha e o código de recuperação.

Se aparecer **O Personas usa sua senha do Vault para proteger suas pessoas. Configure o Vault para continuar.**, sua conta ainda não tem um Vault. Configure-o nessa tela.

## Um novo dispositivo ainda não mostra ninguém

1. Abra **Personas** no novo dispositivo e desbloqueie o Vault quando solicitado.
2. Espere um pouco. Seus nomes, grupos e correções chegam pelo seu índice criptografado de pessoas, então as pessoas encontradas nos seus outros dispositivos aparecem sem uma nova leitura.
3. Se você acabou de ativar o Personas e nenhum dispositivo leu nada ainda, comece a leitura neste dispositivo ou em outro.

## Faltam pessoas ou fotos que você esperava

- **Menos de 3 fotos.** Uma pessoa só aparece depois que o rosto dela é encontrado em pelo menos 3 fotos. Até lá, a página pode mostrar **Nenhuma pessoa encontrada ainda**.
- **Ainda não lidas.** As fotos mais recentes são lidas primeiro, e as mais antigas vêm depois. Confira o cartão de progresso.
- **Deixadas de fora de propósito.** Vídeos, arquivos do Vault, fotos e pastas ocultas ou bloqueadas e a lixeira nunca são lidos.
- **Pasta ignorada.** Abra **Configurações do Personas** e confira **Pastas ignoradas**. Remova uma pasta da lista para que as fotos dela sejam lidas.
- **Movidas ou ocultadas depois.** Uma foto que vai para a lixeira, para uma pasta ignorada ou para uma pasta oculta ou bloqueada sai de todas as pessoas em que estava.
- **Grupo errado.** Use **Não é esta pessoa** ou **Mesclar**, como explica [Encontrar e nomear pessoas com Personas](/files/personas).

## Resultado esperado

O cartão de progresso volta a contar em pelo menos um dispositivo ou informa exatamente o que está aguardando. As pessoas que você espera aparecem quando fotos suficientes delas forem lidas.

## Guias relacionados

- [Encontrar e nomear pessoas com Personas](/files/personas)
- [Ler fotos para o Personas no celular](/files/personas-read-on-phone)
- [Ler fotos para o Personas no computador](/files/personas-read-on-computer)
- [Entenda o Vault do dosya](/files/vault-overview)