---
{
  "articleId": "hc-request-upload",
  "locale": "pt-br",
  "revision": 1,
  "title": "Envie arquivos por uma solicitação de arquivos",
  "summary": "Envie arquivos sem uma conta dosya, cumpra as regras de extensão, tamanho e vagas da solicitação, recupere transferências interrompidas e guarde o comprovante de entrega.",
  "category": "sharing",
  "articleSlug": "request-upload",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/pages/api/upload-request/[token]/unlock.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts, apps/api/src/lib/upload-request/guard.ts, apps/api/src/lib/upload-request/visitor.ts e testes unitários específicos de upload-request. Verificados: opções de origem, estados exatos de encerramento e erro, três arquivos e três partes em transferências simultâneas, limite de 50 MiB para envio em várias partes, partes de 10 MiB, reutilização da sessão só na mesma página com todas as requisições de partes reiniciadas em um, confirmação pelo servidor de partes registradas sem outro envio ao object storage, recuperação de respostas perdidas de resultado incerto pelas entregas anteriores e pelo comprovante de entrega, tentativa de abortar envio em várias partes e liberar vaga sem garantia de sucesso, resultados do cancelamento com sessão concluída ou autorização expirada, autorizações de acesso por senha de 30 minutos, identidade de visitante de 30 dias, verificações de vaga, extensão, tamanho, cota e bloqueio de pasta no servidor, conteúdo do comprovante de entrega e exclusão por retirada. A captura anterior da preparação temporária está obsoleta e foi removida na correção de envio automático abaixo. A captura do comprovante de entrega ainda ilustra o carimbo correspondente. Correção pontual do envio automático conferida no código em 2026-10-22 com base em src/pages/upload-request/[token].astro (addFiles, start, render, caminhos de cancelamento e comprovante), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts e testes específicos de solicitações públicas. Adições aceitas começam automaticamente, linhas ativas mostram porcentagem/bytes, cancelamento remove linhas ativas e Cancel all descarta as linhas em espera. Capturas históricas de preparação temporária/pronto e mapas de fluxo de trabalho foram inspecionados visualmente. Referências obsoletas foram removidas. Imagens mantidas descrevem só o estado correspondente inspecionado. A data lastReviewed do artigo integral não mudou. Nenhuma solicitação ou envio em produção foi feito.",
  "related": [
    "hc-file-request",
    "hc-request-limits",
    "hc-request-password",
    "hc-request-recipients",
    "hc-request-troubleshoot",
    "hc-request-uploader-save-receipt"
  ],
  "keywords": [
    "enviar arquivos sem conta",
    "envio por solicitação de arquivos do cliente",
    "envio de visitante à nuvem",
    "limites da solicitação de arquivos",
    "retomar envio de arquivo solicitado",
    "comprovante de entrega de arquivos",
    "enviar pasta ao dosya"
  ],
  "sourceRevision": 4,
  "sourceHash": "1301f0cacd1b61efeacdaf4c808e61dbf67a986f455d1ec32afabcc9c3e31b55"
}
---
Uma solicitação de arquivos dosya permite enviar arquivos à pasta na nuvem escolhida pelo remetente sem criar uma conta. O envio dos arquivos aceitos começa assim que você os adiciona. Não há botão Upload separado. Confira a solicitação e os arquivos de origem selecionados antes de adicioná-los. O remetente recebe um arquivo após a linha terminar e a página mostrar um comprovante de entrega carimbado.

## Etapas

### Verifique a solicitação antes de enviar

- Confirme o remetente por um canal confiável se o link foi inesperado.
- Leia o nome do espaço de trabalho e do solicitante, o título, a mensagem e as condições exibidas.
- Confira as extensões aceitas, o tamanho máximo por arquivo e as vagas da solicitação restantes.
- Mantenha a página aberta até cada linha desejada indicar o recebimento ou mostrar uma falha clara.
- Use o arquivo de origem real. Mudar a extensão não converte o conteúdo.

Uma página expirada diz **This request has expired**. Uma revogada diz **This request was closed**. Uma URL desconhecida ou quebrada diz **No request at this link**. Nos três casos, peça um link atual ao remetente em vez de insistir no endereço antigo.

### Desbloqueie uma solicitação protegida

1. Digite a senha da solicitação em **Password** e escolha **Unlock**.
2. Se estiver errada, a página mostra o erro do servidor sem revelar as regras da solicitação.
3. **Too many attempts. Unlocking is paused for 15 minutes - ask the sender for the password rather than guessing.** Pare de digitar senhas até a pausa terminar.

