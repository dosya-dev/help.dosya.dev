---
{
  "articleId": "hc-request-uploader-confirm-invite",
  "locale": "pt-br",
  "revision": 1,
  "title": "Verifique um convite de solicitação de arquivos antes de enviar",
  "summary": "Confirme remetente, espaço de trabalho, endereço do destinatário, regras da solicitação e comprovante de entrega final antes de enviar arquivos por um convite para clientes.",
  "category": "sharing",
  "articleSlug": "request-uploader-confirm-invite",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em src/pages/upload-request/[token].astro, apps/api/src/lib/email/file-request-templates.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/unlock.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/lib/upload-request/visitor.ts, apps/api/src/lib/upload-request/uploader-folder.ts e testes específicos de solicitações públicas. Confirmados: dados revelados por páginas bloqueadas e abertas, atribuição pelo token sem verificar a caixa de entrada, regras e referência visíveis, seleção versus comprovante de entrega, reconhecimento de envios anteriores e retirada definitiva pelo remetente original. A captura anterior da preparação temporária manual está obsoleta e foi removida na correção de envio automático abaixo. Correção pontual conferida no código em 2026-10-22 com base em src/pages/upload-request/[token].astro (addFiles, start, render, caminhos de cancelamento e comprovante de entrega), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts e testes específicos de solicitações públicas. Adições aceitas começam automaticamente, linhas ativas mostram porcentagem/bytes, cancelamento remove linhas ativas e Cancel all descarta linhas em espera. Capturas históricas de preparação temporária/pronto e mapas de fluxo de trabalho foram inspecionados visualmente. Referências obsoletas foram removidas. Imagens mantidas descrevem só o estado correspondente inspecionado. A data lastReviewed do artigo integral não mudou. Nenhuma solicitação ou envio em produção foi feito.",
  "related": [
    "hc-request-upload",
    "hc-request-password",
    "hc-request-troubleshoot",
    "hc-request-recipients",
    "hc-named-recipients"
  ],
  "keywords": [
    "verificar convite de solicitação de arquivos",
    "envio seguro de arquivos do cliente",
    "confirmar remetente da solicitação de envio",
    "link de envio do destinatário",
    "coleta segura de arquivos",
    "conferir regras da solicitação de arquivos",
    "comprovante de entrega"
  ],
  "sourceRevision": 4,
  "sourceHash": "4539f6d4288a41fb81d301e6651ba62b75847f9a9c2180b7070a6007d7d243db"
}
---
Um convite de solicitação de arquivos permite enviar arquivos ao espaço de trabalho dosya de outra pessoa sem entrar nele como membro. Confirme o remetente e o contexto antes de escolher arquivos. A URL individual é uma credencial que dá acesso a quem a possui: pode atribuir entregas ao endereço convidado, mas não prova quem abriu o e-mail.

## Etapas: confira a mensagem de convite

Use uma conversa anterior ou outro canal já estabelecido para confirmar que a pessoa ou organização esperava esses arquivos. No convite, compare:

- o nome do remetente
- o título e a mensagem da solicitação
- a validade informada, se houver
- o domínio de destino no link de envio.

A página de envio deve estar em dosya.dev. Uma página copiada, uma URL encurtada ou um domínio parecido não se torna confiável por usar a identidade visual do dosya. Não digite a senha da conta dosya, uma chave de API, uma chave de recuperação nem dados de pagamento em uma página de solicitação de arquivos.

Se a solicitação foi inesperada, contate o remetente por um endereço ou telefone conhecido em vez de só responder à mensagem nova.

## Verifique a página pública antes de selecionar arquivos

1. Abra a URL completa do convite em um navegador atualizado.
2. Leia o nome do espaço de trabalho no topo e a linha **Requested by**, se houver nome de solicitante.
3. **Confira a finalidade da solicitação.** Compare o título e a mensagem visíveis com o trabalho que você combinou entregar.
4. Confira **Sending as**. Em um convite individual, deve mostrar o e-mail esperado, e a página oculta o campo de e-mail livre.
5. Confira **Accepts**, **Per file** e **Slots**, se essas regras estiverem presentes.
6. Anote **Your folder** e **Your code** se o solicitante ativou pastas por remetente.
7. Guarde a **Reference** exibida se precisar descrever a solicitação ao remetente.
8. **Leia o destino do armazenamento.** Os arquivos vão ao armazenamento dosya do espaço de trabalho indicado. Só seus membros podem abri-los pelo espaço de trabalho.

O valor de destinatário na URL corresponde diretamente ao endereço registrado. Esse fluxo não envia código de verificação de seis dígitos por e-mail. Um convite encaminhado pode mostrar o endereço de outra pessoa e atribuir a ele o próximo envio concluído. Peça seu próprio convite se **Sending as** estiver errado.

## Desbloqueie uma solicitação protegida com segurança

Uma solicitação com senha mostra de início só um contexto limitado: o título, o solicitante, se disponível, e o espaço de trabalho de destino. Oculta a mensagem, as regras de arquivos e o seletor de envio.

Obtenha a senha da solicitação com o remetente pelo canal combinado. Ela não é sua senha da conta dosya. Digite-a em **Password**, conclua a verificação humana se aparecer e escolha **Unlock**.

São permitidas cinco tentativas por token da solicitação e IP do cliente em 15 minutos. Desbloquear com sucesso dá 30 minutos de acesso no navegador. Se aparecer **Your access timed out** durante a transferência, digite o segredo atual e selecione **Unlock and continue**.

Após desbloquear, repita as verificações de remetente, destinatário e regras de arquivos, pois esses dados estavam ocultos antes do desbloqueio.

## Confira os arquivos antes de adicionar e acompanhe This transfer

