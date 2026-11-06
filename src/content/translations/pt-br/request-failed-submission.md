---
{
  "articleId": "hc-request-failed-submission",
  "locale": "pt-br",
  "revision": 1,
  "title": "Acompanhe uma entrega com falha na solicitação de arquivos",
  "summary": "Diagnostique envios rejeitados ou interrompidos da solicitação de arquivos pelas mensagens exatas e tente de novo com segurança, sem reenviar arquivos já recebidos.",
  "category": "sharing",
  "articleSlug": "request-failed-submission",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferido com src/pages/upload-request/[token].astro, apps/api/src/lib/upload-request/guard.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts e apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts. O comportamento em produção não foi testado.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "falha na entrega da solicitação",
    "operações de solicitação de arquivos",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "24316748a29cd239adca4053347ea1e77e74661280d62578484364ee09f0ccc0"
}
---
Um item com falha não chegou à lista atual de envios do proprietário da solicitação. Leia a mensagem ao lado do arquivo, preserve cada item concluído e só repita os que continuam com falha ou cancelados. Destinatários não precisam de uma conta do dosya para usar uma solicitação pública ativa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" alt="Mapa claro e escuro de recuperação: ler o erro de envio, corrigir a causa, repetir um item e conferir o comprovante de entrega." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comece pela resposta exata de cada arquivo para corrigir regras, acesso, armazenamento ou conexão sem duplicar entregas bem-sucedidas. <a class="workflow-map-full" href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Mantenha a página de envio aberta e ache o arquivo com falha. Anote o nome, o tamanho em bytes e o texto completo do erro.
2. Não mexa nos itens concluídos. A página mantém os sucessos anteriores. Repetir toda a seleção pode criar outro arquivo no espaço de trabalho com nome ajustado por conflito.
3. Corrija a causa descrita abaixo. Se o proprietário precisar mudar regras, peça que atualize a solicitação ativa antes de tentar de novo.
4. Escolha **Retry** na linha com falha. Novas tentativas de envio grande em várias partes retomam a mesma sessão ativa e só enviam as partes ausentes.
5. Se não precisar mais do item parado, escolha **Discard**. O dosya aborta a sessão incompleta em várias partes e libera a vaga de arquivo reservada. Não remove outro arquivo já concluído.
6. Aguarde o comprovante de entrega final. Ele diz que o solicitante tem os arquivos, mostra o total de bytes, o horário e a referência. Envie a referência ao proprietário se precisar conferir a entrega.

## Leia a rejeição exata

O navegador confere várias regras antes de transmitir bytes:

- **This file has no extension, so its type cannot be checked** significa que a solicitação só aceita extensões listadas e o item não tem extensão.
- **.ext is not accepted here - send ...** identifica uma extensão fora de **Extensões permitidas**.
- **This file is empty** rejeita um item de zero bytes.
- **This file is over the X limit for this request** compara o tamanho local com **Tamanho máximo de arquivo (MB)**.
- **There is no slot left on this request** significa que a quantidade máxima de arquivos foi atingida.

O servidor confere de novo os dados recebidos. Pode retornar **File type .ext is not allowed. Accepted: ...**, **File is too large. Maximum size is X.Y MB** ou **This request has reached its file limit.** O tamanho real recebido em bytes é o que vale. Uma tentativa direta de envio único acima de 50 MiB é recusada com **File exceeds the 50 MB limit for a single upload; use the multipart flow**.

Arquivos acima de 50 MiB usam envio em várias partes de 10 MiB. O dosya transfere até três arquivos em paralelo. No envio em várias partes, cada arquivo pode ter até três partes enviadas ao mesmo tempo. A conclusão exige todas as partes esperadas. **Only X of Y parts uploaded. Upload remaining parts before completing.** significa que ainda é possível retomar a sessão.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Painel de destinatários do proprietário para conferir se o endereço personalizado afetado continua pendente após a falha na entrega." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O proprietário pode comparar o comprovante de entrega do remetente com este painel de status. Uma transferência com falha não muda um destinatário pendente para **Uploaded**. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Falhas de acesso, armazenamento e conexão