A autorização de acesso por senha dura 30 minutos. Se expirar durante uma transferência, a página mostra **Your access timed out** e **Unlock and continue**. Digitar a senha atual retoma os arquivos restantes. Linhas já recebidas não são reenviadas.

### Adicione arquivos ou uma pasta

1. Antes de adicionar arquivos, preencha **Your name (optional)** se for útil. Em um link público, você também pode preencher **Your email (optional)**. Esses dados digitados não comprovam uma identidade verificada.
2. Se o remetente ativou pastas por remetente, confira **Your folder** e **Your code**. O dosya usa esses dados para separar entregas sem revelar a árvore do espaço de trabalho.
3. Confira os nomes, o conteúdo, os tamanhos e a árvore de pastas no seletor do dispositivo antes de confirmar. No computador, use **Drop files here**, **Browse files** ou **Choose a folder**. Dispositivos de toque compatíveis oferecem **Photo library**, **Take a photo** e **Browse files**. Arrastar ou colar arquivos também os adiciona imediatamente.
4. O envio dos arquivos aceitos começa automaticamente. Acompanhe **This transfer**: linhas ativas mostram porcentagem e bytes transmitidos. Linhas rejeitadas mantêm o motivo.
5. Remova uma linha em espera ou rejeitada adicionada por engano com o controle anunciado como **Remove _filename_**. Uma linha ativa oferece **Cancel _filename_**. O envio pode já ter começado. Cancelar não garante que nenhum byte chegou ao servidor. Confira o comprovante de entrega ou envios anteriores antes de decidir se precisa retirar o arquivo.

Uma pasta selecionada mantém subpastas relativas seguras dentro do destino escolhido pelo remetente. Um caminho que tenta sair dele é recusado com **That folder path is not accepted - upload the files directly instead.**

### Envie e aguarde o comprovante de entrega

1. Adicionar arquivos aceitos inicia a fila automaticamente. Mantenha a página aberta. Não há botão Upload com contagem para pressionar.
2. Acompanhe os bytes transmitidos e a porcentagem de cada linha. A página envia até três arquivos por vez.
3. Use **Cancel** na linha para parar a transferência e removê-la. **Cancel all** cancela transferências ativas e remove linhas em espera. Para reenviar um arquivo cancelado, adicione-o novamente só após conferir que não há cópia já recebida.
4. Em uma linha com falha, leia a mensagem exata e escolha **Retry** só após corrigir a causa.
5. Aguarde o carimbo verde dizendo que o solicitante **has this file** ou **has these _N_ files**. Ele inclui o tamanho total recebido, a data e a hora locais e uma referência dos primeiros 12 caracteres do token da solicitação.
6. Escolha **Add more files** só se houver vagas e você quiser outra entrega.

<figure class="help-screenshot">
  <a href="/screenshots/request-upload-receipt-2026-10-12.webp"><img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="Solicitação de arquivos dosya concluída com comprovante de entrega verde que identifica solicitante, horário de recebimento, tamanho total e referência." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>O comprovante de entrega carimbado sinaliza a entrega. Um nome na fila ou porcentagem de progresso, por si só, não prova que o remetente recebeu o arquivo na nuvem. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Arquivos grandes e novas tentativas

Arquivos de até 50 MiB usam uma requisição. Uma queda de conexão pode mostrar **The connection dropped. Nothing was saved.**, mas essa mensagem do cliente não prova que o servidor falhou antes de registrar o arquivo e perder a resposta. Ao retornar, confira o comprovante de entrega e a lista de entregas anteriores. Peça ao remetente que confira o destino antes de repetir um envio de resultado incerto. Se não houver cópia recebida, **Retry** reenvia o arquivo inteiro.

Arquivos acima de 50 MiB usam envio retomável em várias partes de 10 MiB. A página envia até três partes de um arquivo ao mesmo tempo. Enquanto a mesma página carregada mantém o arquivo de origem e o ID da sessão, **Retry** reutiliza a sessão, mas reinicia as requisições de partes na parte 1. O navegador repete todas as requisições. Para um número de parte já registrado, o servidor devolve o resultado armazenado sem reenviar esses bytes ao object storage. A conclusão confere o total recebido antes de registrar o arquivo. Ao atualizar a página, você perde a fila em memória, os bytes de origem e o contexto de nova tentativa. Selecionar novamente inicia outro envio, sem retomar aquela sessão. Um erro após a requisição final de conclusão deixa o resultado incerto. Antes de escolher **Retry**, abra a mesma solicitação em outra aba para conferir entregas anteriores e consulte o remetente se nenhum comprovante de entrega confirmar o resultado.

