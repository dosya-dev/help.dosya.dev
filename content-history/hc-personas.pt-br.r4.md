---
{
  "articleId": "hc-personas",
  "locale": "pt-br",
  "revision": 4,
  "title": "Encontrar e nomear pessoas com Personas",
  "summary": "Ative o Personas no seu dispositivo, dê nomes às pessoas das fotos, corrija ou remova grupos e gerencie dados faciais criptografados e as configurações do espaço de trabalho.",
  "category": "files",
  "articleSlug": "personas",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-08, em apps/web/src/pages/personas/index.tsx, apps/web/src/pages/personas/first-run.tsx, apps/web/src/pages/personas/persona.tsx, apps/web/src/pages/settings/personas.tsx, apps/web/src/components/personas/name-field.tsx, apps/web/src/components/personas/progress-card.tsx, apps/web/src/components/layout/global-search.tsx, apps/web/src/i18n/messages/en.json e src/pages/biometric-data-policy.astro. Não foram testados a leitura de rostos no dispositivo, a sincronização entre dispositivos, a propagação de exclusões nem a precisão do reconhecimento. A política citada é a versão do repositório datada de 2026-11-01.",
  "related": [
    "hc-search-files",
    "hc-vault-overview",
    "hc-smart-search"
  ],
  "keywords": [
    "Personas do dosya",
    "pessoas nas fotos",
    "reconhecimento facial",
    "nomear pessoas",
    "dados biométricos",
    "no dispositivo"
  ],
  "sourceRevision": 2,
  "sourceHash": "92f6dcc09e7d2fc39a5bff146320bd92eac1bf2e9d81f4bf12f2fd1df408a8c5"
}
---
O Personas agrupa as fotos pelas pessoas que aparecem nelas, para você nomeá-las e encontrar as fotos delas depois. Ele está disponível em todos os planos, inclusive o Free, e fica desativado até você ativá-lo para você mesmo em um espaço de trabalho.

## Etapas: ativar o Personas

1. Selecione o espaço de trabalho e abra **Personas** na barra lateral de Arquivos. No app para celular, ele fica no menu lateral da aba **Arquivos**.
2. Selecione **Começar a ler neste dispositivo**.
3. Se solicitado, configure a senha do Vault ou desbloqueie com a senha que você já tem. Guarde o código de recuperação em um lugar seguro. [Saiba mais sobre o Vault](/files/vault-overview).
4. Deixe o dosya aberto em uma aba visível do navegador durante a leitura. O cartão de progresso mostra **… fotos lidas neste dispositivo**. Os celulares também podem ler em segundo plano (veja [Personas no celular](/files/personas-read-on-phone)), e o app para computador lê sempre que está aberto (veja [Personas no computador](/files/personas-read-on-computer)).

O resultado é só seu. Ativar o Personas não o ativa para os outros membros do espaço de trabalho nem compartilha seus nomes e grupos com eles.

Use **Pausar** e **Retomar** no cartão de progresso para controlar a leitura neste dispositivo. Se a página mostrar **Este navegador não consegue ler fotos. Seus outros dispositivos conseguem.** (ou **Este dispositivo não consegue ler fotos** nos apps), use outro dispositivo compatível para ler as fotos ou siga [Corrigir o Personas quando as fotos não estão sendo lidas](/files/personas-not-reading). Este navegador ainda pode exibir as pessoas encontradas pelos seus outros dispositivos.

O Personas lê as imagens estáticas a que você tem acesso. Ficam de fora vídeos, arquivos do Vault, fotos ocultas ou protegidas por senha, pastas bloqueadas, a lixeira e as pastas que você escolher ignorar.

## Nomear e encontrar uma pessoa

1. Abra uma pessoa em **Personas**.
2. Selecione **Adicionar nome** ao lado da pessoa sem nome.
3. Digite um nome de 1 a 60 caracteres e selecione **Salvar** ou pressione Enter. Use um nome que ainda não esteja atribuído a outra pessoa.
4. Use o campo de busca no topo do app ou pressione Command+K no Mac ou Ctrl+K no Windows. Digite o começo do nome e escolha a pessoa em **Pessoas**. [Saiba mais sobre a busca](/files/search-files).

Para renomear alguém, use o lápis ao lado do nome. Seus nomes e correções chegam aos seus próprios dispositivos conectados pelo índice criptografado de pessoas.

## Corrigir um grupo

Se uma foto tiver a pessoa errada, abra o menu **Opções da foto** dela e escolha **Não é esta pessoa** ou **Não é {name}**. Isso corrige o agrupamento sem excluir a foto.

Se dois grupos forem da mesma pessoa, abra um deles e selecione **Mesclar com…**. Escolha a pessoa correspondente e confira o nome e a capa descritos na caixa de diálogo de mesclagem.

Selecione **Trocar capa** para escolher a foto que representa a pessoa ou use **Usar como capa** no menu de uma foto.

## Remover uma pessoa ou excluir seu índice

Para remover uma pessoa, abra a página dela, selecione **Remover pessoa** e confirme em **Remover pessoa**. Os dados faciais e o nome dela saem do seu índice. As fotos continuam. O índice lembra os rostos removidos, para que ler as mesmas fotos de novo não traga a pessoa de volta imediatamente.

Para os controles do espaço de trabalho, abra **Configurações do Personas**:

- **Ler neste dispositivo** pausa ou retoma a leitura aqui.
- **Pastas ignoradas → Adicionar pasta** deixa as fotos dessa pasta fora do Personas.
- Desativar **Personas neste espaço de trabalho**, ou selecionar **Excluir minhas pessoas deste espaço de trabalho**, abre uma confirmação. **Desativar e excluir** remove suas pessoas, nomes e correções deste espaço de trabalho.

A exclusão chega aos seus outros dispositivos na próxima sincronização. Desativar o Personas não exclui as fotos.

## Dados faciais e privacidade

Os rostos são lidos no seu dispositivo. O reconhecimento facial não é executado nos servidores do dosya. Seu índice de pessoas é criptografado antes de sair do dispositivo, e o dosya não consegue ler os rostos, grupos ou nomes que guarda para a sincronização.

A senha do Vault ou o código de recuperação desbloqueia a chave desse índice. Se você perder os dois, o dosya não consegue recuperar os nomes e grupos. Seus dispositivos podem ler as fotos de novo para criar um novo índice.

Leia a [Política de dados biométricos](https://dosya.dev/biometric-data-policy/) para a explicação completa sobre dados faciais, acesso, exclusão e responsabilidades quando as fotos mostram outras pessoas. Pela política, dados criptografados excluídos podem continuar em backups de recuperação por até 30 dias.

## Resultado esperado

Depois que seu dispositivo lê as fotos elegíveis, o Personas mostra grupos que você pode nomear e corrigir. Seus próprios dispositivos podem sincronizar o índice criptografado sem compartilhar esses nomes com os outros membros do espaço de trabalho.

## Guias relacionados

- [Buscar arquivos no espaço de trabalho certo](/files/search-files)
- [Entenda o Vault do dosya](/files/vault-overview)
- [Encontrar arquivos com Smart Search](/files/smart-search)