**This request has expired** ou **This file request has expired** significa que o prazo passou. Só o proprietário pode prorrogar ou criar outra solicitação. **This request was closed** e **This file request has been revoked** indicam que ele revogou o acesso. Arquivos já recebidos ficam no espaço de trabalho nos dois casos.

**No request at this link** ou **Request not found** indica um token inválido ou excluído. Peça outro link ao remetente em vez de editar a URL. **Could not reach dosya.dev** é um problema de rede ao carregar a página.

Se o acesso por senha expirar durante a transferência, a página pausa o trabalho restante e mostra **Your access timed out**. Digite a senha atual para continuar. Arquivos recebidos com sucesso não se perdem. Após várias tentativas erradas, aparece a mensagem **Too many attempts. Unlocking is paused for 15 minutes - ask the sender for the password rather than guessing.** Aguarde todo o intervalo ou obtenha a senha correta.

**This upload request can no longer accept files.** significa que o destino recebeu bloqueio completo após criar o link. Erros de cota exigem que o proprietário libere armazenamento ou ajuste a capacidade do espaço de trabalho. Trocar de navegador ou repetir tentativas não resolve nenhum dos dois casos.

**The connection dropped. Nothing was saved.** se aplica à tentativa com falha. Tente de novo após a conexão se estabilizar. Uma sessão em várias partes com **Upload session is no longer active - start the upload again** não pode ser retomada. Selecione o arquivo outra vez para criar uma sessão nova. **Failed to finalize upload in storage** e **Failed to record file** exigem outra tentativa após o serviço se recuperar.

## Plataformas e regras

Quem envia usa a página pública no navegador do computador ou do celular. Aparelhos com ponteiro oferecem **Browse files** e **Choose a folder**. Telas sensíveis ao toque mostram **Photo library**, **Take a photo** e **Browse files**. O proprietário gerencia limites e destino no app web do dosya. Os apps para computador e celular não oferecem mudança de destino.

O acesso de envio da solicitação não exige função separada de destinatário nem plano pago. O proprietário do espaço de trabalho continua sujeito à cota de armazenamento, à validade da solicitação, à senha, à extensão, ao tamanho em bytes, à quantidade de arquivos e ao bloqueio do destino. Rejeitar ou abortar libera de propósito a vaga reservada da solicitação. Um envio concluído consome uma vaga.

## Resultado esperado

Só o envio do item sem sucesso é repetido, o progresso termina e o comprovante de entrega final identifica a quantidade de bytes aceitos e o horário. O proprietário vê o novo arquivo ativo uma vez. Envios anteriores bem-sucedidos não mudam.

## Solução de problemas

**Retry repete erro de extensão ou tamanho.** O arquivo ainda viola as regras atuais. Selecione um arquivo permitido ou peça ao proprietário que altere **Extensões permitidas** ou **Tamanho máximo de arquivo (MB)**. Renomear uma extensão não muda o conteúdo real do arquivo.

**A página diz que todas as vagas estão cheias.** O proprietário precisa aumentar **Máx. arquivos**, remover um envio anterior adequado por um fluxo autorizado ou criar outra solicitação. Repetir não excede o limite atômico de vagas.

**O proprietário não acha o arquivo após um comprovante de entrega.** Forneça a referência, o nome do arquivo, a quantidade de bytes e o horário. Ele deve conferir o destino atual da solicitação, o escopo de visibilidade e a lixeira, em vez de pedir reenvio imediato.

**Um item cancelado aparece pronto de novo.** Cancelar prepara o arquivo para outra tentativa. Use **Discard** para abandonar a sessão incompleta, ou remova-o da lista se a interface oferecer esse controle.

## Guias relacionados

- [Crie uma solicitação de arquivos](/sharing/file-request)
- [Gerencie uma solicitação de arquivos](/sharing/manage-file-request)