Cancelar ou descartar uma linha de envio em várias partes interrompe as requisições do navegador e tenta abortar o envio no servidor, sem garantia de sucesso. Um aborto aceito tenta duas gravações separadas: encerrar a sessão e liberar a vaga da solicitação reservada. Qualquer uma pode ficar pendente. Cancelar localmente ou receber uma resposta de sucesso ao abortar não garante recuperar a vaga imediatamente. Uma autorização de acesso por senha expirada pode impedir essas gravações. Uma sessão já concluída retorna conflito, pois seu arquivo armazenado mantém legitimamente a vaga contada. Confira o estado da solicitação em vez de presumir que cancelar localmente desfez a conclusão no servidor.

## Limites e verificações no servidor

O remetente escolhe as extensões, o tamanho máximo por arquivo e a quantidade máxima de arquivos. O dosya confere essas regras no envio, pois outro visitante pode ocupar a última vaga após sua página carregar.

Respostas exatas comuns incluem:

- **This request has reached its file limit.** O proprietário pode aumentar ou remover o limite máximo, ou criar outra solicitação. Para remover uma entrega indesejada, o remetente original pode retirá-la definitivamente pela página pública ainda ativa. A exclusão comum pelo proprietário não devolve essa vaga da solicitação.
- **File type ._ext_ is not allowed. Accepted: ...** Escolha uma origem permitida ou peça ao remetente que mude a regra.
- **File is too large. Maximum size is _N.N_ MB.** Use um arquivo menor ou uma solicitação com limite maior por arquivo.
- **This upload request can no longer accept files.** O destino foi bloqueado após a criação da solicitação.
- Uma mensagem de cota indica falta de capacidade do plano ou do espaço de trabalho que recebe. Só o proprietário pode liberar ou ampliar o armazenamento.

O servidor mede os bytes recebidos em vez de confiar no tamanho informado pelo navegador. Assim, a solicitação pode rejeitar um arquivo após a verificação inicial no navegador se a transferência final violar uma regra vigente.

## Retorne às suas entregas

Em um link público comum, o dosya armazena um segredo de visitante de alta entropia em um cookie HttpOnly por 30 dias e só grava seu hash com o envio. Reabrir a mesma solicitação nesse navegador permite listar e retirar só as entregas anteriores desse visitante. Uma URL de convite usa seu token de destinatário para a mesma separação.

Limpar cookies, mudar de navegador ou perder a URL individual pode impedir essa consulta ao retornar sem excluir arquivos já entregues. A página pública nunca lista arquivos de outro remetente nem o restante do espaço de trabalho de destino.

Retirar um envio anterior exclui aquele arquivo recebido do espaço de trabalho. Isso é irreversível pela página pública. Só use se o remetente concordar em remover a cópia entregue.

## Resultado esperado

Cada linha desejada indica o recebimento, o carimbo registra a entrega e o remetente vê os arquivos nos detalhes da solicitação e no destino escolhido em Arquivos. Nenhuma conta foi exigida, e a página pública não expôs conteúdo do espaço de trabalho sem relação com a solicitação.

## Solução de problemas

**Uma linha fica vermelha antes do envio.** Corrija o problema exibido de extensão, arquivo vazio, tamanho ou vaga. Selecionar a mesma origem inválida não muda a regra.

**Alguns arquivos foram enviados, outros falharam.** Guarde o comprovante de entrega das linhas concluídas. Só repita as linhas com falha após resolver o erro de cada uma.

**O acesso expirou durante o lote.** Escolha **Unlock and continue**. Os arquivos restantes continuam após digitar uma senha válida. Linhas recebidas mantêm esse estado.

**Há comprovante de entrega, mas o remetente não acha o arquivo.** Envie a referência privada, o nome do arquivo, o tamanho e o horário do comprovante. O proprietário deve conferir os detalhes da solicitação, o espaço de trabalho ativo e o destino configurado.

## Guias relacionados

- [Crie uma solicitação de arquivos](/sharing/file-request)
- [Defina os limites da solicitação de arquivos](/sharing/request-limits)
- [Proteja uma solicitação com senha](/sharing/request-password)
- [Convide remetentes e acompanhe os envios](/sharing/request-recipients)
- [Resolva um envio rejeitado pela solicitação](/sharing/troubleshoot-file-request)
- [Salve um comprovante de entrega](/sharing/request-uploader-save-receipt)
