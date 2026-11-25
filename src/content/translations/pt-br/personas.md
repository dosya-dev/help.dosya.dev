---
{
  "articleId": "hc-personas",
  "locale": "pt-br",
  "revision": 3,
  "title": "Encontrar e nomear pessoas com Personas",
  "summary": "Ative Personas no dispositivo, nomeie pessoas, corrija grupos e gerencie dados faciais criptografados.",
  "category": "files",
  "articleSlug": "personas",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Rascunho em português do Brasil preparado em 08-11-2026 com base na revisão 1 do guia em inglês. As verificações do comportamento do produto estão registradas no campo de verificação do guia em inglês. Esta tradução não foi testada com uma conta real nem em um dispositivo físico e ainda precisa de revisão humana por falante nativo.",
  "related": [
    "hc-search-files",
    "hc-vault-overview",
    "hc-smart-search"
  ],
  "keywords": [
    "Personas",
    "pessoas nas fotos",
    "reconhecimento facial",
    "nomear pessoas",
    "dados biométricos",
    "no dispositivo"
  ],
  "sourceRevision": 1,
  "sourceHash": "cee6866a6b055f430809dbf05e07ae0b2d01f110777d55a2190c7b39bcc49dac"
}
---
Personas agrupa as fotos de acordo com as pessoas que aparecem nelas para você nomeá-las e encontrá-las depois. Está disponível em todos os planos, inclusive Free, e permanece desligado até você ativá-lo num espaço de trabalho.

## Etapas: ative Personas

1. Selecione o espaço de trabalho e abra **Personas** na barra lateral de Arquivos.
2. Selecione **Começar a ler neste dispositivo**.
3. Se solicitado, configure a senha do Vault ou desbloqueie o Vault com a senha existente. Guarde a chave de recuperação em local seguro. [Saiba mais sobre Vault](/files/vault-overview).
4. Deixe o dosya aberto enquanto o dispositivo lê as fotos. O cartão de progresso mostra quantas fotos foram analisadas.

O resultado pertence a você. Ativar Personas não o ativa para outros membros nem compartilha seus nomes e grupos com eles.

Use **Pausar** e **Retomar** no cartão para controlar a leitura neste dispositivo. Se o navegador informar que não consegue ler fotos, use outro dispositivo compatível. Este navegador ainda pode exibir as pessoas fornecidas pelos outros dispositivos.

Personas lê imagens estáticas às quais você tem acesso. Exclui vídeos, arquivos do Vault, fotos ocultas ou protegidas por senha, pastas bloqueadas, Lixeira e pastas que você escolheu ignorar.

## Nomeie e encontre uma pessoa

1. Abra uma pessoa em **Personas**.
2. Selecione **Adicionar nome** ao lado de quem está sem nome.
3. Digite de 1 a 60 caracteres e selecione **Salvar** ou pressione Enter. Não use nome já atribuído a outra pessoa.
4. Use o campo de busca do aplicativo, Command+K no Mac ou Ctrl+K no Windows. Digite o começo do nome e escolha a pessoa em **Pessoas**. Veja [busca de arquivos](/files/search-files).

Para renomear, use o lápis ao lado do nome. Seus nomes e correções são sincronizados entre seus dispositivos conectados pelo índice criptografado de pessoas.

## Corrija um grupo

Se a foto contiver a pessoa errada, abra **Opções da foto** e escolha **Não é esta pessoa** ou **Não é {name}**. O grupo é corrigido sem excluir a foto.

Se dois grupos forem da mesma pessoa, abra um deles, selecione **Mesclar com…**, escolha o outro e confira nome e capa no diálogo.

Use **Trocar capa** para escolher a foto da pessoa ou **Usar como capa** no menu de uma foto.

## Remova uma pessoa ou seu índice

Para remover uma pessoa, abra a página, selecione **Remover pessoa** e confirme. Nome e dados faciais saem do seu índice; as fotos permanecem. O índice lembra os rostos removidos para que reler as mesmas fotos não recrie imediatamente essa pessoa.

Em **Configurações do Personas**:

- **Ler neste dispositivo** pausa ou retoma a leitura aqui.
- **Pastas ignoradas → Adicionar pasta** retira as fotos dessa pasta do Personas.
- Desligar **Personas neste espaço de trabalho** ou escolher **Excluir minhas pessoas deste espaço de trabalho** abre uma confirmação. **Desativar e excluir** remove pessoas, nomes e correções desse espaço.

A exclusão chega aos outros dispositivos na próxima sincronização. Desligar Personas não exclui fotos.

## Dados faciais e privacidade

Os rostos são analisados no dispositivo. O reconhecimento facial não é executado nos servidores do dosya. O índice de pessoas é criptografado antes de sair do dispositivo. O dosya não pode ler os rostos, grupos ou nomes armazenados para sincronização.

A senha do Vault ou a chave de recuperação desbloqueia a chave desse índice. Se você perder ambas, o dosya não recupera nomes e grupos. Seus dispositivos podem ler as fotos novamente e criar outro índice.

Leia a [Política de Dados Biométricos](https://dosya.dev/biometric-data-policy/) para detalhes sobre dados faciais, acesso, exclusão e responsabilidades quando as fotos mostram outras pessoas. Dados criptografados excluídos podem permanecer em backups de recuperação por até 30 dias, conforme a política.

## Resultado esperado

Após ler fotos elegíveis, Personas mostra grupos para nomear e corrigir. Seus dispositivos sincronizam o índice criptografado sem compartilhar nomes com outros membros.

## Guias relacionados

- [Buscar arquivos no espaço certo](/files/search-files)
- [Entender o Vault](/files/vault-overview)
- [Encontrar arquivos com Smart Search](/files/smart-search)