O envio dos arquivos aceitos começa assim que você os adiciona. Não há botão Upload final. Antes de confirmar a seleção, arrastar arquivos ou colá-los na página:

1. Confira cada nome de arquivo desejado e seu conteúdo no dispositivo. Exclua arquivos alheios ou confidenciais da seleção antes de adicioná-los.
2. **Confira os tamanhos da transferência.** Compare cada arquivo de origem com o limite por arquivo e respeite as vagas restantes.
3. **Inspecione os caminhos de pastas.** Confira a árvore de origem para incluir só os descendentes desejados.
4. Preencha **Your name (optional)** só se ajudar o destinatário. É texto livre, não verificado.
5. Selecione **Browse files**, **Choose a folder** ou a ação de fotos/câmera disponível no dispositivo de toque. Confirmar adiciona arquivos e inicia as linhas aceitas automaticamente.
6. Acompanhe **This transfer** para ver o progresso, os motivos de rejeição e as marcas de sucesso. Você pode remover uma linha em espera e cancelar uma ativa. Nem cancelar nem a ausência de comprovante de entrega provam que não há cópia no servidor.

Um nome de arquivo na lista não prova entrega. A transferência pode já estar em andamento. Ao retornar, use as linhas bem-sucedidas, o comprovante de entrega e as entregas anteriores para confirmar o resultado.

Para uma coleta desconhecida, uma amostra pequena e não confidencial pode confirmar a aceitação do formato esperado. Não use documentos de identidade, senhas nem segredos de produção como teste.

## Confirme o que o dosya recebeu

Durante a transferência, cada linha mostra os bytes e a porcentagem. A conclusão move o arquivo para o registro datado e gera um carimbo dizendo que o solicitante tem o arquivo ou os arquivos. O carimbo inclui o total de bytes recebidos, a data e a hora locais e a referência da solicitação.

Esse comprovante de entrega significa que o dosya registrou o arquivo para a solicitação. Não que o solicitante abriu, aprovou ou manteve o conteúdo.

Quando você retorna com a mesma URL de destinatário, o dosya pode mostrar arquivos anteriores associados ao endereço convidado em outro dispositivo. Já um visitante anônimo do link base é reconhecido por cookie. Ao mudar de navegador, você pode perder esse histórico anônimo.

Não reenvie um arquivo só porque não chegou confirmação por e-mail. Confira primeiro o comprovante de entrega na página ou peça ao proprietário que confira os detalhes da solicitação.

## Retire uma entrega feita por engano

Enquanto a solicitação estiver ativa, o controle de remoção junto a um item **Received** anterior permite ao remetente original retirá-lo. O dosya autoriza pelo token do destinatário e/ou cookie de visitante do navegador que fez o envio.

A remoção é definitiva. Exclui o arquivo, as versões e os links de compartilhamento associados, libera o armazenamento medido do espaço de trabalho e devolve a vaga da solicitação. Não move o item para **Excluídos**. O proprietário não pode restaurá-lo da lixeira.

O controle não retira arquivos de outro remetente. Também para de funcionar se a solicitação expirar ou for revogada. Contate o proprietário imediatamente se uma solicitação encerrada contiver uma entrega por engano.

Se o proprietário excluir depois por **Arquivos**, é diferente: a exclusão é reversível enquanto o arquivo estiver retido na lixeira, continua usando armazenamento do espaço de trabalho e não devolve a vaga da solicitação de arquivos.

## Pare e verifique por outro meio quando

- A solicitação chegar sem contexto prévio.
- Espaço de trabalho, solicitante, título ou finalidade diferirem da conversa.
- **Sending as** indicar outro endereço.
- A URL estiver incompleta, encurtada ou fora do domínio dosya esperado.
- As regras visíveis exigirem tipo de arquivo mais amplo ou mais dados que o combinado.
- A página pedir credenciais da conta em vez de uma senha só da solicitação.
- Aparecer **No request at this link**, **This request has expired** ou **This request was closed**.

Se a solicitação expirou, o proprietário pode definir um prazo futuro. Uma solicitação revogada não pode ser reativada. O proprietário deve emitir outro token.

## Solução de problemas

**A URL do convite abre, mas meu endereço não aparece.** Você pode estar com o link base ou um valor de destinatário inválido. Peça ao proprietário que reenvie o convite individual se a atribuição for importante.

**A página mostra o e-mail de outra pessoa.** Feche sem enviar. Um link de destinatário encaminhado registraria seus arquivos naquele endereço.

**Um arquivo selecionado foi rejeitado.** Siga a mensagem exata de extensão, tamanho, arquivo vazio ou vaga. Não disfarce o conteúdo mudando o sufixo.

**A conexão parou após o progresso começar.** Mantenha a página aberta. Em arquivos grandes, **Retry** pode reutilizar a sessão nessa página. Ao atualizá-la, você perde os objetos File selecionados no navegador. Confira o comprovante de entrega datado antes de recomeçar.

**Você não consegue confirmar o remetente.** Saia da página e contate a organização por um canal oficial em que já confia.

## Resultado esperado

O contexto corresponde ao combinado, **Sending as** mostra seu endereço esperado no convite individual, cada item selecionado cumpre as condições visíveis e o registro datado final identifica exatamente o que o dosya recebeu.

## Guias relacionados

- [Envie arquivos por uma solicitação de arquivos](/sharing/request-upload)
- [Desbloqueie uma solicitação com senha](/sharing/request-password)
- [Corrija um envio rejeitado ou incompleto](/sharing/troubleshoot-file-request)
- [Convide remetentes e acompanhe os envios](/sharing/request-recipients)
- [Verifique um convite de compartilhamento para destinatários definidos](/sharing/named-recipients)
